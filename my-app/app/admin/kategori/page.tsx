import type { Metadata } from 'next';
import KelolaKategori from '@/src/components/admin/KelolaKategori';
import { ambilSemuaJenis } from '@/src/lib/kelola';
import { wajibAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Kelola kategori', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanKategori() {
  await wajibAdmin();
  const jenis = await ambilSemuaJenis();
  return (
    <KelolaKategori
      jenis={jenis.map((j) => ({ id: j.id, nama: j.nama }))}
      kategori={jenis.flatMap((j) => j.kategori.map((k) => ({ id: k.id, nama: k.nama, namaPendek: k.namaPendek, idJenis: j.id, jenis: j.nama, produk: k.produk.length, gambar: k.produk.find((p) => p.gambar)?.gambar ?? '' })))}
    />
  );
}
