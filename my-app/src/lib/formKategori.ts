import { bacaTeks, type Galat } from './isian';

export function periksaKategori(data: FormData) {
  const nilai = { nama: bacaTeks(data, 'nama'), namaPendek: bacaTeks(data, 'namaPendek'), idJenis: Number(bacaTeks(data, 'idJenis')) };
  const galat: Galat = {};
  if (!nilai.nama) galat.nama = 'Isi nama kategori.';
  else if (nilai.nama.length > 50) galat.nama = 'Nama kategori paling panjang 50 huruf.';
  if (!nilai.namaPendek) galat.namaPendek = 'Isi nama pendek, contoh Olahraga.';
  else if (nilai.namaPendek.length > 25) galat.namaPendek = 'Nama pendek paling panjang 25 huruf.';
  if (!Number.isInteger(nilai.idJenis) || nilai.idJenis < 1) galat.idJenis = 'Pilih jenis barang.';
  return { nilai, galat };
}

export function periksaJenis(data: FormData) {
  const nilai = { nama: bacaTeks(data, 'nama'), perawatan: bacaTeks(data, 'perawatan').replaceAll('\r\n', '\n') };
  const galat: Galat = {};
  if (!nilai.nama) galat.nama = 'Isi nama jenis barang.';
  else if (nilai.nama.length > 50) galat.nama = 'Nama paling panjang 50 huruf.';
  if (!nilai.perawatan) galat.perawatan = 'Isi cara merawatnya, satu petunjuk per baris.';
  else if (nilai.perawatan.length > 2000) galat.perawatan = 'Cara merawat paling panjang 2.000 huruf.';
  return { nilai, galat };
}
