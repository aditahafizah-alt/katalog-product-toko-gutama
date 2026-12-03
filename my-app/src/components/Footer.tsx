import Link from 'next/link';
import { linkPeta, linkWa } from '@/src/lib/format';
import { WRAP } from '@/src/lib/gaya';
import type { Jenis, Toko } from '@/src/lib/katalog';

type Props = { toko: Toko | null; jenis: Jenis[] };

const LINK = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline active:text-biru sm:min-h-8';

export default function Footer({ toko, jenis }: Props) {
  const tautan = [
    ...jenis.map((j) => ({ label: j.nama, href: `/katalog?jenis=${j.id}` })),
    { label: 'Semua produk', href: '/katalog' },
    { label: 'Cara pesan', href: '/#cara-pesan' },
    ...(toko ? [{ label: 'Harga grosir', href: linkWa(toko.noTelfon, 'Halo admin Gutama, saya mau tanya harga grosir untuk:') }] : []),
  ];

  return (
    <footer className="mt-20 bg-abu text-[14px] sm:mt-24">
      <div className={`${WRAP} py-8`}>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-4 sm:flex sm:flex-wrap sm:items-center sm:gap-0">
            {tautan.map((t, i) => (
              <li key={t.label} className="sm:flex sm:items-center">
                {i > 0 && <span aria-hidden="true" className="mx-4 hidden h-4 w-px bg-field sm:block" />}
                <Link href={t.href} className={LINK}>{t.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        {toko && (
          <address className="mt-5 leading-relaxed not-italic">
            <p>{toko.nama}, {toko.alamat}</p>
            <p className="flex flex-wrap gap-x-5">
              <a href={linkWa(toko.noTelfon)} className={LINK}>WhatsApp {toko.noTelfon}</a>
              <a href={linkPeta(toko.alamat)} className={LINK}>Buka di Google Maps</a>
            </p>
          </address>
        )}
      </div>
      <div className="border-t border-line">
        <div className={`${WRAP} flex flex-wrap items-center gap-x-5 py-4 text-[13px] text-redup`}>
          <p>© 2026 Gutama</p>
          <a href="/gambar/produk/sumber-foto.txt" className={LINK}>Sumber foto</a>
        </div>
      </div>
    </footer>
  );
}
