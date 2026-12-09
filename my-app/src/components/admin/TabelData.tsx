'use client';
// Tabel dengan pencarian, saringan, urutan, pilihan kolom, halaman, dan aksi untuk banyak baris sekaligus
import {
  flexRender, getCoreRowModel, getFacetedRowModel, getFacetedUniqueValues, getFilteredRowModel, getPaginationRowModel, getSortedRowModel, useReactTable,
  type Column, type ColumnDef, type ColumnFiltersState, type RowData, type SortingState, type Table as TabelTanstack, type Updater, type VisibilityState,
} from '@tanstack/react-table';
import { ArrowDown, ArrowUp, CheckIcon, ChevronDown, ChevronLeft, ChevronRight, ChevronsUpDown, Columns3, RotateCcw, X, type LucideIcon } from 'lucide-react';
import { useMemo, useState, type ReactNode } from 'react';
import { Button } from '@/src/components/ui/button';
import { Checkbox } from '@/src/components/ui/checkbox';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList, CommandSeparator } from '@/src/components/ui/command';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/src/components/ui/dropdown-menu';
import { Input } from '@/src/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/src/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { useAlamatTabel } from './alamat';
import { cn } from '@/src/lib/utils';

declare module '@tanstack/react-table' {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- nama parameternya harus sama dengan aslinya
  interface ColumnMeta<TData extends RowData, TValue> {
    /** Nama kolom di menu Kolom */
    judul?: string;
    className?: string;
  }
}

export type Saringan = { kolom: string; judul: string; pilihan: { nilai: string; label: string }[] };

type Props<T> = {
  data: T[];
  kolom: ColumnDef<T>[];
  /** Contoh "produk" */
  satuan: string;
  cocok: (baris: T, kata: string) => boolean;
  saringan?: Saringan[];
  /** Tombol untuk baris yang dicentang. Tanpa ini, kotak centangnya tidak ada. */
  massal?: (terpilih: T[], selesai: () => void) => ReactNode;
  kosong: ReactNode;
};

const KOLOM_PILIH: ColumnDef<{ id: number; nama: string }> = {
  id: 'pilih',
  header: ({ table }) => <Checkbox checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')} onCheckedChange={(v) => table.toggleAllPageRowsSelected(Boolean(v))} aria-label="Pilih semua di halaman ini" className="translate-y-0.5" />,
  cell: ({ row }) => <Checkbox checked={row.getIsSelected()} onCheckedChange={(v) => row.toggleSelected(Boolean(v))} aria-label={`Pilih ${row.original.nama}`} className="translate-y-0.5" />,
  enableSorting: false,
  enableHiding: false,
  meta: { className: 'w-10 ps-3 max-sm:w-8' },
};

/** Untuk filterFn: kolomnya berisi salah satu pilihan yang dicentang */
export const adaDi = <T,>(baris: { getUniqueValues: (kolom: string) => unknown }, kolom: string, dipilih: T[]) => (baris.getUniqueValues(kolom) as T[]).some((n) => dipilih.includes(n));

