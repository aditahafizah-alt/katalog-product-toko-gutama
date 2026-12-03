import type { Metadata } from 'next';
import KelolaBanner from '@/src/components/admin/KelolaBanner';
import { ambilPilihan, ambilSemuaBanner } from '@/src/lib/kelola';
import { wajibAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Atur beranda', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanBanner() {
  await wajibAdmin();
  const [banner, { jenis }] = await Promise.all([ambilSemuaBanner(), ambilPilihan()]);
  const nama = new Map(jenis.flatMap((j) => j.kategori).map((k) => [k.id, k.nama]));
  return (
    <KelolaBanner
      banner={banner.map((b) => {
        const produk = b.produk.filter((p) => p.stok > 0 && p.harga > 0);
        return { ...b, produk, tersembunyi: b.produk.length - produk.length, tujuan: nama.get(b.idKategori ?? 0) ?? 'semua produk' };
      })}
      jenis={jenis}
    />
  );
}
