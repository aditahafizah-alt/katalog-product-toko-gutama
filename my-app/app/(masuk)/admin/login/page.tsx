import type { Metadata } from 'next';
import { ArrowLeft, Info } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import type { CSSProperties } from 'react';
import Bingkai from '@/src/components/admin/Bingkai';
import FormLogin from '@/src/components/admin/FormLogin';
import { ambilAdmin } from '@/src/lib/sesi';
import Logo from '@/src/components/Logo';

export const metadata: Metadata = { title: 'Login admin', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

// Halaman login memakai warna netral sendiri, lepas dari tema ungu admin
const netral = {
  '--color-ink': '#0e0e10',
  '--color-body': '#52525b',
  '--color-redup': '#71717a',
  '--color-biru': '#0e0e10',
  '--color-field': '#8a8a93',
  '--color-line': '#e4e4e7',
  '--color-abu': '#f4f4f5',
} as CSSProperties;

// Foto panel kanan, ganti FOTO untuk menukar. Sumber (Lisensi Unsplash):
// dinding: Alin, unsplash.com/photos/rQqrN3tTibg; pelangi: Sandy Millar, unsplash.com/photos/sYgzIZKxqyA
const PILIHAN = {
  dinding: { src: '/gambar/admin/login-dinding.webp', fokus: '50% 50%', terang: false },
  pelangi: { src: '/gambar/admin/login-pelangi.webp', fokus: '62% 50%', terang: true },
};
const FOTO = PILIHAN.dinding;

export default async function HalamanLogin() {
  if (await ambilAdmin()) redirect('/admin');

  return (
    <Bingkai>
      <main style={netral} className="grid flex-1 bg-white text-ink lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex min-h-dvh flex-col px-6 py-6 sm:px-12 sm:py-8 pendek:sm:py-5">
          {/* Logo dan tautan kembali sebaris di atas, supaya tinggi layar laptop habis untuk formulir */}
          <div className="flex items-center justify-between gap-4">
            <Link href="/" className="inline-flex min-h-11 w-fit items-center text-[17px]">
              <Logo ukuran={36} />
            </Link>
            <Link href="/" className="group inline-flex min-h-11 items-center gap-1.5 text-sm text-redup transition-colors hover:text-ink">
              <ArrowLeft aria-hidden="true" className="size-4 transition-transform group-hover:-translate-x-0.5" />Kembali ke toko
            </Link>
          </div>

          <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-12 pendek:py-4 animate-in fade-in slide-in-from-bottom-3 duration-700 motion-reduce:animate-none">
            <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1 text-[13px] font-medium text-body pendek:hidden">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-emerald-500" />Login Admin
            </p>
            <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.03em] pendek:text-[32px]">Selamat datang kembali</h1>
            <p className="mt-3 mb-9 text-[15px] leading-relaxed text-body pendek:mt-2 pendek:mb-6">Masuk untuk mengelola produk, kategori, banner, dan data toko.</p>
            <FormLogin />
            <p className="mt-6 flex gap-2.5 rounded-xl pendek:mt-4 bg-abu px-4 py-3 text-[13px] leading-relaxed text-body">
              <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-redup" />
              <span>Hanya akun akun yang sudah terdaftar yang bisa masuk. Belum punya akun? Minta dibuatkan admin toko.</span>
            </p>
          </div>
        </div>

        <div className="sticky top-3 m-3 hidden h-[calc(100dvh-1.5rem)] self-start overflow-hidden rounded-3xl bg-abu lg:block">
          <Image src={FOTO.src} alt="" fill preload sizes="55vw" className="object-cover animate-in fade-in zoom-in-105 duration-1000 motion-reduce:animate-none" style={{ objectPosition: FOTO.fokus }} />
          <div className={`absolute inset-x-0 p-10 xl:p-12 ${FOTO.terang ? 'top-0 text-ink' : 'bottom-0 bg-linear-to-t from-black/75 via-black/30 to-transparent pt-40 text-white xl:pt-48'}`}>
            <p className="judul max-w-md text-[34px] leading-[1.1] font-semibold tracking-[-0.02em] text-balance">Setiap pasang, tertata rapi.</p>
            <p className={`mt-3 max-w-sm text-[15px] leading-relaxed ${FOTO.terang ? 'text-body' : 'text-white/75'}`}>Atur katalog Gutama dari satu tempat: produk, kategori, banner, dan data toko.</p>
          </div>
        </div>
      </main>
    </Bingkai>
  );
}
