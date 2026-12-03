import Link from 'next/link';
import TidakDitemukan from '@/src/components/TidakDitemukan';
import { WRAP } from '@/src/lib/gaya';

// Alamat yang tidak dikenal sama sekali: di luar layout toko, jadi logo ditulis di sini
export default function NotFound() {
  return (
    <main>
      <div className={`${WRAP} pt-8`}>
        <Link href="/" className="inline-block bg-biru px-2.5 py-2 text-[17px] leading-none font-extrabold text-white">GUTAMA</Link>
      </div>
      <TidakDitemukan />
    </main>
  );
}
