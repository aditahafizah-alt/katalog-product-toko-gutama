'use client';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';
import KartuProduk from './KartuProduk';
import { Ikon } from './Ikon';
import { Pilihan, Tab, Urutan } from './KontrolFilter';
import Laci from './Laci';
import { cocokKata } from '@/src/lib/format';
import { BTN_GARIS, BTN_UTAMA, GRID_PRODUK, TAUTAN, WRAP } from '@/src/lib/gaya';
import type { Jenis, Produk } from '@/src/lib/katalog';

type Props = { jenis: Jenis[]; produk: Produk[]; wa: string | null };

// Nilai kosong = pilihan bawaan, tidak ditulis di URL
const RENTANG = [
  { nilai: '', label: 'Semua harga', cocok: () => true },
  { nilai: 'murah', label: 'Di bawah Rp10.000', cocok: (h: number) => h < 10000 },
  { nilai: 'sedang', label: 'Rp10.000 sampai Rp15.000', cocok: (h: number) => h >= 10000 && h <= 15000 },
  { nilai: 'mahal', label: 'Di atas Rp15.000', cocok: (h: number) => h > 15000 },
];
const URUTAN = [
  { nilai: '', label: 'Urutan katalog', banding: () => 0 },
  { nilai: 'murah', label: 'Harga terendah', banding: (a: Produk, b: Produk) => a.harga - b.harga },
  { nilai: 'mahal', label: 'Harga tertinggi', banding: (a: Produk, b: Produk) => b.harga - a.harga },
  { nilai: 'nama', label: 'Nama A sampai Z', banding: (a: Produk, b: Produk) => a.nama.localeCompare(b.nama) },
];

// Semua filter disimpan di URL, contoh: /katalog?jenis=2&harga=murah atau /katalog?kategori=3
export default function KatalogKlien(props: Props) {
  // Sebelum URL terbaca, tampil katalog lengkap dengan tata letak yang sama supaya halaman tidak melompat
  return (
    <Suspense fallback={<Tampilan {...props} params={new URLSearchParams()} />}>
      <TampilanDariUrl {...props} />
    </Suspense>
  );
}

function TampilanDariUrl(props: Props) {
  return <Tampilan {...props} params={useSearchParams()} />;
}

