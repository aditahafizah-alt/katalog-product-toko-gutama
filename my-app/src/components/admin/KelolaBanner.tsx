'use client';
import { ArrowUpRight, Pencil, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { hapusBanner } from '@/app/admin/banner/aksi';
import FotoProduk from '@/src/components/FotoProduk';
import { Button } from '@/src/components/ui/button';
import type { PilihanForm } from '@/src/lib/kelola';
import { useFormulir } from './alamat';
import DialogHapus, { useHapus } from './DialogHapus';
import FormBanner from './FormBanner';
import KepalaHalaman from './KepalaHalaman';
import { LaciForm } from './LaciForm';

export type BannerAdmin = {
  id: number; judul: string; isi: string; idKategori: number | null; url: string; fokus: string; tujuan: string;
  /** Yang terlihat pembeli di bawah banner ini */
  produk: { id: number; nama: string; gambar: string }[];
  /** Yang dipasang di sini tetapi habis atau belum ada harganya */
  tersembunyi: number;
};
type Props = { banner: BannerAdmin[]; jenis: PilihanForm['jenis'] };

/** Foto pembuka tidak menampilkan produk, jadi banner yang naik menggantikannya kehilangan produknya di beranda */
function akibatHapus(semua: BannerAdmin[], i: number): string {
  const pengganti = i === 0 ? semua[1] : undefined;
  if (pengganti) return `Foto pembuka diganti banner “${pengganti.judul}”${pengganti.produk.length ? `, dan ${pengganti.produk.length} produk di bawahnya tidak lagi tampil di beranda` : ''}. Kalau hanya ingin mengganti foto atau teksnya, ubah saja banner ini.`;
  return `Banner hilang dari beranda dan tidak bisa dikembalikan.${semua[i].produk.length ? ` ${semua[i].produk.length} produk di bawahnya tetap ada di katalog.` : ''}`;
}

/** Beranda toko dari atas ke bawah, persis urutan yang dilihat pembeli */
export default function KelolaBanner({ banner, jenis }: Props) {
  const { buka, isi, bukaFormulir, tutup } = useFormulir(banner);
  const [hapus, setHapus] = useHapus();
  const [pembuka, ...lainnya] = banner;

  const tombol = (b: BannerAdmin, i: number) => (
    <div className="flex gap-2">
      <Button variant="outline" onClick={() => bukaFormulir(b.id)}><Pencil />Ubah<span className="sr-only"> {b.judul}</span></Button>
      <Button variant="ghost" onClick={() => setHapus({ nama: `banner “${b.judul}”`, akibat: akibatHapus(banner, i), aksi: () => hapusBanner(b.id) })} className="text-ink"><Trash2 />Hapus<span className="sr-only"> {b.judul}</span></Button>
    </div>
  );

  return (
    <>
      <KepalaHalaman ket="Urutannya sama dengan yang dilihat pembeli. Banner baru masuk paling bawah.">
        <Button asChild variant="outline" className="h-11"><Link href="/" prefetch={false}>Lihat beranda<ArrowUpRight /></Link></Button>
        <Button onClick={() => bukaFormulir('baru')} className="h-11 px-6"><Plus />Tambah banner</Button>
      </KepalaHalaman>

      {pembuka ? (
        <section aria-label={`Foto pembuka: ${pembuka.judul}`} className="kartu p-4 sm:p-5">
          <FotoBanner b={pembuka} besar />
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 pt-4">
            <p className="text-body"><strong className="font-semibold text-ink">Foto pembuka.</strong> Memenuhi layar saat toko dibuka, tombolnya menuju {pembuka.tujuan}.</p>
            {tombol(pembuka, 0)}
          </div>
        </section>
      ) : (
        <div className="kartu px-6 py-16">
          <p className="max-w-[46ch] text-[18px]">Belum ada banner, jadi beranda dibuka tanpa foto. Banner pertama yang ditambahkan menjadi foto pembuka.</p>
        </div>
      )}

      {lainnya.length > 0 && (
        <ol className="mt-4 grid gap-4 @4xl/content:grid-cols-2">
          {lainnya.map((b, i) => (
            <li key={b.id} className="kartu flex flex-col gap-4 p-4 sm:p-5">
              <FotoBanner b={b} />
              <div className="flex flex-1 flex-col">
                <p className="text-body">Diklik membuka {b.tujuan}.</p>
                {b.produk.length > 0 ? (
                  <ul aria-label={`Produk di bawah ${b.judul}`} className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-5">
                    {b.produk.map((p) => (
                      <li key={p.id}><Link href={`/admin/produk?ubah=${p.id}`} title={p.nama} aria-label={`Ubah ${p.nama}`} className="relative isolate block aspect-square overflow-hidden rounded-lg bg-foto hover:opacity-80"><FotoProduk src={p.gambar} alt="" sizes="170px" className="mix-blend-multiply" /></Link></li>
                    ))}
                  </ul>
                ) : <p className="mt-3 rounded-lg bg-abu p-4 text-sm text-body">Belum ada produk di bawahnya. Buka sebuah produk, lalu pilih banner ini di isian “Tampil di beranda”.</p>}
                {b.tersembunyi > 0 && <p className="mt-2 text-sm text-warn">{b.tersembunyi} produk lain di sini tidak tampil karena habis atau belum ada harganya.</p>}
                <div className="mt-auto pt-4">{tombol(b, i + 1)}</div>
              </div>
            </li>
          ))}
        </ol>
      )}

      <LaciForm buka={buka} tutup={tutup} judul={isi ? 'Ubah banner' : 'Tambah banner'} ket={isi ? 'Perubahannya langsung terlihat di beranda setelah disimpan.' : 'Banner baru tampil paling bawah di beranda.'} className="sm:max-w-xl">
        <FormBanner key={isi?.id ?? 'baru'} banner={isi} jenis={jenis} tutup={tutup} />
      </LaciForm>
      <DialogHapus data={hapus} tutup={() => setHapus(null)} />
    </>
  );
}

function FotoBanner({ b, besar = false }: { b: BannerAdmin; besar?: boolean }) {
  return (
    <div className={`relative isolate flex items-end overflow-hidden rounded-xl bg-ink text-white ${besar ? 'aspect-[4/3] sm:aspect-[5/2]' : 'aspect-[16/9]'}`}>
      <FotoProduk src={b.url} alt="" sizes={besar ? '(min-width: 1440px) 1360px, 100vw' : '(min-width: 1024px) 680px, 100vw'} utama={besar} fokus={b.fokus} className="-z-10" />
      {/* Gelap di bawah supaya tulisan putih terbaca di foto mana pun, sama dengan di toko */}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-black/80 via-black/35 via-45% to-transparent" />
      <div className={besar ? 'p-5 sm:p-10' : 'p-5 sm:p-6'}>
        <h2 className={`leading-tight font-bold text-balance wrap-anywhere ${besar ? 'text-[26px] sm:text-[38px]' : 'text-[22px] sm:text-[26px]'}`}>{b.judul}</h2>
        <p className="mt-1.5 max-w-[46ch] text-[15px]">{b.isi}</p>
      </div>
    </div>
  );
}
