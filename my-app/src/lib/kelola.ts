// Query halaman admin: selalu data terbaru, termasuk produk yang tidak tampil di toko. Hanya untuk kode server.
import { db } from '@/src/db';

export function ambilSemuaProduk() {
  return db.query.produk.findMany({
    with: { kategori: true },
    orderBy: { kategori: { idJenis: 'asc', id: 'asc' }, id: 'asc' },
  });
}

/** Urut seperti di beranda: yang pertama adalah foto pembuka */
export function ambilSemuaBanner() {
  return db.query.banner.findMany({ with: { produk: { columns: { id: true, nama: true, gambar: true, stok: true, harga: true }, orderBy: { id: 'asc' } } }, orderBy: { id: 'asc' } });
}

/** Jenis barang beserta kategorinya, termasuk yang belum punya produk */
export function ambilSemuaJenis() {
  return db.query.jenis.findMany({
    with: { kategori: { with: { produk: { columns: { id: true, gambar: true } } }, orderBy: { id: 'asc' } } },
    orderBy: { id: 'asc' },
  });
}

/** Tanpa kata sandinya */
export function ambilPengguna() {
  return db.query.pengguna.findMany({ columns: { id: true, nama: true, email: true }, where: { role: 'admin' }, orderBy: { id: 'asc' } });
}

/** Isi kedua daftar pilihan di formulir produk */
export async function ambilPilihan() {
  const [jenis, banner] = await Promise.all([
    db.query.jenis.findMany({ columns: { id: true, nama: true }, with: { kategori: { orderBy: { id: 'asc' } } }, orderBy: { id: 'asc' } }),
    db.query.banner.findMany({ columns: { id: true, judul: true }, orderBy: { id: 'asc' } }),
  ]);
  return { jenis, banner: banner.slice(1) }; // banner pertama adalah foto pembuka, tanpa produk di bawahnya
}

export type ProdukAdmin = Awaited<ReturnType<typeof ambilSemuaProduk>>[number];
export type PilihanForm = Awaited<ReturnType<typeof ambilPilihan>>;
