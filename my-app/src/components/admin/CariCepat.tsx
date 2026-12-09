'use client';
import { SearchIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import FotoProduk from '@/src/components/FotoProduk';
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/src/components/ui/command';
import { HALAMAN } from './halaman';

export type ProdukCari = { id: number; nama: string; gambar: string; kategori: string };

const TUJUAN = [
  ...HALAMAN,
  { judul: 'Tambah produk', href: '/admin/produk?ubah=baru' },
  { judul: 'Tambah jenis', href: '/admin/jenis?ubah=baru' },
  { judul: 'Tambah kategori', href: '/admin/kategori?ubah=baru' },
  { judul: 'Tambah banner', href: '/admin/banner?ubah=baru' },
];

/** Pencarian ke semua produk dan halaman. Dibuka dengan Ctrl K atau Cmd K. */
export default function CariCepat({ produk }: { produk: ProdukCari[] }) {
  const router = useRouter();
  const [buka, setBuka] = useState(false);

  useEffect(() => {
    const tekan = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== 'k' || !(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      setBuka((b) => !b);
    };
    document.addEventListener('keydown', tekan);
    return () => document.removeEventListener('keydown', tekan);
  }, []);

  const ke = (href: string) => () => { setBuka(false); router.push(href); };

  return (
    <>
      <button type="button" aria-keyshortcuts="Meta+K Control+K" title="Ctrl K" aria-label="Cari produk atau halaman" onClick={() => setBuka(true)} className="flex h-10 items-center gap-2.5 rounded-lg text-start text-sm text-redup max-lg:size-11 max-lg:justify-center max-lg:hover:bg-abu lg:w-72 lg:bg-abu lg:px-3.5 lg:hover:bg-[#ececee] xl:w-80"><SearchIcon aria-hidden="true" className="size-4.5 shrink-0" /><span className="flex-1 max-lg:hidden">Cari produk atau halaman</span><kbd className="rounded-md border border-line bg-white px-1.5 py-0.5 font-sans text-[11px] text-redup max-lg:hidden">Ctrl K</kbd></button>
      <CommandDialog open={buka} onOpenChange={setBuka} title="Pencarian" description="Cari produk atau halaman">
        <CommandInput placeholder="Nama produk atau halaman" />
        <CommandList>
          <CommandEmpty>Tidak ada yang cocok.</CommandEmpty>
          <CommandGroup heading="Ubah produk">
            {produk.map((p) => (
              <CommandItem key={p.id} value={`${p.nama} ${p.id}`} keywords={[p.kategori]} onSelect={ke(`/admin/produk?ubah=${p.id}`)}>
                <span className="relative isolate size-10 shrink-0 overflow-hidden rounded-sm bg-foto text-[0px]"><FotoProduk src={p.gambar} alt="" sizes="40px" className="mix-blend-multiply" /></span>
                <span className="truncate">{p.nama}</span>
              </CommandItem>
            ))}
          </CommandGroup>
          <CommandGroup heading="Buka">
            {TUJUAN.map((t) => <CommandItem key={t.href} value={t.judul} onSelect={ke(t.href)}>{t.judul}</CommandItem>)}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
