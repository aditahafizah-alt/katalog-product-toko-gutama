// Sesi admin: cookie berisi "id.kedaluwarsa.tandatangan". Hanya untuk kode server.
import { createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { connection } from 'next/server';
import { db } from '@/src/db';

const NAMA = 'sesi_admin';
const UMUR = 7 * 24 * 60 * 60; // 7 hari, dalam detik

// Hash sandi ikut ditandatangani, jadi mengganti sandi otomatis mengeluarkan semua sesi lama
function tandaTangan(isi: string, hashSandi: string): Buffer {
  const rahasia = process.env.SESSION_SECRET;
  if (!rahasia) throw new Error('SESSION_SECRET belum ada di .env. Jalankan: npm run admin:buat');
  return createHmac('sha256', rahasia).update(`${isi}.${hashSandi}`).digest();
}

export async function buatSesi(admin: { id: number; password: string }) {
  const isi = `${admin.id}.${Math.floor(Date.now() / 1000) + UMUR}`;
  (await cookies()).set(NAMA, `${isi}.${tandaTangan(isi, admin.password).toString('hex')}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: UMUR,
    path: '/',
  });
}

export async function hapusSesi() {
  (await cookies()).delete(NAMA);
}

/** Admin yang sedang login, atau null. Panggil di setiap halaman dan aksi admin. */
export async function ambilAdmin(): Promise<{ id: number; nama: string; email: string } | null> {
  await connection(); // masa berlaku sesi dibandingkan dengan jam saat halaman dibuka
  const [id, batas, tanda] = ((await cookies()).get(NAMA)?.value ?? '').split('.');
  if (!tanda || !/^\d{1,9}$/.test(id) || !(Number(batas) > Date.now() / 1000)) return null;

  const admin = await db.query.pengguna.findFirst({ where: { id: Number(id), role: 'admin' } });
  if (!admin) return null;

  const asli = tandaTangan(`${id}.${batas}`, admin.password);
  const masukan = Buffer.from(tanda, 'hex');
  if (asli.length !== masukan.length || !timingSafeEqual(asli, masukan)) return null;
  return { id: admin.id, nama: admin.nama, email: admin.email };
}

/** Untuk halaman admin: yang belum login diarahkan ke halaman login */
export async function wajibAdmin() {
  return (await ambilAdmin()) ?? redirect('/admin/login');
}
