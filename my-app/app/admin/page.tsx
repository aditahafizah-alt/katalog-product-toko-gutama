import type { Metadata } from 'next';
import Dashboard from '@/src/components/admin/Dashboard';
import { db } from '@/src/db';
import { ambilPengguna, ambilPilihan, ambilSemuaBanner, ambilSemuaProduk } from '@/src/lib/kelola';
import { wajibAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Dashboard', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanDashboard() {
  const { nama } = await wajibAdmin();
  const [produk, { jenis }, banner, pengguna, toko] = await Promise.all([ambilSemuaProduk(), ambilPilihan(), ambilSemuaBanner(), ambilPengguna(), db.query.toko.findFirst()]);
  return <Dashboard nama={nama} produk={produk} jenis={jenis} banner={banner} pengguna={pengguna.length} toko={toko} />;
}
