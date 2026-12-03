'use server';

import { eq } from 'drizzle-orm';
import { updateTag } from 'next/cache';
import { db } from '@/src/db';
import { toko } from '@/src/db/schema';
import { periksaToko } from '@/src/lib/formToko';
import { GANGGUAN, PERIKSA, SESI_HABIS, type HasilSimpan } from '@/src/lib/isian';
import { TAG_KATALOG } from '@/src/lib/katalog';
import { ambilAdmin } from '@/src/lib/sesi';

export async function simpanToko(data: FormData): Promise<HasilSimpan> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    const { nilai, galat } = periksaToko(data);
    const { noTelfon, ...isi } = nilai;
    if (Object.keys(galat).length || !noTelfon) return { pesan: PERIKSA, galat };

    // Tabel toko hanya berisi satu baris
    const lama = await db.query.toko.findFirst();
    if (lama) await db.update(toko).set({ ...isi, noTelfon }).where(eq(toko.id, lama.id));
    else await db.insert(toko).values({ ...isi, noTelfon, deskripsi: '' });
    updateTag(TAG_KATALOG);
    return { id: lama?.id ?? 1 };
  } catch (error) {
    console.error(error);
    return { pesan: GANGGUAN };
  }
}
