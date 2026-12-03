import { bacaFile, bacaTeks, galatFoto, type Galat } from './isian';

const persen = (teks: string) => (/^\d{1,3}$/.test(teks) ? Math.min(Number(teks), 100) : 50);

export function periksaBanner(data: FormData) {
  const idKategori = bacaTeks(data, 'idKategori');
  const nilai = {
    judul: bacaTeks(data, 'judul'),
    isi: bacaTeks(data, 'isi'),
    idKategori: idKategori ? Number(idKategori) : null,
    fokus: `${persen(bacaTeks(data, 'fokusX'))}% ${persen(bacaTeks(data, 'fokusY'))}%`,
    foto: bacaFile(data),
  };

  const galat: Galat = {};
  if (!nilai.judul) galat.judul = 'Isi judul banner.';
  else if (nilai.judul.length > 80) galat.judul = 'Judul paling panjang 80 huruf.';
  if (!nilai.isi) galat.isi = 'Isi kalimat di bawah judul.';
  else if (nilai.isi.length > 200) galat.isi = 'Kalimat paling panjang 200 huruf.';
  if (nilai.idKategori !== null && !Number.isInteger(nilai.idKategori)) galat.idKategori = 'Pilih dari daftar.';
  const foto = galatFoto(nilai.foto);
  if (foto) galat.foto = foto;
  return { nilai, galat };
}

/** "56% 100%" menjadi [56, 100] */
export function bacaFokus(fokus = ''): [number, number] {
  const [x = 50, y = 50] = (fokus.match(/\d+/g) ?? []).map(Number);
  return [x, y];
}
