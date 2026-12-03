'use client';
// Bagian yang sama di semua formulir admin: pemeriksaan isian, pengiriman, pilihan foto, dan pesan salah
import { useEffect, useLayoutEffect, useRef, useState, useTransition, type ChangeEvent, type FocusEvent, type FormEvent, type ReactNode } from 'react';
import FotoProduk from '@/src/components/FotoProduk';
import { buttonVariants } from '@/src/components/ui/button';
import { Label } from '@/src/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/src/components/ui/select';
import { JENIS_FOTO, type Galat, type HasilSimpan } from '@/src/lib/isian';
import { cn } from '@/src/lib/utils';

/**
 * Next.js menyimpan halaman yang ditinggalkan beserta isian formulirnya (cacheComponents).
 * Pakai hasilnya sebagai key, supaya formulir bersih di kunjungan berikutnya atau saat datanya berubah.
 */
export function useKunciFormulir(data: unknown): string {
  const [kunjungan, setKunjungan] = useState(0);
  useLayoutEffect(() => () => setKunjungan((n) => n + 1), []);
  return `${kunjungan} ${JSON.stringify(data)}`;
}

type Opsi = {
  periksa: (data: FormData) => { galat: Galat };
  simpan: (data: FormData) => Promise<HasilSimpan>;
  /** Dijalankan setelah tersimpan */
  selesai: (id: number) => void;
};

export function useIsian({ periksa, simpan, selesai }: Opsi) {
  const form = useRef<HTMLFormElement>(null);
  const [galat, setGalat] = useState<Galat>({});
  const [pesan, setPesan] = useState('');
  const [pratinjau, setPratinjau] = useState('');
  const [menyimpan, mulai] = useTransition();

  useEffect(() => () => { if (pratinjau) URL.revokeObjectURL(pratinjau); }, [pratinjau]);

  function tampilkanGalat(baru: Galat) {
    setGalat(baru);
    const pertama = [...(form.current?.elements ?? [])].find((x) => baru[x.id]);
    if (pertama instanceof HTMLElement) pertama.focus();
  }

  // Dikirim lewat onSubmit, bukan action, supaya isian dan foto tidak dikosongkan React saat gagal
  function kirim(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (menyimpan) return;
    const data = new FormData(e.currentTarget);
    const salah = periksa(data).galat;
    setPesan('');
    tampilkanGalat(salah);
    if (Object.keys(salah).length) return;

    mulai(async () => {
      try {
        const jawaban = await simpan(data);
        if ('id' in jawaban) return selesai(jawaban.id);
        setPesan(jawaban.pesan);
        tampilkanGalat(jawaban.galat ?? {});
      } catch {
        setPesan('Belum terkirim. Periksa koneksi internet, lalu simpan lagi. Kalau fotonya besar, coba foto yang lebih kecil.');
      }
    });
  }

  // Isian diperiksa saat ditinggalkan, yang kosong baru saat disimpan. Tandanya hilang begitu isian diubah.
  function periksaKolom(isian: HTMLFormElement | null, kolom: string) {
    const data = new FormData(isian ?? undefined);
    if (!data.get(kolom)) return;
    const salah = periksa(data).galat[kolom];
    setGalat((g) => ({ ...g, [kolom]: salah }));
  }
  const bersihkan = (kolom: string) => { if (galat[kolom]) setGalat((g) => ({ ...g, [kolom]: undefined })); };
  const tanda = (kolom: string) => ({ id: kolom, 'aria-invalid': Boolean(galat[kolom]), 'aria-describedby': `info-${kolom}` });
  const atribut = (kolom: string) => ({
    ...tanda(kolom),
    name: kolom,
    onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => periksaKolom(e.target.form, kolom),
    onChange: () => bersihkan(kolom),
  });

  /** Hasilnya true kalau ada foto baru yang sah */
  function pilihFoto(e: ChangeEvent<HTMLInputElement>): boolean {
    const file = e.target.files?.[0];
    const salah = file && periksa(new FormData(e.target.form!)).galat.foto;
    if (salah) e.target.value = '';
    const dipakai = file && !salah;
    setGalat((g) => ({ ...g, foto: salah }));
    setPratinjau(dipakai ? URL.createObjectURL(file) : '');
    return Boolean(dipakai);
  }

  return { form, galat, pesan, pratinjau, menyimpan, kirim, periksaKolom, bersihkan, tanda, atribut, pilihFoto };
}

