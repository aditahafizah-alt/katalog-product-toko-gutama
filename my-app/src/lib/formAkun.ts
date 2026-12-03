import { bacaTeks, type Galat } from './isian';

/** Kata sandi sekarang hanya wajib kalau nama pengguna atau kata sandinya diganti */
export function periksaAkun(data: FormData, emailLama: string) {
  const nilai = {
    nama: bacaTeks(data, 'nama'),
    email: bacaTeks(data, 'email').toLowerCase(),
    sandiBaru: String(data.get('sandiBaru') ?? ''),
    sandiLama: String(data.get('sandiLama') ?? ''),
  };
  const ulangi = String(data.get('ulangi') ?? '');

  const galat: Galat = {};
  if (!nilai.nama) galat.nama = 'Isi nama.';
  else if (nilai.nama.length > 65) galat.nama = 'Nama paling panjang 65 huruf.';
  if (!/^\S{3,50}$/.test(nilai.email)) galat.email = 'Isi 3 sampai 50 huruf tanpa spasi.';
  if (nilai.sandiBaru && (nilai.sandiBaru.length < 8 || nilai.sandiBaru.length > 200)) galat.sandiBaru = 'Kata sandi paling sedikit 8 huruf.';
  if (nilai.sandiBaru !== ulangi) galat.ulangi = 'Belum sama dengan kata sandi baru.';
  if ((nilai.sandiBaru || nilai.email !== emailLama) && !nilai.sandiLama) galat.sandiLama = 'Isi kata sandi yang sekarang dipakai.';
  return { nilai, galat };
}
