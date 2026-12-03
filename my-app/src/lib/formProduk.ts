// Aturan isian produk. Dipakai formulir di browser dan diperiksa ulang di server.
import { bacaFile, bacaTeks, galatFoto, type Galat } from './isian';

/** "Rp15.000", "15.000", dan "15000" menjadi 15000. Selain itu null. */
export function bacaAngka(teks: string): number | null {
  const bersih = teks.trim().replace(/^rp\.?\s*/i, '');
  return /^(\d{1,9}|\d{1,3}(\.\d{3}){1,2})$/.test(bersih) ? Number(bersih.replaceAll('.', '')) : null;
}

export function periksaProduk(data: FormData) {
  const teks = (kolom: string) => bacaTeks(data, kolom);
  const nilai = {
    nama: teks('nama'),
    deskripsi: teks('deskripsi'),
    idKategori: Number(teks('idKategori')),
    idBanner: teks('idBanner') ? Number(teks('idBanner')) : null,
    harga: bacaAngka(teks('harga')),
    stok: bacaAngka(teks('stok')),
    foto: bacaFile(data),
  };

  const galat: Galat = {};
  if (!nilai.nama) galat.nama = 'Isi nama produk.';
  else if (nilai.nama.length > 155) galat.nama = 'Nama produk paling panjang 155 huruf.';
  if (!Number.isInteger(nilai.idKategori) || nilai.idKategori < 1) galat.idKategori = 'Pilih kategori.';
  if (nilai.idBanner !== null && !Number.isInteger(nilai.idBanner)) galat.idBanner = 'Pilih banner dari daftar.';
  if (nilai.harga === null) galat.harga = 'Isi harga dengan angka, contoh 15.000.';
  if (nilai.stok === null) galat.stok = 'Isi stok dengan angka. Isi 0 kalau sedang habis.';
  if (!nilai.deskripsi) galat.deskripsi = 'Isi deskripsi, misalnya bahan dan ukurannya.';
  else if (nilai.deskripsi.length > 5000) galat.deskripsi = 'Deskripsi paling panjang 5.000 huruf.';
  const foto = galatFoto(nilai.foto);
  if (foto) galat.foto = foto;

  return { nilai, galat };
}

export const AKIBAT_HAPUS = 'Produk hilang dari toko dan tidak bisa dikembalikan. Kalau hanya habis, cukup isi stoknya 0.';
