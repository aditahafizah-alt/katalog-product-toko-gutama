'use client';
import { Bell, ChevronDown, Menu, UserRound } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type CSSProperties, type ReactNode } from 'react';
import { Toaster } from 'sonner';
import { keluar } from '@/app/admin/aksi';
import FotoProduk from '@/src/components/FotoProduk';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/src/components/ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from '@/src/components/ui/popover';
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from '@/src/components/ui/sheet';
import { STATUS, type Status } from '@/src/lib/saringan';
import Bingkai from './Bingkai';
import CariCepat, { type ProdukCari } from './CariCepat';
import { HALAMAN } from './halaman';
import MenuSamping, { type Pilihan } from './MenuSamping';

export type Akun = { nama: string; email: string };
type Produk = ProdukCari & { stok: number; status: Status };
type Props = { akun: Akun; produk: Produk[]; jenis: Pilihan[]; kategori: Pilihan[]; children: ReactNode };

const TOMBOL = 'flex size-10 shrink-0 items-center justify-center rounded-lg text-body hover:bg-abu hover:text-ink max-md:size-11';

/** Menu samping, bilah atas, dan bidang isi. Dipasang sekali di app/admin/layout.tsx. */
export default function Kerangka({ akun, produk, jenis, kategori, children }: Props) {
  const alamat = usePathname();
  const judul = HALAMAN.find((h) => h.href === alamat)?.judul ?? 'Admin';
  const [menu, setMenu] = useState(true); // layar lebar
  const [laci, setLaci] = useState(false); // ponsel dan tablet

  return (
    <Bingkai>
      <a href="#isi-admin" className="fixed start-4 top-0 z-50 -translate-y-20 rounded-md bg-white px-4 py-3 font-medium shadow-md focus:translate-y-3">Langsung ke isi</a>
      <div className="flex flex-1">
        {menu && <aside className="sticky top-0 h-dvh w-60 shrink-0 max-lg:hidden"><MenuSamping jenis={jenis} kategori={kategori} /></aside>}
        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-40 flex h-16 items-center gap-1 border-b border-line bg-white/85 px-2 backdrop-blur-md sm:gap-2 sm:px-5">
            <button type="button" aria-label={menu ? 'Sembunyikan menu' : 'Tampilkan menu'} aria-expanded={menu} onClick={() => setMenu(!menu)} className={`${TOMBOL} max-lg:hidden`}><Menu aria-hidden="true" className="size-5" /></button>
            <Sheet open={laci} onOpenChange={setLaci}>
              <SheetTrigger aria-label="Buka menu" className={`${TOMBOL} lg:hidden`}><Menu aria-hidden="true" className="size-5" /></SheetTrigger>
              <SheetContent side="left" className="w-72 gap-0 border-0 p-0 [&>button]:inset-e-2 [&>button]:top-4 [&>button]:flex [&>button]:size-11 [&>button]:items-center [&>button]:justify-center [&>button]:text-ink [&>button]:opacity-100 [&>button[data-state=open]]:bg-transparent">
                <SheetTitle className="sr-only">Menu admin</SheetTitle>
                <SheetDescription className="sr-only">Pindah ke halaman admin lain</SheetDescription>
                <MenuSamping jenis={jenis} kategori={kategori} pilih={() => setLaci(false)} />
              </SheetContent>
            </Sheet>
            <div className="min-w-0 sm:ms-3">
              <h1 className="truncate text-[18px] leading-tight font-semibold tracking-tight sm:text-[20px]">{judul}</h1>
              <p className="truncate text-[13px] text-redup max-sm:hidden">{alamat === '/admin' ? 'Ringkasan toko' : <><Link href="/admin" className="underline-offset-4 hover:underline">Dashboard</Link> / {judul}</>}</p>
            </div>
            <div className="ms-auto flex items-center sm:gap-2">
              <CariCepat produk={produk} />
              <Pemberitahuan produk={produk.filter((p) => p.status !== 'tampil').sort((a, b) => a.stok - b.stok)} />
              <DropdownMenu modal={false}>
                <DropdownMenuTrigger aria-label={`Akun ${akun.nama}`} className="flex h-12 items-center gap-2.5 rounded-lg px-1 text-start hover:bg-abu sm:px-2">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white uppercase">{akun.nama.trim()[0] ?? <UserRound aria-hidden="true" className="size-5" />}</span>
                  <span className="max-md:hidden"><span className="block max-w-36 truncate text-sm leading-tight font-semibold">{akun.nama}</span><span className="block text-[12px] text-redup">Administrator</span></span>
                  <ChevronDown aria-hidden="true" className="size-4 max-md:hidden" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="truncate font-normal text-muted-foreground">{akun.email}</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild><Link href="/" prefetch={false}>Lihat toko</Link></DropdownMenuItem>
                  <DropdownMenuItem asChild><Link href="/admin/pengguna">Akun dan kata sandi</Link></DropdownMenuItem>
                  <DropdownMenuItem onSelect={() => keluar()}>Keluar</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          <main id="isi-admin" className="@container/content mx-auto flex w-full max-w-[1680px] flex-1 flex-col p-3 pb-10 sm:p-4.5 sm:pb-10">{children}</main>
        </div>
      </div>
      <Toaster
        position="bottom-right"
        containerAriaLabel="Pemberitahuan"
        style={{ '--normal-bg': 'var(--color-malam)', '--normal-text': '#fff', '--normal-border': 'var(--color-malam)', '--border-radius': '10px', fontFamily: 'inherit' } as CSSProperties}
        toastOptions={{ style: { fontSize: 14 }, classNames: { actionButton: 'bg-white! text-ink!' } }}
      />
    </Bingkai>
  );
}

/** Lonceng: produk yang menipis, habis, atau belum ada harganya. Titik merahnya hanya ada kalau daftarnya berisi. */
function Pemberitahuan({ produk }: { produk: Produk[] }) {
  const [buka, setBuka] = useState(false);
  const judul = produk.length ? `${produk.length} produk perlu diisi` : 'Pemberitahuan';
  return (
    <Popover open={buka} onOpenChange={setBuka}>
      <PopoverTrigger aria-label={judul} className={`${TOMBOL} relative`}>
        <Bell aria-hidden="true" className="size-5" />
        {produk.length > 0 && <span className="absolute end-2 top-2 size-2.5 rounded-full border-2 border-white bg-[#e11d48]" />}
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-1.5rem)] p-0">
        <p className="border-b border-line px-4 py-3 font-semibold">{judul}</p>
        {produk.length ? (
          <ul className="max-h-80 overflow-y-auto p-1.5">
            {produk.map((p) => (
              <li key={p.id}>
                <Link href={`/admin/produk?ubah=${p.id}`} onClick={() => setBuka(false)} className="flex items-center gap-3 rounded-lg p-2 hover:bg-abu">
                  <span className="relative isolate size-11 shrink-0 overflow-hidden rounded-lg bg-foto text-[0px]"><FotoProduk src={p.gambar} alt="" sizes="44px" className="mix-blend-multiply" /></span>
                  <span className="min-w-0"><span className="block truncate text-sm font-semibold">{p.nama}</span><span className="block text-sm text-warn">{p.status === 'menipis' ? `Sisa ${p.stok}` : `${STATUS[p.status]}, tidak tampil di toko`}</span></span>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="px-4 py-6 text-sm text-redup">Semua produk punya harga dan stoknya cukup.</p>}
      </PopoverContent>
    </Popover>
  );
}
