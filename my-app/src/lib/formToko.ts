import { bacaTeks, type Galat } from './isian';

/** "+62 821-3494-8242" dan "0821 3494 8242" menjadi "082134948242". Selain nomor HP Indonesia: null. */
function bacaNomor(teks: string): string | null {
  const nomor = teks.replace(/[\s().+-]/g, '').replace(/^62/, '0');
  return /^08\d{8,11}$/.test(nomor) ? nomor : null;
}

export function periksaToko(data: FormData) {
  const nilai = { nama: bacaTeks(data, 'nama'), alamat: bacaTeks(data, 'alamat'), noTelfon: bacaNomor(bacaTeks(data, 'noTelfon')) };

  const galat: Galat = {};
  if (!nilai.nama) galat.nama = 'Isi nama toko.';
  else if (nilai.nama.length > 50) galat.nama = 'Nama toko paling panjang 50 huruf.';
  if (!nilai.noTelfon) galat.noTelfon = 'Isi nomor HP yang terdaftar di WhatsApp, contoh 081234567890.';
  if (!nilai.alamat) galat.alamat = 'Isi alamat toko.';
  else if (nilai.alamat.length > 255) galat.alamat = 'Alamat paling panjang 255 huruf.';
  return { nilai, galat };
}
