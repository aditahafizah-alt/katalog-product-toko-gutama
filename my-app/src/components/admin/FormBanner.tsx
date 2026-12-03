'use client';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';
import { simpanBanner } from '@/app/admin/banner/aksi';
import { Input } from '@/src/components/ui/input';
import { Textarea } from '@/src/components/ui/textarea';
import { bacaFokus, periksaBanner } from '@/src/lib/formBanner';
import type { PilihanForm } from '@/src/lib/kelola';
import { Kolom, Pilih, PilihFoto, Pratinjau, useIsian } from './Isian';
import type { BannerAdmin } from './KelolaBanner';
import { IsiLaci } from './LaciForm';

type Props = { banner: BannerAdmin | null; jenis: PilihanForm['jenis']; tutup: () => void };

const GESER = 'h-9 min-w-0 flex-1 cursor-pointer accent-primary disabled:cursor-not-allowed max-md:h-11';

export default function FormBanner({ banner, jenis, tutup }: Props) {
  const [[x, y], setFokus] = useState(() => bacaFokus(banner?.fokus));
  const [judul, setJudul] = useState(banner?.judul ?? '');
  const { form, galat, pesan, pratinjau, menyimpan, kirim, bersihkan, tanda, atribut, pilihFoto } = useIsian({
    periksa: (data) => {
      const hasil = periksaBanner(data);
      if (!banner && !hasil.nilai.foto && !hasil.galat.foto) hasil.galat.foto = 'Pilih foto untuk banner.';
      return hasil;
    },
    simpan: (data) => simpanBanner(banner?.id ?? null, data),
    selesai: () => {
      toast.success(`Banner sudah ${banner ? 'disimpan' : 'ditambahkan'}`, { action: <Link href="/" prefetch={false} className="ms-auto shrink-0 py-3 font-medium underline underline-offset-4">Lihat beranda</Link> });
      tutup();
    },
  });
  const foto = { baru: pratinjau, lama: banner?.url, fokus: `${x}% ${y}%` };
  const adaFoto = Boolean(pratinjau || banner?.url);
  const atributJudul = atribut('judul');
  // Judul di atas foto, seperti yang dilihat pembeli
  const teks = adaFoto && <span aria-hidden="true" className="absolute inset-0 flex items-end bg-linear-to-t from-black/75 to-transparent to-60% p-3 text-sm leading-tight text-white wrap-anywhere">{judul}</span>;

  return (
    <IsiLaci form={form} kirim={kirim} label={banner ? 'Simpan perubahan' : 'Tambah banner'} menyimpan={menyimpan} pesan={pesan}>
      <Kolom untuk="foto" label="Foto" galat={galat.foto} ket="JPG, PNG, atau WebP, paling besar 10 MB. Pakai foto mendatar yang lebar.">
        <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,2fr)] gap-3">
          <figure>
            <div className="relative aspect-[2/1] overflow-hidden bg-foto"><Pratinjau {...foto} alt={banner ? `Foto banner ${banner.judul}` : ''} sizes="400px" />{teks}</div>
            <figcaption className="pt-1.5 text-xs text-muted-foreground">Di layar lebar</figcaption>
          </figure>
          <figure>
            <div className="relative aspect-[4/5] overflow-hidden bg-foto"><Pratinjau {...foto} alt="" sizes="400px" />{teks}</div>
            <figcaption className="pt-1.5 text-xs text-muted-foreground">Di ponsel</figcaption>
          </figure>
        </div>
        <PilihFoto label={adaFoto ? 'Ganti foto' : 'Pilih foto'} galat={galat.foto} onChange={(e) => setFokus(pilihFoto(e) ? [50, 50] : bacaFokus(banner?.fokus))} />
      </Kolom>
      <fieldset disabled={!adaFoto} className="text-sm disabled:opacity-50">
        <legend className="mb-1 font-medium">Geser bagian foto yang terlihat</legend>
        <label className="flex items-center gap-4"><span className="w-24 shrink-0 text-muted-foreground">Kiri, kanan</span><input type="range" name="fokusX" min={0} max={100} value={x} onChange={(e) => setFokus([Number(e.target.value), y])} className={GESER} /></label>
        <label className="flex items-center gap-4"><span className="w-24 shrink-0 text-muted-foreground">Atas, bawah</span><input type="range" name="fokusY" min={0} max={100} value={y} onChange={(e) => setFokus([x, Number(e.target.value)])} className={GESER} /></label>
      </fieldset>
      <Kolom untuk="judul" label="Judul" galat={galat.judul}>
        <Input {...atributJudul} required maxLength={80} autoComplete="off" value={judul} onChange={(e) => { setJudul(e.target.value); atributJudul.onChange(); }} />
      </Kolom>
      <Kolom untuk="isi" label="Kalimat di bawah judul" galat={galat.isi}>
        <Textarea {...atribut('isi')} rows={2} required maxLength={200} defaultValue={banner?.isi} />
      </Kolom>
      <Kolom untuk="idKategori" label="Saat diklik, buka" galat={galat.idKategori} ket="Kalau memilih kategori, harga termurahnya ikut tampil.">
        <Pilih kolom="idKategori" awal={banner?.idKategori} kosong="Semua produk" kelompok={jenis.map((j) => ({ judul: j.nama, isi: j.kategori }))} tanda={tanda('idKategori')} onUbah={() => bersihkan('idKategori')} />
      </Kolom>
    </IsiLaci>
  );
}
