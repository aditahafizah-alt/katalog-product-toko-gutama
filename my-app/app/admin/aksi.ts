'use server';

import { redirect } from 'next/navigation';
import { db } from '@/src/db';
import { cocokSandi } from '@/src/lib/sandi';
import { buatSesi, hapusSesi } from '@/src/lib/sesi';

export type HasilLogin = { pesan: string; email: string } | null;

const MAKS_GAGAL = 5;
const JEDA = 60_000; // 1 menit
const percobaan = new Map<string, { jumlah: number; sampai: number }>();

// Dipakai saat email tidak terdaftar, supaya lama jawabannya sama dengan sandi yang salah
const HASH_KOSONG = `${'0'.repeat(32)}.${'0'.repeat(128)}`;

/** Mencatat satu percobaan. Hasilnya false kalau email ini sudah terlalu sering gagal. */
function bolehMencoba(email: string): boolean {
  const kini = Date.now();
  if (percobaan.size > 1000) percobaan.clear();
  const lama = percobaan.get(email);
  const jumlah = lama && lama.sampai > kini ? lama.jumlah + 1 : 1;
  if (jumlah > MAKS_GAGAL) return false;
  percobaan.set(email, { jumlah, sampai: kini + JEDA });
  return true;
}

export async function login(_sebelumnya: HasilLogin, data: FormData): Promise<HasilLogin> {
  const email = String(data.get('email') ?? '').trim().toLowerCase();
  const sandi = String(data.get('sandi') ?? '');
  if (!email || !sandi) return { pesan: 'Isi nama pengguna dan kata sandi.', email };
  if (email.length > 50 || sandi.length > 200) return { pesan: 'Nama pengguna atau kata sandi salah.', email };
  if (!bolehMencoba(email)) return { pesan: 'Terlalu banyak percobaan. Tunggu 1 menit, lalu coba lagi.', email };

  try {
    const admin = await db.query.pengguna.findFirst({ where: { email, role: 'admin' } });
    const cocok = await cocokSandi(sandi, admin?.password ?? HASH_KOSONG);
    if (!admin || !cocok) return { pesan: 'Nama pengguna atau kata sandi salah.', email };
    await buatSesi(admin);
  } catch (error) {
    console.error(error);
    return { pesan: 'Belum bisa login karena ada gangguan di server. Coba lagi sebentar lagi.', email };
  }

  percobaan.delete(email);
  redirect('/admin');
}

export async function keluar() {
  await hapusSesi();
  redirect('/admin/login');
}
