import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import Akordeon from '@/src/components/Akordeon';
import FormPesan from '@/src/components/FormPesan';
import FotoProduk from '@/src/components/FotoProduk';
import KartuProduk from '@/src/components/KartuProduk';
import { linkPeta, rupiah } from '@/src/lib/format';
import { GRID_PRODUK, JUDUL_BAGIAN, TAUTAN, WRAP } from '@/src/lib/gaya';
import { ambilProduk, ambilToko } from '@/src/lib/katalog';

// Sengaja tanpa generateStaticParams. Di Next.js 16.4.6, halaman produk yang dibuat statis menjadi kosong (React error 412)
// saat dibuka lewat tautan tepat setelah admin menyimpan. Datanya tetap dari cache (src/lib/katalog.ts).

export async function generateMetadata({ params }: PageProps<'/produk/[id]'>): Promise<Metadata> {
  const { id } = await params;
  const p = (await ambilProduk()).find((x) => x.id === Number(id));
  return p ? { title: p.nama, description: p.deskripsi.slice(0, 155) } : { title: 'Produk tidak ditemukan' };
}

// params wajib dibaca di dalam Suspense. Tanpa itu, halaman ini error 500 setelah data katalog diubah admin.
export default function HalamanProduk({ params }: PageProps<'/produk/[id]'>) {
  return (
    <Suspense fallback={<Memuat />}>
      <IsiProduk params={params} />
    </Suspense>
  );
}

/** Terlihat sebentar selama isinya dimuat */
function Memuat() {
  return (
    <div className={`${WRAP} grid gap-x-14 gap-y-6 sm:pt-6 lg:grid-cols-[minmax(0,1fr)_380px]`}>
      <div className="aspect-square rounded-3xl bg-foto max-sm:-mx-4 max-sm:rounded-none" />
      <p role="status" className="text-redup">Memuat produk…</p>
    </div>
  );
}

async function IsiProduk({ params }: Pick<PageProps<'/produk/[id]'>, 'params'>) {
  const { id } = await params;
  const [produk, toko] = await Promise.all([ambilProduk(), ambilToko()]);
  const p = produk.find((x) => x.id === Number(id));
  if (!p) notFound();

  // Produk sekategori dulu, lalu yang sejenis, lalu sisanya
  const lain = produk.filter((x) => x.id !== p.id);
  const kedekatan = (x: typeof p) => (x.idKategori === p.idKategori ? 0 : x.kategori.idJenis === p.kategori.idJenis ? 1 : 2);
  const terkait = lain.sort((a, b) => kedekatan(a) - kedekatan(b)).slice(0, 4);

  return (
    <div className={WRAP}>
      {/* Ponsel: foto, pesan, deskripsi. Layar lebar: kolom pesan di kanan ikut turun saat digulir. */}
      <div className="grid gap-x-14 gap-y-6 pt-0 sm:pt-6 lg:grid-cols-[minmax(0,1fr)_380px] lg:grid-rows-[auto_1fr]">
        <figure className="max-sm:-mx-4">
          <div className="relative isolate aspect-square overflow-hidden bg-foto sm:rounded-3xl">
            <FotoProduk
              src={p.gambar}
              alt={p.nama}
              sizes="(min-width: 1224px) 742px, (min-width: 1024px) 62vw, 100vw"
              utama
              className="mix-blend-multiply"
            />
          </div>
        </figure>

        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="lg:sticky lg:top-24">
            <Link href={`/katalog?kategori=${p.idKategori}`} className="inline-flex rounded-full bg-abu px-3 py-1 text-[13px] font-medium text-body hover:bg-[#e9e9eb] hover:text-ink">{p.kategori.nama}</Link>
            <h1 className="mt-3 text-[28px] leading-[1.1] font-semibold tracking-[-0.02em] sm:text-[34px]">{p.nama}</h1>
            <p className="harga mt-4 text-[30px] leading-none">{rupiah(p.harga)}</p>
            <p className={`mt-3 mb-7 inline-flex items-center gap-2 text-[14px] ${p.stok <= 5 ? 'font-medium text-merah' : 'text-body'}`}><span aria-hidden="true" className={`size-2 rounded-full ${p.stok <= 5 ? 'bg-merah' : 'bg-emerald-500'}`} />{p.stok <= 5 ? `Sisa ${p.stok}, stok terbatas` : 'Stok tersedia'}</p>

            <FormPesan id={p.id} nama={p.nama} harga={p.harga} stok={p.stok} noTelfon={toko?.noTelfon ?? null} />

            {toko && (
              <section aria-labelledby="judul-toko" className="mt-4 rounded-2xl border border-line p-5">
                <h2 id="judul-toko" className="text-[17px] font-semibold tracking-tight">Beli langsung di toko</h2>
                <address className="mt-2 leading-relaxed text-body not-italic">{toko.alamat}</address>
                <a href={linkPeta(toko.alamat)} className={TAUTAN}>Buka di Google Maps</a>
              </section>
            )}
          </div>
        </div>

        <section aria-labelledby="judul-deskripsi" className="lg:col-start-1 lg:pt-6">
          <h2 id="judul-deskripsi" className={JUDUL_BAGIAN}>Deskripsi</h2>
          <p className="mt-2 border-b border-line pb-4 text-body">Kode produk: {p.id}</p>
          <Akordeon judul="Detail" terbuka><p>{p.deskripsi}</p></Akordeon>
          <Akordeon judul="Perawatan"><p className="whitespace-pre-line">{p.kategori.jenis.perawatan}</p></Akordeon>
          <Akordeon judul="Pemesanan dan pengiriman">
            <p>Atur jumlahnya lalu tekan “Pesan via WhatsApp”. Admin membalas dengan total harga dan ongkos kirim ke alamat Anda. Bayar setelah itu.</p>
          </Akordeon>
        </section>
      </div>

      {terkait.length > 0 && (
        <section aria-labelledby="judul-terkait" className="pt-16 sm:pt-20">
          <h2 id="judul-terkait" className={`${JUDUL_BAGIAN} mb-5`}>Produk lainnya</h2>
          <div className={GRID_PRODUK}>
            {terkait.map((x) => <KartuProduk key={x.id} p={x} />)}
          </div>
        </section>
      )}

      <nav aria-label="Breadcrumb" className="-mb-12 flex flex-wrap items-center gap-x-2 pt-12 text-[13px] text-redup">
        <Link href="/katalog" className={TAUTAN}>Semua produk</Link>
        <span aria-hidden="true">/</span>
        <Link href={`/katalog?kategori=${p.idKategori}`} className={TAUTAN}>{p.kategori.nama}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{p.nama}</span>
      </nav>
    </div>
  );
}
