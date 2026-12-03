import type { Metadata } from 'next';
import KelolaJenis from '@/src/components/admin/KelolaJenis';
import { ambilSemuaJenis } from '@/src/lib/kelola';
import { wajibAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Kelola jenis', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanJenis() {
  await wajibAdmin();
  const jenis = await ambilSemuaJenis();
  return <KelolaJenis jenis={jenis.map((j) => ({ id: j.id, nama: j.nama, perawatan: j.perawatan, kategori: j.kategori.map((k) => ({ id: k.id, nama: k.nama, produk: k.produk.length })) }))} />;
}
