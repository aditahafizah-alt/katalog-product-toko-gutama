import type { Metadata } from 'next';
import FormToko from '@/src/components/admin/FormToko';
import KepalaHalaman from '@/src/components/admin/KepalaHalaman';
import { db } from '@/src/db';
import { wajibAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Data toko', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanToko() {
  await wajibAdmin();
  const toko = await db.query.toko.findFirst({ columns: { nama: true, alamat: true, noTelfon: true } });
  return (
    <>
      <KepalaHalaman ket="Nomor dan alamat ini dipakai tombol pesan dan petunjuk arah di toko." />
      <div className="kartu max-w-2xl p-5 sm:p-6"><FormToko toko={toko} /></div>
    </>
  );
}
