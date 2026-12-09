'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Ikon } from './Ikon';
import Laci from './Laci';
import Pencarian from './Pencarian';
import { BTN_GARIS, WRAP } from '@/src/lib/gaya';
import type { Jenis, Produk } from '@/src/lib/katalog';
import Logo from '@/src/components/Logo';

type Props = {
  jenis: Jenis[];
  produk: Produk[];
  wa: string | null;
  /** Baris hitam di atas navbar, tidak tampil di beranda */
  info: React.ReactNode;
};

const IKON = 'inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-ink/10 active:bg-ink/20';
const MENULINK = 'flex min-h-11 items-center underline-offset-4 hover:underline active:text-biru';

// Gaya navbar ditentukan dari alamat, bukan dari isi halaman: Next menyimpan halaman sebelumnya
// dalam keadaan tersembunyi, jadi penanda di dalam beranda masih terbaca di halaman lain.
export default function Header(props: Props) {
  return (
    <Suspense fallback={<Navbar {...props} beranda={false} />}>
      <NavbarDariAlamat {...props} />
    </Suspense>
  );
}

function NavbarDariAlamat(props: Props) {
  return <Navbar {...props} beranda={usePathname() === '/'} />;
}

function Navbar({ jenis, produk, wa, info, beranda }: Props & { beranda: boolean }) {
  const [terbuka, setTerbuka] = useState<'menu' | 'cari' | null>(null);
  const [diAtas, setDiAtas] = useState(true);
  const header = useRef<HTMLElement>(null);
  const cari = terbuka === 'cari';
  const transparan = beranda && diAtas && !cari;

  // Di beranda, navbar menjadi putih setelah foto pembuka hampir terlewati
  useEffect(() => {
    const gulir = () => setDiAtas(window.scrollY < window.innerHeight * 0.6);
    gulir();
    window.addEventListener('scroll', gulir, { passive: true });
    return () => window.removeEventListener('scroll', gulir);
  }, []);

  const tutup = useCallback(() => setTerbuka(null), []);
  const tutupCari = useCallback((kembalikanFokus: boolean) => {
    setTerbuka(null);
    if (!kembalikanFokus) return;
    // Tombol cari baru muncul lagi setelah render berikutnya. Ada dua (lebar dan ponsel), pilih yang terlihat.
    requestAnimationFrame(() => {
      const tombol = header.current?.querySelectorAll<HTMLElement>('[data-buka-cari]') ?? [];
      [...tombol].find((t) => t.offsetParent)?.focus();
    });
  }, []);

  return (
    <>
      {!beranda && info}
      <header ref={header} className={`sticky top-0 z-40 border-b ${transparan ? 'border-transparent bg-linear-to-b from-black/60 to-transparent bg-clip-padding text-white' : 'border-line bg-white'}`}>
        <div className={`${WRAP} flex h-16 items-center gap-4 lg:gap-10`}>
          <Link href="/" aria-label="Gutama, ke beranda" className={`flex min-h-11 shrink-0 items-center text-[18px] ${cari ? 'max-sm:hidden' : ''}`}>
            <Logo ukuran={36} />
          </Link>

          {cari ? (
            <Pencarian produk={produk} onTutup={tutupCari} />
          ) : (
            <>
              <nav aria-label="Jenis produk" className="rapat hidden items-center gap-7 text-[16px] whitespace-nowrap uppercase md:flex">
                {jenis.map((j) => (
                  <Link key={j.id} href={`/katalog?jenis=${j.id}`} className="inline-flex min-h-11 items-center decoration-2 underline-offset-8 hover:underline">{j.nama}</Link>
                ))}
              </nav>
              <div className="ml-auto flex items-center gap-1">
                <button type="button" data-buka-cari onClick={() => setTerbuka('cari')} className="mr-3 hidden h-11 w-[300px] items-center justify-between rounded-full border border-field bg-white px-4 text-[14px] text-redup hover:border-ink lg:flex">
                  Cari kaus kaki, sarung tangan
                  <Ikon nama="cari" />
                </button>
                <button type="button" data-buka-cari onClick={() => setTerbuka('cari')} aria-label="Cari produk" className={`${IKON} lg:hidden`}>
                  <Ikon nama="cari" ukuran={22} />
                </button>
                {wa && (
                  <a href={wa} aria-label="Tanya admin di WhatsApp" title="Tanya admin di WhatsApp" className={IKON}>
                    <Ikon nama="wa" ukuran={22} />
                  </a>
                )}
                <button type="button" onClick={() => setTerbuka('menu')} aria-label="Buka menu" title="Menu" className={`${IKON} -mr-2.5`}>
                  <Ikon nama="menu" ukuran={22} />
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      <Laci
        terbuka={terbuka === 'menu'}
        onTutup={tutup}
        judul="Menu"
        kaki={wa && <a href={wa} className={`${BTN_GARIS} h-12 flex-1`}><Ikon nama="wa" />Tanya admin</a>}
      >
        <nav aria-label="Semua kategori">
          {jenis.map((j) => (
            <div key={j.id} className="mb-3 border-b border-line pb-3">
              <Link href={`/katalog?jenis=${j.id}`} onClick={tutup} className={`${MENULINK} rapat text-[17px] uppercase`}>{j.nama}</Link>
              {j.kategori.length > 1 && (
                <ul>
                  {j.kategori.map((x) => (
                    <li key={x.id}><Link href={`/katalog?kategori=${x.id}`} onClick={tutup} className={MENULINK}>{x.nama}</Link></li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          <Link href="/katalog" onClick={tutup} className={MENULINK}>Semua produk</Link>
          <Link href="/#cara-pesan" onClick={tutup} className={MENULINK}>Cara pesan</Link>
        </nav>
      </Laci>
    </>
  );
}