export default function TabelData<T extends { id: number; nama: string }>({ data, kolom, satuan, cocok, saringan = [], massal, kosong }: Props<T>) {
  const [urutan, setUrutan] = useState<SortingState>([]);
  const [terlihat, setTerlihat] = useState<VisibilityState>({});
  const [centang, setCentang] = useState({});
  const [kata, setKata] = useState('');
  const [halaman, setHalaman] = useState({ pageIndex: 0, pageSize: 10 });

  // Saringan disimpan di alamat, supaya bisa ditautkan dari menu dan grafik
  const { baca, tulis } = useAlamatTabel();
  const diAlamat = saringan.map((s) => baca(s.kolom) ?? '').join('|');
  const [alamatLama, setAlamatLama] = useState(diAlamat);
  const [isiSaringan, setIsiSaringan] = useState(diAlamat); // langsung berganti, alamatnya menyusul
  if (diAlamat !== alamatLama) {
    setAlamatLama(diAlamat);
    setIsiSaringan(diAlamat);
  }
  const saring = useMemo<ColumnFiltersState>(
    () => saringan.flatMap((s, i) => {
      const nilai = isiSaringan.split('|')[i].split(',').filter(Boolean);
      return nilai.length ? [{ id: s.kolom, value: nilai }] : [];
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- susunan saringannya tetap, yang berubah hanya isinya
    [isiSaringan],
  );
  const keAwal = () => setHalaman((h) => ({ ...h, pageIndex: 0 }));
  function ubahSaring(baru: Updater<ColumnFiltersState>) {
    const hasil = typeof baru === 'function' ? baru(saring) : baru;
    const isi = saringan.map((s) => (hasil.find((h) => h.id === s.kolom)?.value as string[] | undefined)?.join(',') ?? '');
    setIsiSaringan(isi.join('|'));
    tulis(Object.fromEntries(saringan.map((s, i) => [s.kolom, isi[i] || null])));
    keAwal();
  }

  const semuaKolom = useMemo(() => (massal ? [KOLOM_PILIH as unknown as ColumnDef<T>, ...kolom] : kolom), [Boolean(massal), kolom]); // eslint-disable-line react-hooks/exhaustive-deps

  // eslint-disable-next-line react-hooks/incompatible-library -- TanStack Table belum mendukung React Compiler, yang di sini tidak dipakai
  const tabel = useReactTable({
    data,
    columns: semuaKolom,
    state: { sorting: urutan, columnVisibility: terlihat, rowSelection: centang, columnFilters: saring, globalFilter: kata, pagination: halaman },
    getRowId: (b) => String(b.id),
    autoResetPageIndex: false, // mengubah stok di halaman 2 tidak melempar kembali ke halaman 1
    onSortingChange: setUrutan,
    onColumnVisibilityChange: setTerlihat,
    onRowSelectionChange: setCentang,
    onColumnFiltersChange: ubahSaring,
    onPaginationChange: setHalaman,
    getColumnCanGlobalFilter: () => true,
    globalFilterFn: (baris, _kolom, k: string) => cocok(baris.original, k.trim().toLowerCase()),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  });

  // Halaman terakhir bisa hilang setelah isinya dihapus
  const akhir = Math.max(tabel.getPageCount() - 1, 0);
  if (halaman.pageIndex > akhir) setHalaman((h) => ({ ...h, pageIndex: akhir }));

  const terpilih = tabel.getFilteredSelectedRowModel().rows.map((b) => b.original);
  const disaring = saring.length > 0 || kata !== '';
  const kosongkan = () => { setKata(''); ubahSaring([]); };
  const baris = tabel.getRowModel().rows;

  return (
    <div className="kartu flex flex-col gap-4 p-3 sm:p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <Input type="search" aria-label={`Cari ${satuan}`} placeholder={`Cari ${satuan}`} value={kata} onChange={(e) => { setKata(e.target.value); keAwal(); }} className="w-full sm:w-64" />
          {saringan.map((s) => <SaringanKolom key={s.kolom} kolom={tabel.getColumn(s.kolom)} judul={s.judul} pilihan={s.pilihan} />)}
          {disaring && <Button variant="ghost" onClick={kosongkan}><X />Kosongkan</Button>}
        </div>
        <PilihanKolom tabel={tabel} />
      </div>

      <div className="overflow-hidden rounded-xl border border-line">
        <Table>
          <TableHeader>
            {tabel.getHeaderGroups().map((g) => (
              <TableRow key={g.id} className="hover:bg-transparent">
                {g.headers.map((h) => (
                  <TableHead key={h.id} aria-sort={h.column.getIsSorted() ? (h.column.getIsSorted() === 'asc' ? 'ascending' : 'descending') : undefined} className={h.column.columnDef.meta?.className}>
                    {flexRender(h.column.columnDef.header, h.getContext())}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {baris.map((b) => (
              <TableRow key={b.id} data-state={b.getIsSelected() ? 'selected' : undefined}>
                {b.getVisibleCells().map((c) => <TableCell key={c.id} className={c.column.columnDef.meta?.className}>{flexRender(c.column.columnDef.cell, c.getContext())}</TableCell>)}
              </TableRow>
            ))}
            {baris.length === 0 && (
              <TableRow className="hover:bg-transparent">
                <TableCell colSpan={semuaKolom.length} className="h-40 text-center whitespace-normal text-muted-foreground">
                  {data.length === 0 ? kosong : <>Tidak ada {satuan} yang cocok.<br /><Button variant="outline" size="sm" onClick={kosongkan} className="mt-3 text-foreground"><RotateCcw />Tampilkan semua</Button></>}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Halaman tabel={tabel} satuan={satuan} />
      {massal && terpilih.length > 0 && <AksiMassal jumlah={terpilih.length} satuan={satuan} batal={() => tabel.resetRowSelection()}>{massal(terpilih, () => tabel.resetRowSelection())}</AksiMassal>}
    </div>
  );
}

/** Judul kolom yang membuka pilihan urutan */
export function KepalaKolom<T>({ kolom, judul, className }: { kolom: Column<T>; judul: string; className?: string }) {
  const arah = kolom.getIsSorted();
  const Panah = arah === 'desc' ? ArrowDown : arah === 'asc' ? ArrowUp : ChevronsUpDown;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="ghost" size="sm" className={cn('-ms-3 h-8 text-muted-foreground data-[state=open]:bg-accent', className)}>{judul}<Panah /></Button></DropdownMenuTrigger>
      <DropdownMenuContent align="start">
        <DropdownMenuItem onSelect={() => kolom.toggleSorting(false)}>Dari kecil ke besar, A ke Z</DropdownMenuItem>
        <DropdownMenuItem onSelect={() => kolom.toggleSorting(true)}>Dari besar ke kecil, Z ke A</DropdownMenuItem>
        {arah && <DropdownMenuItem onSelect={() => kolom.clearSorting()}>Urutan awal</DropdownMenuItem>}
        {kolom.getCanHide() && <><DropdownMenuSeparator /><DropdownMenuItem onSelect={() => kolom.toggleVisibility(false)}>Sembunyikan kolom</DropdownMenuItem></>}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SaringanKolom<T>({ kolom, judul, pilihan }: Omit<Saringan, 'kolom'> & { kolom?: Column<T> }) {
  const jumlah = kolom?.getFacetedUniqueValues();
  const dipilih = (kolom?.getFilterValue() as string[] | undefined) ?? [];
  const ganti = (nilai: string) => {
    const baru = dipilih.includes(nilai) ? dipilih.filter((n) => n !== nilai) : [...dipilih, nilai];
    kolom?.setFilterValue(baru.length ? baru : undefined);
  };
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">{judul}{dipilih.length > 0 && <span className="font-semibold text-biru">{dipilih.length === 1 ? pilihan.find((p) => p.nilai === dipilih[0])?.label : `${dipilih.length} dipilih`}</span>}<ChevronDown /></Button>
      </PopoverTrigger>
      <PopoverContent className="w-60 p-0" align="start">
        <Command>
          <CommandInput placeholder={`Cari ${judul.toLowerCase()}`} />
          <CommandList>
            <CommandEmpty>Tidak ada yang cocok.</CommandEmpty>
            <CommandGroup>
              {pilihan.map((p) => {
                const aktif = dipilih.includes(p.nilai);
                return (
                  <CommandItem key={p.nilai} value={`${p.label} ${p.nilai}`} onSelect={() => ganti(p.nilai)}>
                    <span className={cn('flex size-4 shrink-0 items-center justify-center rounded-[5px] border border-primary', aktif ? 'bg-primary' : 'opacity-50 [&_svg]:invisible')}><CheckIcon className="size-3.5 text-primary-foreground" /></span>
                    <span>{p.label}</span>
                    {aktif && <span className="sr-only">(dipilih)</span>}
                    <span className="ms-auto text-sm text-redup tabular-nums">{jumlah?.get(p.nilai) ?? 0}</span>
                  </CommandItem>
                );
              })}
            </CommandGroup>
            {dipilih.length > 0 && <><CommandSeparator /><CommandGroup><CommandItem onSelect={() => kolom?.setFilterValue(undefined)} className="justify-center">Hapus saringan</CommandItem></CommandGroup></>}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}

function PilihanKolom<T>({ tabel }: { tabel: TabelTanstack<T> }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild><Button variant="ghost" className="ms-auto hidden lg:flex"><Columns3 />Atur kolom</Button></DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuLabel>Kolom yang tampil</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {tabel.getAllColumns().filter((k) => k.getCanHide()).map((k) => (
          <DropdownMenuCheckboxItem key={k.id} checked={k.getIsVisible()} onSelect={(e) => e.preventDefault()} onCheckedChange={(v) => k.toggleVisibility(Boolean(v))}>{k.columnDef.meta?.judul ?? k.id}</DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** Contoh: 1 2 3 4 … 10 */
function nomorHalaman(kini: number, akhir: number): (number | '…')[] {
  if (akhir <= 5) return Array.from({ length: akhir }, (_, i) => i + 1);
  if (kini <= 3) return [1, 2, 3, 4, '…', akhir];
  if (kini >= akhir - 2) return [1, '…', akhir - 3, akhir - 2, akhir - 1, akhir];
  return [1, '…', kini - 1, kini, kini + 1, '…', akhir];
}

function Halaman<T>({ tabel, satuan }: { tabel: TabelTanstack<T>; satuan: string }) {
  const { pageIndex, pageSize } = tabel.getState().pagination;
  const jumlah = tabel.getFilteredRowModel().rows.length;
  const akhir = Math.max(tabel.getPageCount(), 1);
  const kini = pageIndex + 1;
  const panah = (label: string, Gambar: LucideIcon, tujuan: number, className = '') => (
    <Button variant="outline" size="icon" className={cn('size-8', className)} aria-label={label} disabled={tujuan < 0 || tujuan >= akhir || tujuan === pageIndex} onClick={() => tabel.setPageIndex(tujuan)}><Gambar /></Button>
  );
  return (
    <div className="flex items-center justify-between gap-4 @max-2xl/content:flex-col-reverse">
      <div className="flex items-center gap-2 text-sm font-medium">
        <Select value={String(pageSize)} onValueChange={(v) => tabel.setPagination({ pageIndex: 0, pageSize: Number(v) })}>
          <SelectTrigger aria-label="Baris per halaman" className="h-8! w-17.5"><SelectValue /></SelectTrigger>
          <SelectContent side="top">{[10, 20, 30, 50].map((n) => <SelectItem key={n} value={String(n)}>{n}</SelectItem>)}</SelectContent>
        </Select>
        <p>per halaman, {jumlah} {satuan}</p>
      </div>
      <div className="flex items-center gap-2">
        <p className="me-4 text-sm font-medium whitespace-nowrap @max-3xl/content:hidden">Halaman {kini} dari {akhir}</p>
        {panah('Halaman sebelumnya', ChevronLeft, pageIndex - 1)}
        {nomorHalaman(kini, akhir).map((n, i) => (n === '…'
          ? <span key={`jeda-${i}`} className="px-1 text-sm text-muted-foreground @max-md/content:hidden">…</span>
          : <Button key={n} variant={n === kini ? 'default' : 'outline'} aria-label={`Halaman ${n}`} aria-current={n === kini ? 'page' : undefined} className={cn('h-8 px-2 max-md:min-w-11 md:min-w-8', akhir > 4 && n !== kini && '@max-md/content:hidden')} onClick={() => tabel.setPageIndex(n - 1)}>{n}</Button>))}
        {panah('Halaman berikutnya', ChevronRight, pageIndex + 1)}
      </div>
    </div>
  );
}

/** Bilah yang menempel di bawah layar selama ada baris yang dicentang */
function AksiMassal({ jumlah, satuan, batal, children }: { jumlah: number; satuan: string; batal: () => void; children: ReactNode }) {
  return (
    <div role="toolbar" aria-label={`Aksi untuk ${jumlah} ${satuan} yang dipilih`} className="sticky bottom-4 z-30 rounded-xl bg-malam text-white shadow-lg">
      <div className="flex flex-wrap items-center gap-x-1 px-4 py-2.5">
        <p role="status" className="me-4 text-[15px] font-semibold whitespace-nowrap max-sm:w-full">{jumlah} {satuan} dipilih</p>
        {children}
        <Button variant="ghost" size="icon" onClick={batal} aria-label="Batalkan pilihan" className="ms-auto text-white hover:bg-white/15 hover:text-white focus-visible:ring-white"><X /></Button>
      </div>
    </div>
  );
}
