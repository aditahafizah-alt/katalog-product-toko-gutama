'use client';
import { useRef, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { ubahStok } from '@/app/admin/produk/aksi';
import { Input } from '@/src/components/ui/input';
import { bacaAngka } from '@/src/lib/formProduk';

type Props = { id: number; nama: string; stok: number };

/** Stok yang bisa diubah langsung di daftar. Tersimpan saat Enter ditekan atau isiannya ditinggalkan. */
export default function StokCepat({ id, nama, stok }: Props) {
  const [tersimpan, setTersimpan] = useState(stok);
  const [nilai, setNilai] = useState(String(stok));
  const [pesan, setPesan] = useState('');
  const [menyimpan, mulai] = useTransition();
  const batal = useRef(false);

  // Stoknya berubah dari tempat lain, misalnya lewat formulir produk
  if (stok !== tersimpan) {
    setTersimpan(stok);
    setNilai(String(stok));
    setPesan('');
  }

  function simpan(baru: number, urungkan?: number) {
    mulai(async () => {
      const gagal = await ubahStok(id, String(baru)).then((h) => ('pesan' in h ? h.pesan : ''), () => 'Belum terkirim. Coba lagi.');
      if (gagal) return setPesan(gagal);
      toast.success(`Stok ${nama} sekarang ${baru}`, {
        id: `stok-${id}`,
        action: urungkan === undefined ? undefined : { label: 'Urungkan', onClick: () => simpan(urungkan) },
      });
    });
  }

  function selesai() {
    if (batal.current) {
      batal.current = false;
      setNilai(String(stok));
      return setPesan('');
    }
    const angka = bacaAngka(nilai);
    if (angka === null) return setPesan('Isi dengan angka.');
    setPesan('');
    if (angka === stok) return setNilai(String(stok));
    simpan(angka, stok);
  }

  return (
    <span className="inline-grid justify-items-end">
      <Input
        type="text"
        inputMode="numeric"
        autoComplete="off"
        maxLength={11}
        aria-label={`Stok ${nama}`}
        aria-invalid={Boolean(pesan)}
        aria-busy={menyimpan}
        readOnly={menyimpan}
        value={nilai}
        onFocus={(e) => e.target.select()}
        onChange={(e) => { setNilai(e.target.value); setPesan(''); }}
        onBlur={selesai}
        onKeyDown={(e) => {
          if (e.key === 'Escape') batal.current = true;
          if (e.key === 'Escape' || e.key === 'Enter') e.currentTarget.blur();
        }}
        className="h-8 w-18 px-2.5 text-right text-ink tabular-nums aria-busy:opacity-50"
      />
      <span role="alert" className="mt-1 text-xs text-destructive empty:hidden">{pesan}</span>
    </span>
  );
}
