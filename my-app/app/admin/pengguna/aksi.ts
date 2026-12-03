'use server';

import { eq } from 'drizzle-orm';
import { refresh } from 'next/cache';
import { db } from '@/src/db';
import { pengguna } from '@/src/db/schema';
import { periksaAkun } from '@/src/lib/formAkun';
import { GANGGUAN, PERIKSA, SESI_HABIS, type HasilSimpan } from '@/src/lib/isian';
import { acakSandi, cocokSandi } from '@/src/lib/sandi';
import { ambilAdmin, buatSesi } from '@/src/lib/sesi';

export async function simpanAkun(data: FormData): Promise<HasilSimpan> {
  try {
    const admin = await ambilAdmin();
    if (!admin) return { pesan: SESI_HABIS };
    const { nilai, galat } = periksaAkun(data, admin.email);
    if (Object.keys(galat).length) return { pesan: PERIKSA, galat };

    const lama = await db.query.pengguna.findFirst({ where: { id: admin.id } });
    if (!lama) return { pesan: SESI_HABIS };
    const penting = nilai.sandiBaru !== '' || nilai.email !== lama.email;
    if (penting && !(await cocokSandi(nilai.sandiLama, lama.password))) return { pesan: PERIKSA, galat: { sandiLama: 'Kata sandi ini salah.' } };
    if (await db.query.pengguna.findFirst({ where: { email: nilai.email, id: { ne: admin.id } } })) return { pesan: PERIKSA, galat: { email: 'Nama pengguna ini sudah dipakai akun lain.' } };

    const password = nilai.sandiBaru ? await acakSandi(nilai.sandiBaru) : lama.password;
    await db.update(pengguna).set({ nama: nilai.nama, email: nilai.email, password }).where(eq(pengguna.id, admin.id));
    // Sandi baru membatalkan semua sesi lama, jadi perangkat ini diberi sesi baru
    if (nilai.sandiBaru) await buatSesi({ id: admin.id, password });
    refresh(); // nama di menu ikut berganti
    return { id: admin.id };
  } catch (error) {
    console.error(error);
    return { pesan: GANGGUAN };
  }
}
