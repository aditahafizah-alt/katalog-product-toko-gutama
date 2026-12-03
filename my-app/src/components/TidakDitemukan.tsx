import Link from 'next/link';
import { BTN_UTAMA, JUDUL_BAGIAN, WRAP } from '@/src/lib/gaya';

export default function TidakDitemukan() {
  return (
    <div className={`${WRAP} flex flex-col items-start gap-4 py-20`}>
      <h1 className={JUDUL_BAGIAN}>Halaman tidak ditemukan</h1>
      <p className="max-w-[52ch] leading-relaxed text-body">Produknya mungkin sudah habis atau alamatnya berubah. Coba cari di katalog.</p>
      <Link href="/katalog" className={`${BTN_UTAMA} h-12 px-8`}>Buka katalog</Link>
    </div>
  );
}
