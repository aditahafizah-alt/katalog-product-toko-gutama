'use server';

import { eq, inArray } from 'drizzle-orm';
import { updateTag } from 'next/cache';
import { db } from '@/src/db';
import { produk } from '@/src/db/schema';
import { bacaAngka, periksaProduk } from '@/src/lib/formProduk';
import { hapusFoto, simpanFoto } from '@/src/lib/foto';
import { FOTO_RUSAK, GANGGUAN, idSah, PERIKSA, SESI_HABIS, type HasilHapus, type HasilSimpan } from '@/src/lib/isian';
import { TAG_KATALOG } from '@/src/lib/katalog';
import { ambilAdmin } from '@/src/lib/sesi';

const SUDAH_DIHAPUS = 'Produk ini sudah dihapus.';

/** id null = produk baru */
export async function simpanProduk(id: number | null, data: FormData): Promise<HasilSimpan> {
  let fotoBaru: string | null = null;
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (id !== null && !idSah(id)) return { pesan: SUDAH_DIHAPUS };

    const { nilai, galat } = periksaProduk(data);
    const { foto, harga, stok, ...isi } = nilai;
    if (Object.keys(galat).length || harga === null || stok === null) return { pesan: PERIKSA, galat };

    const [lama, kategori, banner] = await Promise.all([
      id === null ? null : db.query.produk.findFirst({ where: { id } }),
      db.query.kategori.findFirst({ where: { id: isi.idKategori } }),
      isi.idBanner === null ? null : db.query.banner.findFirst({ where: { id: isi.idBanner } }),
    ]);
    if (id !== null && !lama) return { pesan: SUDAH_DIHAPUS };
    if (!kategori) return { pesan: PERIKSA, galat: { idKategori: 'Kategori ini sudah tidak ada. Pilih yang lain.' } };
    if (isi.idBanner !== null && !banner) return { pesan: PERIKSA, galat: { idBanner: 'Banner ini sudah tidak ada. Pilih yang lain.' } };

    if (foto) {
      fotoBaru = await simpanFoto(foto, isi.nama);
      if (!fotoBaru) return { pesan: PERIKSA, galat: { foto: FOTO_RUSAK } };
    }

    const baris = { ...isi, harga, stok, ...(fotoBaru && { gambar: fotoBaru }) };
    let idHasil = id;
    if (idHasil === null) [{ id: idHasil }] = await db.insert(produk).values(baris).$returningId();
    else await db.update(produk).set(baris).where(eq(produk.id, idHasil));

    if (fotoBaru && lama) await hapusFoto(lama.gambar);
    updateTag(TAG_KATALOG);
    return { id: idHasil };
  } catch (error) {
    console.error(error);
    if (fotoBaru) await hapusFoto(fotoBaru);
    return { pesan: GANGGUAN };
  }
}

/** Mengubah stok langsung dari daftar, tanpa membuka formulir */
export async function ubahStok(id: number, teks: string): Promise<HasilSimpan> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (!idSah(id)) return { pesan: SUDAH_DIHAPUS };
    const stok = bacaAngka(String(teks));
    if (stok === null) return { pesan: 'Isi dengan angka.' };
    const [hasil] = await db.update(produk).set({ stok }).where(eq(produk.id, id));
    if (hasil.affectedRows === 0) return { pesan: SUDAH_DIHAPUS };
    updateTag(TAG_KATALOG);
    return { id };
  } catch (error) {
    console.error(error);
    return { pesan: 'Gagal tersimpan. Coba lagi.' };
  }
}

export async function hapusProduk(id: number): Promise<HasilHapus> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (!idSah(id)) return { pesan: SUDAH_DIHAPUS };
    const lama = await db.query.produk.findFirst({ where: { id } });
    if (lama) {
      await db.delete(produk).where(eq(produk.id, id));
      await hapusFoto(lama.gambar);
      updateTag(TAG_KATALOG);
    }
    return null;
  } catch (error) {
    console.error(error);
    return { pesan: 'Produk belum terhapus karena ada gangguan di server. Coba lagi.' };
  }
}

const MAKS_SEKALIGUS = 500;
const daftarSah = (id: unknown): id is number[] => Array.isArray(id) && id.length > 0 && id.length <= MAKS_SEKALIGUS && id.every(idSah);

/** Mengganti stok atau kategori beberapa produk sekaligus. Hasilnya null kalau berhasil. */
export async function ubahBanyak(id: number[], baru: { stok: string } | { idKategori: number }): Promise<HasilHapus> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (!daftarSah(id)) return { pesan: 'Pilih produknya dulu.' };

    if ('stok' in baru) {
      const stok = bacaAngka(String(baru.stok));
      if (stok === null) return { pesan: 'Isi stok dengan angka.' };
      await db.update(produk).set({ stok }).where(inArray(produk.id, id));
    } else {
      if (!idSah(baru.idKategori) || !(await db.query.kategori.findFirst({ where: { id: baru.idKategori } }))) return { pesan: 'Kategori ini sudah tidak ada. Pilih yang lain.' };
      await db.update(produk).set({ idKategori: baru.idKategori }).where(inArray(produk.id, id));
    }
    updateTag(TAG_KATALOG);
    return null;
  } catch (error) {
    console.error(error);
    return { pesan: 'Belum tersimpan karena ada gangguan di server. Coba lagi.' };
  }
}

export async function hapusBanyak(id: number[]): Promise<HasilHapus> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (!daftarSah(id)) return { pesan: 'Pilih produknya dulu.' };
    const lama = await db.query.produk.findMany({ columns: { gambar: true }, where: { id: { in: id } } });
    await db.delete(produk).where(inArray(produk.id, id));
    await Promise.all(lama.map((p) => hapusFoto(p.gambar)));
    updateTag(TAG_KATALOG);
    return null;
  } catch (error) {
    console.error(error);
    return { pesan: 'Produk belum terhapus karena ada gangguan di server. Coba lagi.' };
  }
}
