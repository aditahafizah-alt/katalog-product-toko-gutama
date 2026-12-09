'use client';
import type { ColumnDef } from '@tanstack/react-table';
import { Download, Ellipsis, FolderInput, PackageCheck, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState, type FormEvent } from 'react';
import { toast } from 'sonner';
import { hapusBanyak, hapusProduk, ubahBanyak } from '@/app/admin/produk/aksi';
import FotoProduk from '@/src/components/FotoProduk';
import { Button } from '@/src/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/src/components/ui/dropdown-menu';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/src/components/ui/popover';
import { AKIBAT_HAPUS, bacaAngka } from '@/src/lib/formProduk';
import { cocokKata, rupiah } from '@/src/lib/format';
import type { PilihanForm, ProdukAdmin } from '@/src/lib/kelola';
import { STATUS, statusProduk, type Status } from '@/src/lib/saringan';
import { useFormulir } from './alamat';
import DialogHapus, { useHapus } from './DialogHapus';
import KepalaHalaman from './KepalaHalaman';
import LaciProduk from './LaciProduk';
import { LENCANA } from './lencana';
import StokCepat from './StokCepat';
import TabelData, { adaDi, KepalaKolom } from './TabelData';
import { unduhProduk } from './unduh';

const TANPA_FOTO = { nilai: 'tanpa-foto', label: 'Belum ada foto' };

type Props = { produk: ProdukAdmin[]; pilihan: PilihanForm };

