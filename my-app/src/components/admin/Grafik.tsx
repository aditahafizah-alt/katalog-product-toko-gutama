'use client';
import { ChartColumn, Layers } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import KartuIsi from './KartuIsi';

type Batang = { id: number; idJenis: number; nama: string; namaPendek: string; jumlah: number };
type Jenis = { id: number; nama: string; jumlah: number };

/** Angka di sumbu tegak, dari atas ke nol, dalam 4 langkah bulat. Contoh 8, 6, 4, 2, 0 */
function skala(maks: number) {
  const kasar = Math.max(maks / 4, 1);
  const pangkat = 10 ** Math.floor(Math.log10(kasar));
  const langkah = [1, 2, 5, 10].map((n) => n * pangkat).find((n) => n >= kasar) ?? kasar;
  return [4, 3, 2, 1, 0].map((n) => n * langkah);
}

export function ProdukPerKategori({ data, jenis }: { data: Batang[]; jenis: Jenis[] }) {
  const [pilihan, setPilihan] = useState('semua');
  const tampil = pilihan === 'semua' ? data : data.filter((b) => String(b.idJenis) === pilihan);
  const sumbu = skala(Math.max(0, ...tampil.map((b) => b.jumlah)));

  return (
    <KartuIsi
      Ikon={ChartColumn}
      judul="Produk per Kategori"
      aksi={(
        <Select value={pilihan} onValueChange={setPilihan}>
          <SelectTrigger aria-label="Saring jenis" className="h-9 border-line"><SelectValue /></SelectTrigger>
          <SelectContent align="end"><SelectItem value="semua">Semua jenis</SelectItem>{jenis.map((j) => <SelectItem key={j.id} value={String(j.id)}>{j.nama}</SelectItem>)}</SelectContent>
        </Select>
      )}
    >
      {tampil.length === 0 ? <p className="m-auto py-12 text-redup">Belum ada kategori.</p> : (
        <div className="relative mt-5 flex h-52 flex-col ps-7 @max-xl/content:h-60">
          <div aria-hidden="true" className="absolute inset-x-0 top-5 bottom-9 flex @max-xl/content:bottom-16 flex-col justify-between">
            {sumbu.map((n) => <div key={n} className="flex h-0 items-center gap-2 text-[13px] text-redup tabular-nums"><span className="w-5 text-end">{n}</span><span className={`flex-1 border-t ${n ? 'border-dashed' : ''}`} /></div>)}
          </div>
          <ul className="relative flex flex-1 gap-0.5">
            {tampil.map((b) => (
              <li key={b.id} className="flex min-w-0 flex-1">
                <Link href={`/admin/produk?kategori=${b.id}`} title={b.nama} aria-label={`${b.nama}: ${b.jumlah} produk`} className="group flex min-w-0 flex-1 flex-col rounded-md">
                  <span className="relative mx-auto mt-5 w-full max-w-13 flex-1">
                    <span className="absolute inset-x-0 bottom-0 rounded-t-md bg-ink transition-colors group-hover:bg-[#3f3f46]" style={{ height: `${(b.jumlah / sumbu[0]) * 100}%` }}>
                      <span className="absolute inset-x-0 bottom-full text-center text-[13px] leading-5 font-semibold">{b.jumlah}</span>
                    </span>
                  </span>
                  <span className="flex h-9 justify-center pt-1.5 text-center text-[12px] leading-tight text-body group-hover:text-ink @max-xl/content:h-16 @max-xl/content:rotate-180 @max-xl/content:items-center @max-xl/content:justify-end @max-xl/content:pt-0 @max-xl/content:pb-1.5 @max-xl/content:[writing-mode:vertical-rl]">{b.namaPendek}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </KartuIsi>
  );
}

// Urutannya tetap dan sudah diperiksa untuk buta warna. Jenis kelima dan seterusnya digabung menjadi Lainnya.
const WARNA = ['#18181b', '#3b82f6', '#f59e0b', '#14b8a6'];
const LILIT = 2 * Math.PI * 40;

export function DistribusiJenis({ jenis }: { jenis: Jenis[] }) {
  const total = jenis.reduce((n, j) => n + j.jumlah, 0);
  const sisa = jenis.slice(WARNA.length);
  const bagian = [
    ...jenis.slice(0, WARNA.length).map((j, i) => ({ ...j, warna: WARNA[i] })),
    ...(sisa.length ? [{ id: 0, nama: 'Lainnya', jumlah: sisa.reduce((n, j) => n + j.jumlah, 0), warna: '#a1a1aa' }] : []),
  ];

  return (
    <KartuIsi Ikon={Layers} judul="Distribusi Jenis Produk" garis>
      {total === 0 ? <p className="m-auto py-12 text-redup">Belum ada produk.</p> : (
        <div className="my-auto flex flex-wrap items-center justify-center gap-x-5 gap-y-4 pt-4">
          <div className="relative size-36 shrink-0">
            <svg aria-hidden="true" viewBox="0 0 100 100" className="size-full -rotate-90">
              {bagian.map((b, i) => {
                if (b.jumlah === 0) return null;
                const mulai = bagian.slice(0, i).reduce((n, x) => n + x.jumlah, 0) / total;
                const celah = b.jumlah === total ? 0 : 1.2;
                return <circle key={b.id} cx="50" cy="50" r="40" fill="none" stroke={b.warna} strokeWidth="18" strokeDasharray={`${(b.jumlah / total) * LILIT - celah} ${LILIT}`} strokeDashoffset={-mulai * LILIT} className="hover:brightness-110"><title>{`${b.nama}: ${b.jumlah} produk`}</title></circle>;
              })}
            </svg>
            <p className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-[26px] leading-none font-semibold tracking-tight">{total}</span><span className="mt-1 text-sm text-redup">Produk</span></p>
          </div>
          <ul className="min-w-40 flex-1 space-y-3.5 text-sm">
            {bagian.map((b) => (
              <li key={b.id} className="flex items-center gap-2.5"><span aria-hidden="true" className="size-3.5 shrink-0 rounded-full" style={{ background: b.warna }} /><span className="min-w-0 flex-1">{b.nama}</span><span className="whitespace-nowrap tabular-nums">{Math.round((b.jumlah / total) * 100)}% ({b.jumlah})</span></li>
            ))}
          </ul>
        </div>
      )}
    </KartuIsi>
  );
}