type PropsKolom = { untuk: string; label: string; galat?: string; ket?: ReactNode; className?: string; children: ReactNode };

/** Label, isian, dan petunjuknya. Petunjuk diganti pesan salah kalau ada. */
export function Kolom({ untuk, label, galat, ket, className, children }: PropsKolom) {
  return (
    <div className={cn('grid content-start gap-2', className)}>
      <Label htmlFor={untuk} data-error={Boolean(galat)} className="data-[error=true]:text-destructive">{label}</Label>
      {children}
      <p id={`info-${untuk}`} className={cn('text-sm empty:hidden', galat ? 'text-destructive' : 'text-muted-foreground')}>{galat ?? ket}</p>
    </div>
  );
}

type PropsPilih = {
  kolom: string;
  awal: number | string | null | undefined;
  placeholder?: string;
  /** Pilihan tanpa nilai, contoh "Semua produk" */
  kosong?: string;
  kelompok: { judul?: string; isi: { id: number; nama: string }[] }[];
  tanda: object;
  onUbah: () => void;
};

const TANPA = 'tanpa';

/** Daftar pilihan. Nilainya ikut terkirim bersama formulir lewat isian tersembunyi. */
export function Pilih({ kolom, awal, placeholder, kosong, kelompok, tanda, onUbah }: PropsPilih) {
  const [nilai, setNilai] = useState(awal ? String(awal) : kosong ? TANPA : '');
  return (
    <>
      <input type="hidden" name={kolom} value={nilai === TANPA ? '' : nilai} />
      <Select value={nilai} onValueChange={(v) => { setNilai(v); onUbah(); }}>
        <SelectTrigger {...tanda} className="w-full min-w-0 *:data-[slot=select-value]:block *:data-[slot=select-value]:truncate"><SelectValue placeholder={placeholder} /></SelectTrigger>
        <SelectContent>
          {kosong && <SelectItem value={TANPA}>{kosong}</SelectItem>}
          {kelompok.map((k, i) => (
            <SelectGroup key={k.judul ?? i}>
              {k.judul && <SelectLabel>{k.judul}</SelectLabel>}
              {k.isi.map((p) => <SelectItem key={p.id} value={String(p.id)}>{p.nama}</SelectItem>)}
            </SelectGroup>
          ))}
        </SelectContent>
      </Select>
    </>
  );
}

type PropsFoto = { baru: string; lama?: string; alt: string; sizes: string; fokus?: string };

/** Foto yang baru dipilih, atau foto yang tersimpan. Mengisi kotak induknya. */
export function Pratinjau({ baru, lama, alt, sizes, fokus }: PropsFoto) {
  if (!baru) return <FotoProduk src={lama} alt={alt} sizes={sizes} utama fokus={fokus} />;
  // eslint-disable-next-line @next/next/no-img-element -- file lokal yang belum diunggah
  return <img src={baru} alt="Foto yang baru dipilih" style={{ objectPosition: fokus }} className="absolute inset-0 h-full w-full object-cover" />;
}

type PropsPilihFoto = { label: string; galat?: string; onChange: (e: ChangeEvent<HTMLInputElement>) => void };

export function PilihFoto({ label, galat, onChange }: PropsPilihFoto) {
  return (
    <div className="relative">
      <input id="foto" name="foto" type="file" accept={JENIS_FOTO.join(',')} onChange={onChange} aria-invalid={Boolean(galat)} aria-describedby="info-foto" className="peer sr-only" />
      <label htmlFor="foto" className={cn(buttonVariants({ variant: 'outline' }), 'w-full max-md:h-11 peer-focus-visible:border-ring peer-focus-visible:ring-[3px] peer-focus-visible:ring-ring/50')}>{label}</label>
    </div>
  );
}
