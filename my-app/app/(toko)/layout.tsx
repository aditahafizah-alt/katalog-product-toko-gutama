import Footer from '@/src/components/Footer';
import Header from '@/src/components/Header';
import { linkWa } from '@/src/lib/format';
import { WRAP } from '@/src/lib/gaya';
import { ambilJenis, ambilProduk, ambilToko } from '@/src/lib/katalog';

export default async function TokoLayout({ children }: { children: React.ReactNode }) {
  const [jenis, produk, toko] = await Promise.all([ambilJenis(), ambilProduk(), ambilToko()]);

  const info = toko && (
    <div className="bg-ink text-[13px] text-white">
      <p className={`${WRAP} flex min-h-11 flex-wrap items-center gap-x-2`}>
        Melayani eceran dan grosir.
        <a href={linkWa(toko.noTelfon, 'Halo admin Gutama, saya mau tanya harga grosir untuk:')} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline">Tanya harga grosir</a>
      </p>
    </div>
  );

  return (
    <>
      <a href="#isi" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-white focus:px-4 focus:py-3 focus:font-medium">
        Langsung ke isi
      </a>
      <Header jenis={jenis} produk={produk} wa={toko && linkWa(toko.noTelfon)} info={info} />
      <main id="isi" className="flex-1">{children}</main>
      <Footer toko={toko} jenis={jenis} />
    </>
  );
}
