import type { Metadata } from 'next';
import KatalogKlien from '@/src/components/KatalogKlien';
import { linkWa } from '@/src/lib/format';
import { ambilJenis, ambilProduk, ambilToko } from '@/src/lib/katalog';

export const metadata: Metadata = { title: 'Katalog' };

export default async function Katalog() {
  const [jenis, produk, toko] = await Promise.all([ambilJenis(), ambilProduk(), ambilToko()]);
  return <KatalogKlien jenis={jenis} produk={produk} wa={toko && linkWa(toko.noTelfon)} />;
}
