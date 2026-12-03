import Link from 'next/link';
import FotoProduk from './FotoProduk';
import { rupiah } from '@/src/lib/format';
import { BTN } from '@/src/lib/gaya';
import type { DataBanner } from '@/src/lib/katalog';

type Props = { b: DataBanner; pembuka?: boolean };

const KOTAK = 'group relative flex w-full items-end overflow-hidden bg-ink text-white';
const UKURAN_PEMBUKA = '-mt-[65px] h-[88svh] min-h-[540px]'; // 65px = tinggi navbar yang menumpang di atasnya
const UKURAN = 'aspect-[4/5] sm:aspect-auto sm:h-[clamp(440px,50vw,860px)] sm:max-h-[88svh]';

// Foto selebar layar dari tabel banner, teksnya di kiri bawah.
// Banner pembuka memakai judul halaman dan tombol. Banner lain bisa diklik di seluruh bidangnya.
export default function Banner({ b, pembuka = false }: Props) {
  const href = b.idKategori ? `/katalog?kategori=${b.idKategori}` : '/katalog';
  const harga = b.kategori?.produk ?? [];

  return (
    <div className={`${KOTAK} ${pembuka ? UKURAN_PEMBUKA : UKURAN}`}>
      <FotoProduk src={b.url} alt="" sizes="100vw" utama={pembuka} fokus={b.fokus} />
      <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 via-45% to-transparent" />
      <div className="absolute inset-0 bg-linear-to-r from-black/45 to-transparent to-45% max-sm:hidden" />
      <div className="relative w-full px-4 pb-8 sm:px-[6vw] sm:pb-14">
        {pembuka ? (
          <h1 className="max-w-[14ch] text-[clamp(34px,3vw,60px)] leading-[1.1] text-balance">{b.judul}</h1>
        ) : (
          <h2 className="text-[28px] leading-tight text-balance sm:text-[38px]">
            <Link href={href} className="underline-offset-8 group-hover:underline after:absolute after:inset-x-0 after:bottom-0 after:h-[100svh]">{b.judul}</Link>
          </h2>
        )}
        <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed sm:text-[17px]">{b.isi}</p>
        {harga.length > 0 && (
          <p className="harga mt-3 text-[26px] leading-none sm:text-[32px]">
            {harga[0].harga < harga[harga.length - 1].harga && 'Mulai '}{rupiah(harga[0].harga)}
          </p>
        )}
        {pembuka && <Link href={href} className={`${BTN} mt-6 h-13 bg-white px-9 font-semibold text-ink hover:bg-foto active:bg-line`}>{b.idKategori ? 'Lihat produk' : 'Lihat semua produk'}</Link>}
      </div>
    </div>
  );
}
