import Link from 'next/link';
import Banner from '@/src/components/Banner';
import FotoProduk from '@/src/components/FotoProduk';
import KartuProduk from '@/src/components/KartuProduk';
import { GRID_PRODUK, JUDUL_BAGIAN, WRAP } from '@/src/lib/gaya';
import { ambilBanner, ambilJenis, ambilProduk } from '@/src/lib/katalog';

const LANGKAH = [
  { judul: 'Pilih produk', isi: 'Buka halaman produk dan atur jumlahnya.' },
  { judul: 'Kirim pesan', isi: 'Tekan “Pesan via WhatsApp”. Nama produk dan jumlahnya sudah terisi.' },
  { judul: 'Bayar setelah dikonfirmasi', isi: 'Admin membalas dengan total harga dan ongkos kirim ke alamat Anda.' },
];

// Banner diatur dari tabel banner. Produk di bawahnya adalah produk yang id_banner-nya sama.
export default async function Beranda() {
  const [[pembuka, ...banner], jenis, produk] = await Promise.all([ambilBanner(), ambilJenis(), ambilProduk()]);

  return (
    <>
      {pembuka ? <Banner b={pembuka} pembuka /> : <h1 className="sr-only">Toko Kaus Kaki Gutama</h1>}

      <section aria-labelledby="judul-kategori" className={`${WRAP} py-10 sm:py-14`}>
        <h2 id="judul-kategori" className={`${JUDUL_BAGIAN} mb-5 sm:mb-7`}>Cari berdasarkan kategori</h2>
        <ul className="grid grid-cols-4 gap-x-2.5 gap-y-5 sm:gap-x-4 lg:grid-cols-8">
          {jenis.flatMap((j) => j.kategori).map((k) => (
            <li key={k.id}>
              <Link href={`/katalog?kategori=${k.id}`} className="group flex flex-col gap-2.5">
                <span className="relative isolate block aspect-square w-full overflow-hidden rounded-2xl bg-foto">
                  <FotoProduk src={produk.find((p) => p.idKategori === k.id)?.gambar} alt="" sizes="(min-width: 1024px) 140px, 25vw" className="mix-blend-multiply transition-transform duration-500 ease-out group-hover:scale-[1.06]" />
                </span>
                <span className="text-[13px] leading-snug font-medium text-balance underline-offset-4 group-hover:underline sm:text-[14px]">{k.nama}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {banner.map((b) => (
        <section key={b.id} aria-label={b.judul}>
          <Banner b={b} />
          {b.produk.length > 0 && (
            <div className={`${WRAP} pt-6 pb-14 sm:pt-8 sm:pb-20`}>
              <div className={GRID_PRODUK}>
                {b.produk.map((p) => <KartuProduk key={p.id} p={p} />)}
              </div>
            </div>
          )}
        </section>
      ))}

      <section id="cara-pesan" aria-labelledby="judul-cara" className={`${WRAP} pt-14 sm:pt-20`}>
        <h2 id="judul-cara" className={JUDUL_BAGIAN}>Cara pesan</h2>
        <ol className="mt-6 grid gap-3 md:grid-cols-3 md:gap-4">
          {LANGKAH.map((l, i) => (
            <li key={l.judul} className="rounded-2xl bg-abu p-6">
              <span aria-hidden="true" className="flex size-9 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">{i + 1}</span>
              <h3 className="mt-5 text-[17px] font-semibold tracking-tight">{l.judul}</h3>
              <p className="mt-1.5 max-w-[40ch] leading-relaxed text-body">{l.isi}</p>
            </li>
          ))}
        </ol>
      </section>
    </>
  );
}
