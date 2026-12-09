'use client';
import { ArrowRight, ArrowUpRight, Box, ChevronLeft, ChevronRight, Image as IkonGambar, Layers, MapPin, Pencil, Phone, Plus, Store, Tag, TriangleAlert, Users, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import FotoProduk from '@/src/components/FotoProduk';
import { Button } from '@/src/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/src/components/ui/table';
import { rupiah } from '@/src/lib/format';
import type { PilihanForm, ProdukAdmin } from '@/src/lib/kelola';
import { STOK_MENIPIS } from '@/src/lib/saringan';
import { DistribusiJenis, ProdukPerKategori } from './Grafik';
import KartuIsi from './KartuIsi';
import { LENCANA } from './lencana';

type Banner = { id: number; judul: string; isi: string; url: string; fokus: string };
type Props = {
  nama: string;
  produk: ProdukAdmin[];
  jenis: PilihanForm['jenis'];
  banner: Banner[];
  pengguna: number;
  toko?: { nama: string; alamat: string; noTelfon: string };
};

const TOMBOL_LEMBUT = 'bg-abu text-ink hover:bg-[#e9e9eb]';
const ALAMAT_MENIPIS = '/admin/produk?status=menipis,habis';

export default function Dashboard({ nama, produk, jenis, banner, pengguna, toko }: Props) {
  const kategori = jenis.flatMap((j) => j.kategori).map((k) => ({ ...k, jumlah: produk.filter((p) => p.idKategori === k.id).length }));
  const perJenis = jenis.map((j) => ({ id: j.id, nama: j.nama, jumlah: kategori.filter((k) => k.idJenis === j.id).reduce((n, k) => n + k.jumlah, 0) }));
  const tampil = produk.filter((p) => p.stok > 0 && p.harga > 0).length;
  const terisi = kategori.filter((k) => k.jumlah > 0).length;
  const menipis = produk.filter((p) => p.stok <= STOK_MENIPIS).length;

  return (
    <div className="grid gap-4">
      <section className="relative isolate flex min-h-52 items-center overflow-hidden rounded-2xl bg-malam text-white">
        <Image src="/gambar/admin/login-dinding.webp" alt="" fill preload sizes="(min-width: 1024px) 70vw, 100vw" className="-z-20 object-cover object-[50%_40%]" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-malam via-malam/85 via-40% to-malam/10" />
        <div className="px-6 py-8 sm:px-10">
          <p className="text-sm text-white/70">Selamat datang kembali, {nama}</p>
          <h2 className="mt-2 text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] text-balance sm:text-[36px]">Kelola Toko Gutama</h2>
          <p className="mt-2.5 max-w-[40ch] text-[15px] leading-relaxed text-white/75">Atur produk, kategori, banner, dan data toko dari satu tempat.</p>
          <div className="mt-5 flex flex-wrap gap-2">
            <Link href="/admin/produk?ubah=baru" className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-sm font-semibold text-ink transition-colors hover:bg-white/85 max-md:h-11"><Plus aria-hidden="true" className="size-4" />Tambah produk</Link>
            <Link href="/" prefetch={false} className="inline-flex h-10 items-center gap-2 rounded-lg bg-white/10 px-4 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur-sm transition-colors hover:bg-white/20 max-md:h-11">Lihat toko<ArrowUpRight aria-hidden="true" className="size-4" /></Link>
          </div>
        </div>
      </section>

      <ul className="grid grid-cols-2 gap-3 @2xl/content:grid-cols-3 @min-[66rem]/content:grid-cols-6">
        <Angka href="/admin/produk" Ikon={Box} judul="Total Produk" nilai={produk.length} ket={`${tampil} tampil di toko`} />
        <Angka href="/admin/kategori" Ikon={Tag} judul="Total Kategori" nilai={kategori.length} ket={`${terisi} berisi produk`} />
        <Angka href="/admin/jenis" Ikon={Layers} judul="Total Jenis" nilai={jenis.length} ket="menu di atas toko" />
        <Angka href="/admin/banner" Ikon={IkonGambar} judul="Total Banner" nilai={banner.length} ket="tampil di beranda" />
        <Angka href="/admin/pengguna" Ikon={Users} judul="Total Pengguna" nilai={pengguna} ket="bisa masuk admin" />
        <Angka href={ALAMAT_MENIPIS} Ikon={TriangleAlert} judul="Stok Menipis" nilai={menipis} ket={`sisa ${STOK_MENIPIS} atau kurang`} waspada={menipis > 0} />
      </ul>

      <div className="grid gap-4 @2xl/content:grid-cols-2 @6xl/content:grid-cols-[minmax(0,5.4fr)_minmax(0,4fr)_minmax(0,3.4fr)]">
        <div className="grid min-w-0 @2xl/content:col-span-2 @6xl/content:col-span-1"><ProdukPerKategori data={kategori} jenis={perJenis} /></div>
        <DistribusiJenis jenis={perJenis} />
        <KartuIsi Ikon={Store} judul="Informasi Toko" garis aksi={<Button asChild size="sm" className={TOMBOL_LEMBUT}><Link href="/admin/toko"><Pencil />Ubah<span className="sr-only"> data toko</span></Link></Button>}>
          <div className="my-auto space-y-4 pt-4">
            <div className="flex items-center gap-4">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ink text-white"><Store aria-hidden="true" className="size-6" strokeWidth={1.7} /></span>
              <p className="text-[17px] leading-snug font-semibold wrap-anywhere">{toko?.nama ?? 'Data toko belum diisi'}</p>
            </div>
            {toko && (
              <>
                <p className="flex gap-3 text-sm leading-relaxed"><MapPin aria-hidden="true" className="size-5 shrink-0" />{toko.alamat}</p>
                <p className="flex gap-3 text-sm"><Phone aria-hidden="true" className="size-5 shrink-0" />{toko.noTelfon}</p>
              </>
            )}
          </div>
        </KartuIsi>
      </div>

      <div className="grid gap-4 @5xl/content:grid-cols-2">
        <StokTersedikit produk={produk} menipis={menipis} />
        <BannerBeranda banner={banner} />
      </div>
    </div>
  );
}

type PropsAngka = { href: string; Ikon: LucideIcon; judul: string; nilai: number; ket: string; waspada?: boolean };

function Angka({ href, Ikon, judul, nilai, ket, waspada = false }: PropsAngka) {
  return (
    <li>
      <Link href={href} className={`kartu flex h-full flex-col p-4 transition-[border-color,box-shadow] hover:border-[#d4d4d8] hover:shadow-[0_4px_16px_-6px_rgb(0_0_0/.12)] ${waspada ? 'border-[#fcd9a8] bg-waspada-lembut' : ''}`}>
        <span className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-body">{judul}</span>
          <span className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${waspada ? 'bg-white text-warn' : 'bg-abu text-ink'}`}><Ikon aria-hidden="true" className="size-4" /></span>
        </span>
        <span className="mt-3 block text-[30px] leading-none font-semibold tracking-[-0.02em] tabular-nums">{nilai}</span>
        <span className={`mt-1.5 block text-[13px] ${waspada ? 'text-warn' : 'text-redup'}`}>{ket}</span>
      </Link>
    </li>
  );
}

/** Empat produk dengan stok paling sedikit. Judulnya mengikuti apakah ada yang sudah menipis. */
function StokTersedikit({ produk, menipis }: { produk: ProdukAdmin[]; menipis: number }) {
  const daftar = [...produk].sort((a, b) => a.stok - b.stok).slice(0, 4);
  return (
    <KartuIsi
      Ikon={menipis ? TriangleAlert : Box}
      judul={menipis ? 'Stok Menipis' : 'Stok Paling Sedikit'}
      aksi={<Button asChild size="sm" className={TOMBOL_LEMBUT}><Link href={menipis ? ALAMAT_MENIPIS : '/admin/produk'}>Lihat semua<span className="sr-only"> produk</span><ArrowRight /></Link></Button>}
    >
      {daftar.length === 0 ? <p className="m-auto py-12 text-redup">Belum ada produk.</p> : (
        <div className="mt-4">
          <Table>
            <TableHeader className="[&_th:first-child]:rounded-s-lg [&_th:last-child]:rounded-e-lg [&_tr]:border-0">
              <TableRow className="hover:bg-transparent"><TableHead>Produk</TableHead><TableHead className="@max-2xl/content:hidden">Kategori</TableHead><TableHead>Stok</TableHead><TableHead className="@max-lg/content:hidden">Harga</TableHead><TableHead><span className="sr-only">Aksi</span></TableHead></TableRow>
            </TableHeader>
            <TableBody>
              {daftar.map((p) => (
                <TableRow key={p.id}>
                  <TableCell className="w-1/2 whitespace-normal">
                    <div className="flex items-center gap-3">
                      <span className="relative isolate size-12 shrink-0 overflow-hidden rounded-lg bg-foto text-[0px] max-sm:size-10 max-[359px]:hidden"><FotoProduk src={p.gambar} alt="" sizes="48px" className="mix-blend-multiply" /></span>
                      <span className="text-sm leading-snug font-medium">{p.nama}</span>
                    </div>
                  </TableCell>
                  <TableCell className="@max-2xl/content:hidden"><span className={LENCANA.netral}>{p.kategori.namaPendek}</span></TableCell>
                  <TableCell><span className={`${p.stok <= STOK_MENIPIS ? LENCANA.bahaya : LENCANA.baik} min-w-11 justify-center tabular-nums`}>{p.stok}</span></TableCell>
                  <TableCell className="@max-lg/content:hidden">{rupiah(p.harga)}</TableCell>
                  <TableCell className="text-end"><Button asChild variant="ghost" size="sm" className="text-biru hover:text-biru"><Link href={`/admin/produk?ubah=${p.id}`}><Pencil />Ubah<span className="sr-only"> {p.nama}</span></Link></Button></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </KartuIsi>
  );
}

const PANAH = 'absolute top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-white shadow-md hover:bg-abu';

function BannerBeranda({ banner }: { banner: Banner[] }) {
  const [ke, setKe] = useState(0);
  const kini = Math.max(0, Math.min(ke, banner.length - 1));
  const b = banner.at(kini);
  const geser = (n: number) => setKe((kini + n + banner.length) % banner.length);

  return (
    <KartuIsi Ikon={IkonGambar} judul="Banner Beranda" garis aksi={<Button asChild size="sm" className={TOMBOL_LEMBUT}><Link href="/admin/banner">Lihat semua<span className="sr-only"> banner</span><ArrowRight /></Link></Button>}>
      {!b ? <p className="m-auto py-12 text-redup">Belum ada banner. <Link href="/admin/banner?ubah=baru" className="text-biru underline underline-offset-4">Tambahkan yang pertama</Link></p> : (
        <div role="group" aria-roledescription="korsel" aria-label="Banner di beranda" className="flex flex-1 flex-col pt-4">
          <div className="relative flex flex-1">
            <div aria-live="polite" className="relative isolate flex min-h-56 flex-1 items-center overflow-hidden rounded-xl bg-malam text-white">
              <FotoProduk key={b.id} src={b.url} alt="" sizes="(min-width: 1280px) 640px, 100vw" fokus={b.fokus} className="-z-10" />
              {/* Gelap di kiri supaya tulisan putih terbaca di foto mana pun */}
              <div className="absolute inset-0 -z-10 bg-linear-to-r from-malam/90 via-malam/60 via-45% to-transparent" />
              <div className="max-w-[75%] py-6 ps-11 sm:ps-12">
                <p className="text-[13px] font-medium text-white/75">{kini === 0 ? 'Foto pembuka' : `Banner ke-${kini + 1}`}</p>
                <h3 className="mt-1 text-[24px] leading-tight font-semibold tracking-tight text-balance wrap-anywhere sm:text-[28px]">{b.judul}</h3>
                <p className="mt-1.5 line-clamp-2 max-w-[34ch] text-[15px]">{b.isi}</p>
                <Link href={`/admin/banner?ubah=${b.id}`} className="mt-3.5 inline-flex h-10 items-center rounded-lg bg-white px-4 text-sm font-semibold text-ink hover:bg-white/85 max-md:h-11">Ubah banner</Link>
              </div>
            </div>
            {banner.length > 1 && (
              <>
                <button type="button" aria-label="Banner sebelumnya" onClick={() => geser(-1)} className={`${PANAH} -start-3`}><ChevronLeft aria-hidden="true" className="size-5" /></button>
                <button type="button" aria-label="Banner berikutnya" onClick={() => geser(1)} className={`${PANAH} -end-3`}><ChevronRight aria-hidden="true" className="size-5" /></button>
              </>
            )}
          </div>
          {banner.length > 1 && (
            <div aria-hidden="true" className="flex justify-center gap-2.5 pt-3.5">{banner.map((x, i) => <span key={x.id} className={`h-2 w-2 rounded-full transition-all ${i === kini ? 'w-5 bg-ink' : 'bg-[#d4d4d8]'}`} />)}</div>
          )}
        </div>
      )}
    </KartuIsi>
  );
}
