import type { Metadata } from 'next';
import { ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import Bingkai from '@/src/components/admin/Bingkai';
import FormLogin from '@/src/components/admin/FormLogin';
import Ombak from '@/src/components/admin/Ombak';
import { ambilAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Login admin', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanLogin() {
  if (await ambilAdmin()) redirect('/admin');

  return (
    <Bingkai>
      <main className="relative isolate flex flex-1 items-center justify-center overflow-hidden bg-malam p-4">
        <Ombak />
        <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-xl">
          <div className="bg-linear-to-r from-[#d6cdfd] to-[#9888fa]"><Image src="/gambar/admin/sambutan.webp" alt="" width={1272} height={364} sizes="448px" preload className="w-full" /></div>
          <div className="p-6 sm:p-8">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2.5 text-[18px] font-bold"><span className="ungu flex size-9 items-center justify-center rounded-lg text-white"><ShoppingBag aria-hidden="true" className="size-5" /></span>Gutama</Link>
            <h1 className="mt-4 text-[28px] leading-tight font-extrabold">Masuk ke admin</h1>
            <p className="mt-1.5 mb-6 text-body">Atur produk, kategori, banner, dan data toko.</p>
            <FormLogin />
          </div>
        </div>
      </main>
    </Bingkai>
  );
}
