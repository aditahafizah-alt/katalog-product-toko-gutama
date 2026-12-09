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
      <div className="relative w-full px-5 pb-8 sm:px-[6vw] sm:pb-16">
        {pembuka ? (
          <h1 className="max-w-[14ch] text-[clamp(36px,4vw,68px)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance">{b.judul}</h1>
        ) : (
          <h2 className="text-[28px] leading-[1.05] font-semibold tracking-[-0.02em] text-balance sm:text-[40px]">
            <Link href={href} className="underline-offset-8 group-hover:underline after:absolute after:inset-x-0 after:bottom-0 after:h-[100svh]">{b.judul}</Link>
          </h2>
        )}
        <p className="mt-3 max-w-[38ch] text-[15px] leading-relaxed text-white/85 sm:text-[17px]">{b.isi}</p>
        {harga.length > 0 && (
          <p className="mt-4 inline-flex rounded-full bg-white/15 px-3.5 py-1.5 text-[15px] font-semibold ring-1 ring-white/25 backdrop-blur-sm">
            {harga[0].harga < harga[harga.length - 1].harga && 'Mulai '}{rupiah(harga[0].harga)}
          </p>
        )}
        {pembuka && <Link href={href} className={`${BTN} mt-7 h-12 bg-white px-7 font-semibold text-ink hover:bg-white/85 active:bg-line`}>{b.idKategori ? 'Lihat produk' : 'Lihat semua produk'}</Link>}
      </div>
    </div>
  );
}
