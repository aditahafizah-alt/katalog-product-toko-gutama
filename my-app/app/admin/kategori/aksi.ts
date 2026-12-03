'use server';

import { eq } from 'drizzle-orm';
import { updateTag } from 'next/cache';
import { db } from '@/src/db';
import { jenis, kategori } from '@/src/db/schema';
import { periksaJenis, periksaKategori } from '@/src/lib/formKategori';
import { GANGGUAN, idSah, PERIKSA, SESI_HABIS, type HasilHapus, type HasilSimpan } from '@/src/lib/isian';
import { TAG_KATALOG } from '@/src/lib/katalog';
import { ambilAdmin } from '@/src/lib/sesi';

const SUDAH_DIHAPUS = 'Data ini sudah dihapus.';
const GAGAL_HAPUS = 'Belum terhapus karena ada gangguan di server. Coba lagi.';

/** id null = kategori baru */
export async function simpanKategori(id: number | null, data: FormData): Promise<HasilSimpan> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (id !== null && !idSah(id)) return { pesan: SUDAH_DIHAPUS };
    const { nilai, galat } = periksaKategori(data);
    if (Object.keys(galat).length) return { pesan: PERIKSA, galat };

    const [lama, induk] = await Promise.all([
      id === null ? null : db.query.kategori.findFirst({ where: { id } }),
      db.query.jenis.findFirst({ where: { id: nilai.idJenis } }),
    ]);
    if (id !== null && !lama) return { pesan: SUDAH_DIHAPUS };
    if (!induk) return { pesan: PERIKSA, galat: { idJenis: 'Jenis ini sudah tidak ada. Pilih yang lain.' } };

    let idHasil = id;
    if (idHasil === null) [{ id: idHasil }] = await db.insert(kategori).values(nilai).$returningId();
    else await db.update(kategori).set(nilai).where(eq(kategori.id, idHasil));
    updateTag(TAG_KATALOG);
    return { id: idHasil };
  } catch (error) {
    console.error(error);
    return { pesan: GANGGUAN };
  }
}

export async function hapusKategori(id: number): Promise<HasilHapus> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (!idSah(id)) return { pesan: SUDAH_DIHAPUS };
    if (await db.query.produk.findFirst({ where: { idKategori: id } })) return { pesan: 'Kategori ini masih berisi produk. Pindahkan atau hapus produknya dulu.' };
    await db.delete(kategori).where(eq(kategori.id, id)); // banner yang menuju kategori ini beralih ke semua produk
    updateTag(TAG_KATALOG);
    return null;
  } catch (error) {
    console.error(error);
    return { pesan: GAGAL_HAPUS };
  }
}

/** id null = jenis baru */
export async function simpanJenis(id: number | null, data: FormData): Promise<HasilSimpan> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (id !== null && !idSah(id)) return { pesan: SUDAH_DIHAPUS };
    const { nilai, galat } = periksaJenis(data);
    if (Object.keys(galat).length) return { pesan: PERIKSA, galat };
    if (id !== null && !(await db.query.jenis.findFirst({ where: { id } }))) return { pesan: SUDAH_DIHAPUS };

    let idHasil = id;
    if (idHasil === null) [{ id: idHasil }] = await db.insert(jenis).values(nilai).$returningId();
    else await db.update(jenis).set(nilai).where(eq(jenis.id, idHasil));
    updateTag(TAG_KATALOG);
    return { id: idHasil };
  } catch (error) {
    console.error(error);
    return { pesan: GANGGUAN };
  }
}

export async function hapusJenis(id: number): Promise<HasilHapus> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (!idSah(id)) return { pesan: SUDAH_DIHAPUS };
    if (await db.query.kategori.findFirst({ where: { idJenis: id } })) return { pesan: 'Jenis ini masih berisi kategori. Pindahkan atau hapus kategorinya dulu.' };
    await db.delete(jenis).where(eq(jenis.id, id));
    updateTag(TAG_KATALOG);
    return null;
  } catch (error) {
    console.error(error);
    return { pesan: GAGAL_HAPUS };
  }
}
