'use client';
import { ArrowRight, ChevronRight, ShoppingBag, Store } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { HALAMAN } from './halaman';
import Ombak from './Ombak';

export type Pilihan = { id: number; nama: string };
type Props = { jenis: Pilihan[]; kategori: Pilihan[]; /** Dijalankan saat tautannya ditekan, untuk menutup menu di ponsel */ pilih?: () => void };

const FOKUS = 'outline-none focus-visible:ring-2 focus-visible:ring-white';

export default function MenuSamping({ jenis, kategori, pilih }: Props) {
  const alamat = usePathname();
  const [terbuka, setTerbuka] = useState('');
  // Isi di bawah Jenis dan Kategori: langsung ke daftar yang sudah disaring
  const cabang: Record<string, { nama: string; href: string }[] | undefined> = {
    '/admin/jenis': jenis.map((j) => ({ nama: j.nama, href: `/admin/kategori?jenis=${j.id}` })),
    '/admin/kategori': kategori.map((k) => ({ nama: k.nama, href: `/admin/produk?kategori=${k.id}` })),
  };

  return (
    <div className="relative isolate flex h-full flex-col overflow-hidden bg-malam text-white">
      <Ombak />
      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-6">
        <Link href="/admin" onClick={pilih} className={`mt-4 flex items-center gap-3.5 rounded-xl p-2 ${FOKUS}`}>
          <span className="ungu flex size-12 shrink-0 items-center justify-center rounded-xl"><ShoppingBag aria-hidden="true" className="size-6.5" /></span>
          <span><span className="block text-[22px] leading-tight font-bold">Gutama</span><span className="block text-sm text-white/75">Halaman admin</span></span>
        </Link>
        <nav aria-label="Menu admin" className="mt-8">
          <p aria-hidden="true" className="px-3 pb-3 text-[13px] tracking-wider text-white/70 uppercase">Menu utama</p>
          <ul className="space-y-1">
            {HALAMAN.map(({ judul, href, Ikon }) => {
              const anak = cabang[href];
              const buka = terbuka === href;
              return (
                <li key={href}>
                  <div className="relative">
                    <Link href={href} onClick={pilih} aria-current={alamat === href ? 'page' : undefined} className={`flex h-12 items-center gap-4 rounded-lg px-4.5 text-[16px] font-medium hover:bg-white/10 aria-[current=page]:bg-linear-to-r aria-[current=page]:from-[#6e54f7] aria-[current=page]:to-[#5f3fe6] ${FOKUS}`}>
                      <Ikon aria-hidden="true" className="size-5.5" strokeWidth={1.8} />{judul}
                    </Link>
                    {anak && anak.length > 0 && (
                      <button type="button" aria-expanded={buka} aria-label={`Isi ${judul}`} onClick={() => setTerbuka(buka ? '' : href)} className={`absolute inset-y-0 end-0 flex w-11 items-center justify-center rounded-lg hover:bg-white/10 ${FOKUS}`}>
                        <ChevronRight aria-hidden="true" className={`size-4.5 transition-transform ${buka ? 'rotate-90' : ''}`} />
                      </button>
                    )}
                  </div>
                  {anak && buka && (
                    <ul className="my-1 ms-7.5 border-s border-white/25 ps-3">
                      {anak.map((a) => <li key={a.href}><Link href={a.href} onClick={pilih} className={`flex min-h-9 items-center rounded-lg px-3 py-1.5 text-[15px] text-white/85 hover:bg-white/10 hover:text-white max-lg:min-h-11 ${FOKUS}`}>{a.nama}</Link></li>)}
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
      <Link href="/" prefetch={false} className={`group m-4.5 mt-0 block rounded-xl border border-[#6c62d9] bg-[#241f55]/90 p-5 [@media(max-height:720px)]:hidden ${FOKUS}`}>
        <Store aria-hidden="true" className="size-8 text-[#c3b8ff]" strokeWidth={1.6} />
        <span className="mt-3 block text-[18px] font-bold">Lihat toko</span>
        <span className="mt-1 flex items-end justify-between gap-3 text-sm text-white/85">Buka halaman yang dilihat pembeli.<span className="ungu flex size-8 shrink-0 items-center justify-center rounded-full"><ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5" /></span></span>
      </Link>
    </div>
  );
}
