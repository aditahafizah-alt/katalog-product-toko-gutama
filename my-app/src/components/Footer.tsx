import Link from 'next/link';
import { linkPeta, linkWa } from '@/src/lib/format';
import { WRAP } from '@/src/lib/gaya';
import type { Jenis, Toko } from '@/src/lib/katalog';
import { Ikon } from './Ikon';
import Logo from './Logo';

type Props = { toko: Toko | null; jenis: Jenis[] };

const LINK = 'inline-flex min-h-11 items-center text-body underline-offset-4 hover:text-ink hover:underline sm:min-h-9';
const JUDUL = 'mb-2 text-[13px] font-semibold text-ink';

export default function Footer({ toko, jenis }: Props) {
  const belanja = [...jenis.map((j) => ({ label: j.nama, href: `/katalog?jenis=${j.id}` })), { label: 'Semua produk', href: '/katalog' }];
  const bantuan = [
    { label: 'Cara pesan', href: '/#cara-pesan' },
    ...(toko ? [{ label: 'Harga grosir', href: linkWa(toko.noTelfon, 'Halo admin Gutama, saya mau tanya harga grosir untuk:') }] : []),
  ];

  return (
    <footer className="mt-20 border-t border-line bg-[#fafafa] text-[14px] sm:mt-28">
      <div className={`${WRAP} grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)_minmax(0,1fr)]`}>
        <div className="max-w-sm">
          <Link href="/" aria-label="Gutama, ke beranda" className="inline-flex min-h-11 items-center text-[18px]"><Logo ukuran={36} /></Link>
          <p className="mt-3 leading-relaxed text-body">Kaus kaki, sarung tangan, dan tali sepatu sejak 2018. Melayani eceran dan grosir.</p>
          {toko && (
            <address className="mt-4 leading-relaxed text-body not-italic">
              <p>{toko.alamat}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a href={linkWa(toko.noTelfon)} className="inline-flex h-10 items-center gap-2 rounded-xl bg-ink px-4 text-[14px] font-medium text-white hover:bg-biru-tua max-sm:h-11"><Ikon nama="wa" />{toko.noTelfon}</a>
                <a href={linkPeta(toko.alamat)} className="inline-flex h-10 items-center rounded-xl border border-line bg-white px-4 text-[14px] font-medium hover:border-ink max-sm:h-11">Buka di Google Maps</a>
              </div>
            </address>
          )}
        </div>
        <nav aria-label="Belanja">
          <p className={JUDUL}>Belanja</p>
          <ul>{belanja.map((t) => <li key={t.label}><Link href={t.href} className={LINK}>{t.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Bantuan">
          <p className={JUDUL}>Bantuan</p>
          <ul>{bantuan.map((t) => <li key={t.label}><Link href={t.href} className={LINK}>{t.label}</Link></li>)}</ul>
        </nav>
      </div>
      <div className="border-t border-line">
        <div className={`${WRAP} flex flex-wrap items-center gap-x-5 py-4 text-[13px] text-redup`}>
          <p>© 2026 {toko?.nama ?? 'Gutama'}</p>
          <a href="/gambar/produk/sumber-foto.txt" className={LINK}>Sumber foto</a>
        </div>
      </div>
    </footer>
  );
}
