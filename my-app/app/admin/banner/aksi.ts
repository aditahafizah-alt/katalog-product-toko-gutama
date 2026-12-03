'use server';

import { eq } from 'drizzle-orm';
import { updateTag } from 'next/cache';
import { db } from '@/src/db';
import { banner } from '@/src/db/schema';
import { periksaBanner } from '@/src/lib/formBanner';
import { hapusFoto, simpanFoto } from '@/src/lib/foto';
import { FOTO_RUSAK, GANGGUAN, idSah, PERIKSA, SESI_HABIS, type HasilHapus, type HasilSimpan } from '@/src/lib/isian';
import { TAG_KATALOG } from '@/src/lib/katalog';
import { ambilAdmin } from '@/src/lib/sesi';

const SUDAH_DIHAPUS = 'Banner ini sudah dihapus.';

/** id null = banner baru */
export async function simpanBanner(id: number | null, data: FormData): Promise<HasilSimpan> {
  let fotoBaru: string | null = null;
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (id !== null && !idSah(id)) return { pesan: SUDAH_DIHAPUS };

    const { nilai, galat } = periksaBanner(data);
    const { foto, ...isi } = nilai;
    if (id === null && !foto && !galat.foto) galat.foto = 'Pilih foto untuk banner.';
    if (Object.keys(galat).length) return { pesan: PERIKSA, galat };

    const [lama, kategori] = await Promise.all([
      id === null ? null : db.query.banner.findFirst({ where: { id } }),
      isi.idKategori === null ? null : db.query.kategori.findFirst({ where: { id: isi.idKategori } }),
    ]);
    if (id !== null && !lama) return { pesan: SUDAH_DIHAPUS };
    if (isi.idKategori !== null && !kategori) return { pesan: PERIKSA, galat: { idKategori: 'Kategori ini sudah tidak ada. Pilih yang lain.' } };

    if (foto) {
      fotoBaru = await simpanFoto(foto, isi.judul, 2400); // selebar layar monitor
      if (!fotoBaru) return { pesan: PERIKSA, galat: { foto: FOTO_RUSAK } };
    }

    let idHasil = id;
    if (idHasil === null) [{ id: idHasil }] = await db.insert(banner).values({ ...isi, url: fotoBaru ?? '' }).$returningId();
    else await db.update(banner).set({ ...isi, ...(fotoBaru && { url: fotoBaru }) }).where(eq(banner.id, idHasil));

    if (fotoBaru && lama) await hapusFoto(lama.url);
    updateTag(TAG_KATALOG);
    return { id: idHasil };
  } catch (error) {
    console.error(error);
    if (fotoBaru) await hapusFoto(fotoBaru);
    return { pesan: GANGGUAN };
  }
}

export async function hapusBanner(id: number): Promise<HasilHapus> {
  try {
    if (!(await ambilAdmin())) return { pesan: SESI_HABIS };
    if (!idSah(id)) return { pesan: SUDAH_DIHAPUS };
    const lama = await db.query.banner.findFirst({ where: { id } });
    if (lama) {
      await db.delete(banner).where(eq(banner.id, id)); // produk di bawahnya tetap ada, id_banner-nya menjadi NULL
      await hapusFoto(lama.url);
      updateTag(TAG_KATALOG);
    }
    return null;
  } catch (error) {
    console.error(error);
    return { pesan: 'Banner belum terhapus karena ada gangguan di server. Coba lagi.' };
  }
}