function Tampilan({ jenis, produk, wa, params }: Props & { params: URLSearchParams }) {
  const [filterTerbuka, setFilterTerbuka] = useState(false);

  const kata = (params.get('q') ?? '').trim();
  const harga = RENTANG.find((r) => r.nilai === params.get('harga')) ?? RENTANG[0];
  const urut = URUTAN.find((u) => u.nilai === params.get('urut')) ?? URUTAN[0];
  const kategoriAktif = jenis.flatMap((j) => j.kategori).find((k) => String(k.id) === params.get('kategori'));
  const jenisAktif = jenis.find((j) => (kategoriAktif ? j.id === kategoriAktif.idJenis : String(j.id) === params.get('jenis')));

  const subkategori = jenisAktif?.kategori ?? [];
  const hasil = produk
    .filter((p) =>
      (!jenisAktif || p.kategori.idJenis === jenisAktif.id) &&
      (!kategoriAktif || p.idKategori === kategoriAktif.id) &&
      harga.cocok(p.harga) &&
      cocokKata(p, kata))
    .sort(urut.banding);

  const judul = kata ? `Hasil untuk “${kata}”` : (kategoriAktif?.nama ?? jenisAktif?.nama ?? 'Semua produk');
  const jumlahFilter = Number(Boolean(jenisAktif)) + Number(Boolean(harga.nilai));

  /** Mengubah filter = mengubah URL. Nilai kosong menghapus filternya. */
  function ubah(filter: Partial<Record<'jenis' | 'kategori' | 'q' | 'harga' | 'urut', string>>) {
    const baru = new URLSearchParams(params);
    for (const [nama, nilai] of Object.entries(filter)) {
      if (nilai) baru.set(nama, nilai);
      else baru.delete(nama);
    }
    window.history.replaceState(null, '', baru.size ? `/katalog?${baru}` : '/katalog');
  }
  const pilihJenis = (id: number | '') => ubah({ jenis: String(id), kategori: '' });
  const pilihKategori = (id: number) => ubah({ jenis: '', kategori: String(id) });
  const hapusFilter = () => ubah({ jenis: '', kategori: '', q: '', harga: '' });

  // Di laci, jenis dan kategori menjadi satu daftar. Nilainya "jenis:id" atau "kategori:id".
  const opsiKategori = [
    { nilai: '', label: 'Semua produk' },
    ...jenis.flatMap((j) => [
      { nilai: `jenis:${j.id}`, label: j.nama },
      ...(j.kategori.length > 1 ? j.kategori.map((k) => ({ nilai: `kategori:${k.id}`, label: k.namaPendek, anak: true })) : []),
    ]),
  ];
  const nilaiKategori = kategoriAktif && subkategori.length > 1 ? `kategori:${kategoriAktif.id}` : jenisAktif ? `jenis:${jenisAktif.id}` : '';
  function pilihDariLaci(nilai: string) {
    const [tabel, isi = ''] = nilai.split(':');
    ubah({ jenis: tabel === 'jenis' ? isi : '', kategori: tabel === 'kategori' ? isi : '' });
  }

  return (
    <>
      <div className={WRAP}>
        <div role="group" aria-label="Kategori" className="-mx-4 flex gap-2 overflow-x-auto px-4 pt-5 [scrollbar-width:none] sm:mx-0 sm:px-0 sm:pt-7 [&::-webkit-scrollbar]:hidden">
          {subkategori.length > 1 ? (
            <>
              <Tab aktif={!kategoriAktif} onClick={() => pilihJenis(jenisAktif?.id ?? '')}>Semua {jenisAktif?.nama.toLowerCase()}</Tab>
              {subkategori.map((k) => <Tab key={k.id} aktif={kategoriAktif === k} onClick={() => pilihKategori(k.id)}>{k.namaPendek}</Tab>)}
            </>
          ) : (
            <>
              <Tab aktif={!jenisAktif} onClick={() => pilihJenis('')}>Semua</Tab>
              {jenis.map((j) => <Tab key={j.id} aktif={jenisAktif === j} onClick={() => pilihJenis(j.id)}>{j.nama}</Tab>)}
            </>
          )}
        </div>
        <h1 className="pt-6 pb-4 text-[30px] leading-[1.05] font-semibold tracking-[-0.03em] wrap-anywhere sm:pt-8 sm:pb-6 sm:text-[44px]">{judul}</h1>
      </div>

      {/* Tetap terlihat di bawah navbar saat digulir */}
      <div className="sticky top-16 z-30 bg-white">
        <div className={`${WRAP} flex min-h-13 flex-wrap items-center justify-between gap-x-2`}>
          <div className="flex flex-wrap items-center gap-x-4">
            <p aria-live="polite" className="max-sm:text-[14px]">Hasil: {hasil.length} produk</p>
            {kata && <button type="button" onClick={() => ubah({ q: '' })} className={TAUTAN}>Hapus pencarian</button>}
          </div>
          <div className="flex items-center gap-3 sm:gap-6">
            <Urutan nilai={urut.nilai} opsi={URUTAN} onUbah={(v) => ubah({ urut: v })} />
            <button type="button" onClick={() => setFilterTerbuka(true)} aria-haspopup="dialog" className="inline-flex h-11 items-center gap-2 text-[14px] font-semibold underline-offset-4 hover:underline">
              <Ikon nama="filter" />
              Filter
              {jumlahFilter > 0 && <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[12px] text-white"><span className="sr-only">aktif: </span>{jumlahFilter}</span>}
            </button>
          </div>
        </div>
      </div>

      <div className={WRAP}>
        {hasil.length > 0 ? (
          <section aria-label="Daftar produk" className={GRID_PRODUK}>
            {hasil.map((p) => <KartuProduk key={p.id} p={p} />)}
          </section>
        ) : (
          <section aria-label="Daftar produk" className="flex flex-col items-start gap-3 border-t border-line py-12">
            <h2 className="text-[20px]">Belum ada produk yang cocok</h2>
            <p className="max-w-[56ch] leading-relaxed text-body">Coba pilih harga lain atau ganti kata pencarian.</p>
            <button type="button" onClick={hapusFilter} className={`${BTN_GARIS} mt-2 h-12 px-8`}><Ikon nama="semua" />Tampilkan semua produk</button>
          </section>
        )}

        {wa && (
          <div className="mt-16 flex flex-col items-center gap-4 text-center">
            <p className="text-[18px]">Belum ketemu yang dicari?</p>
            <a href={wa} className={`${BTN_GARIS} h-13 w-full max-w-[420px]`}><Ikon nama="wa" />Tanya admin</a>
          </div>
        )}

        <nav aria-label="Breadcrumb" className="-mb-12 flex flex-wrap items-center gap-x-2 pt-12 text-[13px] text-redup">
          <Link href="/" className={TAUTAN}>Beranda</Link>
          <span aria-hidden="true">/</span>
          {jenisAktif && <><button type="button" onClick={hapusFilter} className={TAUTAN}>Semua produk</button><span aria-hidden="true">/</span></>}
          <span aria-current="page">{judul}</span>
        </nav>
      </div>

      <Laci
        terbuka={filterTerbuka}
        onTutup={() => setFilterTerbuka(false)}
        judul="Filter"
        kaki={
          <>
            <button type="button" onClick={hapusFilter} disabled={jumlahFilter === 0} className={`${BTN_GARIS} h-12 flex-1 disabled:pointer-events-none disabled:opacity-40`}><Ikon nama="tutup" />Hapus filter</button>
            <button type="button" onClick={() => setFilterTerbuka(false)} className={`${BTN_UTAMA} h-12 flex-1`}>Lihat {hasil.length} produk</button>
          </>
        }
      >
        <Pilihan nama="kategori" judul="Kategori" nilai={nilaiKategori} opsi={opsiKategori} onUbah={pilihDariLaci} />
        <Pilihan nama="harga" judul="Harga" nilai={harga.nilai} opsi={RENTANG} onUbah={(v) => ubah({ harga: v })} />
      </Laci>
    </>
  );
}
