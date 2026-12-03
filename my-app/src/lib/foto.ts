// Foto yang diunggah admin. Disimpan di luar public/ karena file baru di public/
// tidak terbaca oleh "npm run start" sebelum server dijalankan ulang. Hanya untuk kode server.
import { randomBytes } from 'node:crypto';
import { mkdir, readFile, unlink, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const FOLDER = path.join(process.cwd(), 'unggahan');
const ALAMAT = '/gambar/unggahan/';
const NAMA_SAH = /^[a-z0-9-]+\.jpg$/;

/** Menyimpan foto sebagai JPG paling besar `sisi` piksel. Hasilnya null kalau filenya bukan foto yang bisa dibaca. */
export async function simpanFoto(file: File, judul: string, sisi = 1600): Promise<string | null> {
  let isi: Buffer;
  try {
    const gambar = sharp(Buffer.from(await file.arrayBuffer()));
    if (!['jpeg', 'png', 'webp'].includes((await gambar.metadata()).format ?? '')) return null;
    isi = await gambar
      .rotate() // ikuti arah foto dari kamera ponsel
      .resize({ width: sisi, height: sisi, fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#fff' })
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
  } catch {
    return null;
  }

  const slug = judul.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 60).replace(/^-|-$/g, '') || 'foto';
  const nama = `${slug}-${randomBytes(4).toString('hex')}.jpg`;
  await mkdir(FOLDER, { recursive: true });
  await writeFile(path.join(FOLDER, nama), isi);
  return ALAMAT + nama;
}

/** Hanya menghapus foto unggahan. Foto bawaan di public/gambar dibiarkan. */
export async function hapusFoto(alamat: string) {
  const nama = alamat.startsWith(ALAMAT) ? alamat.slice(ALAMAT.length) : '';
  if (NAMA_SAH.test(nama)) await unlink(path.join(FOLDER, nama)).catch(() => {});
}

export async function bacaFoto(nama: string): Promise<Buffer | null> {
  return NAMA_SAH.test(nama) ? readFile(path.join(FOLDER, nama)).catch(() => null) : null;
}
