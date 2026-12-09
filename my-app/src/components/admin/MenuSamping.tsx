'use client';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { HALAMAN } from './halaman';
import Logo from '@/src/components/Logo';

export type Pilihan = { id: number; nama: string };
type Props = { jenis: Pilihan[]; kategori: Pilihan[]; /** Dijalankan saat tautannya ditekan, untuk menutup menu di ponsel */ pilih?: () => void };

const FOKUS = 'outline-none focus-visible:ring-2 focus-visible:ring-ink';

export default function MenuSamping({ jenis, kategori, pilih }: Props) {
  const alamat = usePathname();
  const [terbuka, setTerbuka] = useState('');
  // Isi di bawah Jenis dan Kategori: langsung ke daftar yang sudah disaring
  const cabang: Record<string, { nama: string; href: string }[] | undefined> = {
    '/admin/jenis': jenis.map((j) => ({ nama: j.nama, href: `/admin/kategori?jenis=${j.id}` })),
    '/admin/kategori': kategori.map((k) => ({ nama: k.nama, href: `/admin/produk?kategori=${k.id}` })),
  };

  return (
    <div className="flex h-full flex-col border-e border-line bg-white text-ink">
      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
        <Link href="/admin" onClick={pilih} className={`mt-4 flex h-11 items-center rounded-lg px-2 text-[17px] ${FOKUS}`}>
          <Logo />
        </Link>
        <nav aria-label="Menu admin" className="mt-7">
          <p aria-hidden="true" className="px-3 pb-2 text-[12px] font-medium tracking-wider text-redup uppercase">Menu</p>
          <ul className="space-y-1">
            {HALAMAN.map(({ judul, href, Ikon }) => {
              const anak = cabang[href];
              const buka = terbuka === href;
              return (
                <li key={href}>
                  <div className="relative">
                    <Link href={href} onClick={pilih} aria-current={alamat === href ? 'page' : undefined} className={`flex h-10 items-center gap-3 rounded-lg px-3 text-[15px] font-medium text-body transition-colors hover:bg-abu hover:text-ink aria-[current=page]:bg-ink aria-[current=page]:text-white max-lg:h-11 ${FOKUS}`}>
                      <Ikon aria-hidden="true" className="size-[18px]" strokeWidth={1.8} />{judul}
                    </Link>
                    {anak && anak.length > 0 && (
                      <button type="button" aria-expanded={buka} aria-label={`Isi ${judul}`} onClick={() => setTerbuka(buka ? '' : href)} className={`absolute inset-y-0 end-0 flex w-10 items-center justify-center rounded-lg ${alamat === href ? 'text-white/80 hover:bg-white/15' : 'text-redup hover:bg-black/5'} ${FOKUS}`}>
                        <ChevronRight aria-hidden="true" className={`size-4.5 transition-transform ${buka ? 'rotate-90' : ''}`} />
                      </button>
                    )}
                  </div>
                  {anak && buka && (
                    <ul className="my-1 ms-5 border-s border-line ps-2.5">
                      {anak.map((a) => <li key={a.href}><Link href={a.href} onClick={pilih} className={`flex min-h-8 items-center rounded-lg px-3 py-1.5 text-[14px] text-body hover:bg-abu hover:text-ink max-lg:min-h-11 ${FOKUS}`}>{a.nama}</Link></li>)}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
      {/* prefetch={false}: kalau beranda dimuat di latar belakang tepat saat data disimpan, hasil lamanya
          tersimpan di cache dan pembeli melihat data lama sampai sekitar satu menit. */}
      <Link href="/" prefetch={false} className={`group m-3 mt-0 flex items-center gap-3 rounded-xl border border-line p-3 transition-colors hover:bg-abu ${FOKUS}`}>
        <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">Lihat toko</span><span className="block text-[13px] text-redup">Halaman yang dilihat pembeli</span></span>
        <ArrowUpRight aria-hidden="true" className="size-4.5 shrink-0 text-redup transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-ink" />
      </Link>
    </div>
  );
}