/** Untuk mengurutkan, menyaring, dan mengubah banyak produk sekaligus. Stok didahulukan karena paling sering diganti. */
export default function KelolaProduk({ produk, pilihan }: Props) {
  const { buka, isi, bukaFormulir, tutup } = useFormulir(produk);
  const [hapus, setHapus] = useHapus();

  const kolom = useMemo<ColumnDef<ProdukAdmin>[]>(() => [
    {
      accessorKey: 'nama',
      header: ({ column }) => <KepalaKolom kolom={column} judul="Produk" />,
      cell: ({ row: { original: p } }) => (
        <button type="button" data-ubah={p.id} onClick={() => bukaFormulir(p.id)} className="group flex w-full items-center gap-3 text-start">
          <span className="relative isolate size-13 shrink-0 max-sm:size-10 overflow-hidden rounded-lg bg-foto text-[0px] max-[389px]:hidden"><FotoProduk src={p.gambar} alt="" sizes="52px" className="mix-blend-multiply" /></span>
          <span className="min-w-0">
            <span className="line-clamp-3 text-[15px] font-semibold underline-offset-4 group-hover:underline">{p.nama}</span>
            <span className="block text-redup @2xl/content:hidden">{rupiah(p.harga)}</span>
            {statusProduk(p) !== 'tampil' && <span className="block font-semibold text-warn @4xl/content:hidden">{STATUS[statusProduk(p)]}</span>}
          </span>
        </button>
      ),
      enableHiding: false,
      meta: { judul: 'Produk', className: 'w-1/2 whitespace-normal' },
    },
    {
      accessorKey: 'stok',
      header: ({ column }) => <KepalaKolom kolom={column} judul="Stok" />,
      cell: ({ row: { original: p } }) => <StokCepat id={p.id} nama={p.nama} stok={p.stok} />,
      meta: { judul: 'Stok' },
    },
    {
      accessorKey: 'harga',
      header: ({ column }) => <KepalaKolom kolom={column} judul="Harga" />,
      cell: ({ row }) => <span className="font-semibold tabular-nums">{rupiah(row.original.harga)}</span>,
      meta: { judul: 'Harga', className: '@max-2xl/content:hidden' },
    },
    {
      id: 'kategori',
      accessorFn: (p) => p.kategori.nama,
      getUniqueValues: (p) => [String(p.idKategori)],
      filterFn: adaDi,
      header: ({ column }) => <KepalaKolom kolom={column} judul="Kategori" />,
      cell: ({ row }) => <span className={LENCANA.netral}>{row.original.kategori.namaPendek}</span>,
      meta: { judul: 'Kategori', className: '@max-3xl/content:hidden' },
    },
    {
      id: 'status',
      accessorFn: (p) => STATUS[statusProduk(p)],
      getUniqueValues: (p) => [statusProduk(p), ...(p.gambar ? [] : [TANPA_FOTO.nilai])],
      filterFn: adaDi,
      header: ({ column }) => <KepalaKolom kolom={column} judul="Di toko" />,
      cell: ({ row }) => { const s = statusProduk(row.original); return <span className={LENCANA[s === 'tampil' ? 'baik' : s === 'menipis' ? 'waspada' : 'bahaya']}>{STATUS[s]}</span>; },
      meta: { judul: 'Di toko', className: '@max-4xl/content:hidden' },
    },
    {
      id: 'aksi',
      header: () => <span className="sr-only">Aksi</span>,
      cell: ({ row: { original: p } }) => (
        <DropdownMenu modal={false}>
          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" aria-label={`Aksi untuk ${p.nama}`}><Ellipsis /></Button></DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onSelect={() => bukaFormulir(p.id)}>Ubah</DropdownMenuItem>
            {p.stok > 0 && p.harga > 0 && <DropdownMenuItem asChild><Link href={`/produk/${p.id}`} prefetch={false}>Lihat di toko</Link></DropdownMenuItem>}
            <DropdownMenuItem variant="destructive" onSelect={() => setHapus({ nama: p.nama, akibat: AKIBAT_HAPUS, aksi: () => hapusProduk(p.id) })}>Hapus</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ),
      enableSorting: false,
      enableHiding: false,
      meta: { className: 'w-12 text-end' },
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- bukaFormulir dan setHapus tidak bergantung pada isi render
  ], []);

  const semuaKategori = pilihan.jenis.flatMap((j) => j.kategori);

  return (
    <>
      <KepalaHalaman ket="Centang beberapa produk untuk mengubahnya sekaligus.">
        <Button variant="outline" onClick={() => unduhProduk(produk)} className="h-11"><Download />Unduh CSV</Button>
        <Button onClick={() => bukaFormulir('baru')} className="h-11 px-6"><Plus />Tambah produk</Button>
      </KepalaHalaman>

      <TabelData
        data={produk}
        kolom={kolom}
        satuan="produk"
        cocok={cocokKata}
        saringan={[
          { kolom: 'status', judul: 'Di toko', pilihan: [...(Object.keys(STATUS) as Status[]).map((s) => ({ nilai: s, label: STATUS[s] })), TANPA_FOTO] },
          { kolom: 'kategori', judul: 'Kategori', pilihan: semuaKategori.map((k) => ({ nilai: String(k.id), label: k.nama })) },
        ]}
        kosong={semuaKategori.length ? 'Belum ada produk. Tambahkan yang pertama.' : <>Belum ada produk. <Link href="/admin/kategori" className="text-biru underline underline-offset-4">Buat kategori</Link> lebih dulu.</>}
        massal={(terpilih, selesai) => {
          const id = terpilih.map((p) => p.id);
          const pindah = async (k: { id: number; nama: string }) => {
            const gagal = await ubahBanyak(id, { idKategori: k.id }).catch(() => ({ pesan: 'Belum terkirim. Coba lagi.' }));
            if (gagal) return toast.error(gagal.pesan);
            toast.success(`${id.length} produk dipindahkan ke ${k.nama}`);
            selesai();
          };
          return (
            <>
              <StokMassal id={id} selesai={selesai} />
              <DropdownMenu>
                <DropdownMenuTrigger asChild><Button variant="ghost" className={DI_BILAH}><FolderInput />Pindahkan</Button></DropdownMenuTrigger>
                <DropdownMenuContent side="top" sideOffset={14} className="max-h-80">
                  <DropdownMenuLabel>Pindahkan ke kategori</DropdownMenuLabel>
                  {semuaKategori.map((k) => <DropdownMenuItem key={k.id} onSelect={() => pindah(k)}>{k.nama}</DropdownMenuItem>)}
                </DropdownMenuContent>
              </DropdownMenu>
              <Button variant="ghost" onClick={() => unduhProduk(terpilih)} className={`${DI_BILAH} max-sm:hidden`}><Download />Unduh CSV</Button>
              <Button variant="ghost" onClick={() => setHapus({ nama: `${id.length} produk`, akibat: AKIBAT_HAPUS, ketik: 'HAPUS', aksi: () => hapusBanyak(id), selesai })} className={DI_BILAH}><Trash2 />Hapus</Button>
            </>
          );
        }}
      />

      <LaciProduk buka={buka} isi={isi} tutup={tutup} pilihan={pilihan} />
      <DialogHapus data={hapus} tutup={() => setHapus(null)} />
    </>
  );
}

const DI_BILAH = 'px-3 text-white hover:bg-white/15 hover:text-white focus-visible:ring-white';

function StokMassal({ id, selesai }: { id: number[]; selesai: () => void }) {
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState('');

  async function simpan(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const stok = String(new FormData(e.currentTarget).get('stok'));
    if (bacaAngka(stok) === null) return setPesan('Isi dengan angka.');
    const gagal = await ubahBanyak(id, { stok }).catch(() => ({ pesan: 'Belum terkirim. Coba lagi.' }));
    if (gagal) return setPesan(gagal.pesan);
    toast.success(`Stok ${id.length} produk sekarang ${bacaAngka(stok)}`);
    setBuka(false);
    selesai();
  }

  return (
    <Popover open={buka} onOpenChange={(b) => { setPesan(''); setBuka(b); }}>
      <PopoverTrigger asChild><Button variant="ghost" className={DI_BILAH}><PackageCheck />Samakan stok</Button></PopoverTrigger>
      <PopoverContent side="top" sideOffset={14} className="w-64">
        <form onSubmit={simpan} noValidate className="grid gap-2">
          <Label htmlFor="stok-massal">Stok untuk {id.length} produk</Label>
          <div className="flex gap-2"><Input id="stok-massal" name="stok" inputMode="numeric" autoComplete="off" aria-invalid={Boolean(pesan)} onChange={() => setPesan('')} /><Button type="submit">Simpan</Button></div>
          <p role="alert" className="text-sm text-destructive empty:hidden">{pesan}</p>
        </form>
      </PopoverContent>
    </Popover>
  );
}
