import type { Metadata } from 'next';
import KelolaProduk from '@/src/components/admin/KelolaProduk';
import { ambilPilihan, ambilSemuaProduk } from '@/src/lib/kelola';
import { wajibAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Kelola produk', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanProduk() {
  await wajibAdmin();
  const [produk, pilihan] = await Promise.all([ambilSemuaProduk(), ambilPilihan()]);
  return <KelolaProduk produk={produk} pilihan={pilihan} />;
}
