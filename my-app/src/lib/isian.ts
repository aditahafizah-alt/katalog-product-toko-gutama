// Aturan yang dipakai semua formulir admin, di browser dan di server
export const JENIS_FOTO = ['image/jpeg', 'image/png', 'image/webp'];
const UKURAN_FOTO_MAKS = 10 * 1024 * 1024; // 10 MB, lihat juga bodySizeLimit di next.config.ts

/** Pesan salah per kolom */
export type Galat = Record<string, string | undefined>;
export type HasilSimpan = { id: number } | { pesan: string; galat?: Galat };
export type HasilHapus = { pesan: string } | null;

export const SESI_HABIS = 'Sesi login sudah habis. Login lagi di tab lain, lalu ulangi dari sini.';
export const PERIKSA = 'Belum tersimpan. Periksa isian yang ditandai.';
export const GANGGUAN = 'Belum tersimpan karena ada gangguan di server. Isian Anda masih ada, coba simpan lagi.';
export const FOTO_RUSAK = 'File ini tidak terbaca sebagai foto. Coba foto lain.';

export const idSah = (id: unknown) => Number.isInteger(id) && Number(id) > 0;
export const bacaTeks = (data: FormData, kolom: string) => String(data.get(kolom) ?? '').trim();

export function bacaFile(data: FormData): File | null {
  const foto = data.get('foto');
  return foto instanceof File && foto.size > 0 ? foto : null;
}

export function galatFoto(foto: File | null): string | undefined {
  if (foto && !JENIS_FOTO.includes(foto.type)) return 'Pakai foto JPG, PNG, atau WebP.';
  if (foto && foto.size > UKURAN_FOTO_MAKS) return 'Ukuran foto paling besar 10 MB.';
}
