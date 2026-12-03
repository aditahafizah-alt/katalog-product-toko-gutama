import { STATUS, statusProduk } from '@/src/lib/saringan';

type Baris = { nama: string; harga: number; stok: number; kategori: string | { nama: string } };

// Dipisah titik koma dan diawali BOM, supaya Excel berbahasa Indonesia langsung membaginya per kolom.
// Teks yang diawali = + - @ diberi tanda kutip, karena Excel membacanya sebagai rumus.
const sel = (nilai: string | number) => (typeof nilai === 'number' ? String(nilai) : `"${nilai.replace(/^[=+\-@]/, "'$&").replaceAll('"', '""')}"`);

/** Mengunduh daftar produk sebagai file yang bisa dibuka di Excel */
export function unduhProduk(produk: Baris[]) {
  const baris = [
    ['Produk', 'Kategori', 'Harga', 'Stok', 'Status'],
    ...produk.map((p) => [p.nama, typeof p.kategori === 'string' ? p.kategori : p.kategori.nama, p.harga, p.stok, STATUS[statusProduk(p)]]),
  ];
  const alamat = URL.createObjectURL(new Blob(['﻿', baris.map((b) => b.map(sel).join(';')).join('\r\n')], { type: 'text/csv;charset=utf-8' }));
  const tautan = document.createElement('a');
  tautan.href = alamat;
  tautan.download = 'produk-gutama.csv';
  tautan.click();
  setTimeout(() => URL.revokeObjectURL(alamat), 1000);
}
