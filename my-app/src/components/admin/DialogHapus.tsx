'use client';
import { LoaderCircle, Trash2 } from 'lucide-react';
import { useId, useLayoutEffect, useState, useTransition } from 'react';
import { toast } from 'sonner';
import { AlertDialog, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/src/components/ui/alert-dialog';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import type { HasilHapus } from '@/src/lib/isian';
import { useKembaliFokus } from './LaciForm';

export type Hapus = {
  /** Contoh "Kaus kaki anak" atau "3 produk" */
  nama: string;
  akibat: string;
  aksi: () => Promise<HasilHapus>;
  /** Kata yang harus diketik dulu. Dipakai saat menghapus banyak data sekaligus. */
  ketik?: string;
  selesai?: () => void;
};

/** Data yang menunggu konfirmasi hapus. Dikosongkan saat pindah halaman, karena Next.js menyimpan halaman yang ditinggalkan. */
export function useHapus() {
  const [data, setData] = useState<Hapus | null>(null);
  useLayoutEffect(() => () => setData(null), []);
  return [data, setData] as const;
}

export default function DialogHapus({ data, tutup }: { data: Hapus | null; tutup: () => void }) {
  const [akhir, setAkhir] = useState(data);
  const [pesan, setPesan] = useState('');
  const [ketikan, setKetikan] = useState('');
  const [menghapus, mulai] = useTransition();
  const id = useId();
  const fokus = useKembaliFokus();

  // Isi terakhir tetap ditampilkan selama dialognya menghilang
  if (data && data !== akhir) {
    setAkhir(data);
    setPesan('');
    setKetikan('');
  }
  const isi = data ?? akhir;

  function hapus() {
    if (!isi || menghapus) return;
    setPesan('');
    mulai(async () => {
      try {
        const gagal = await isi.aksi();
        if (gagal) return setPesan(gagal.pesan);
        toast.success(`${isi.nama} sudah dihapus`);
        isi.selesai?.();
        tutup();
      } catch {
        setPesan('Belum terhapus. Periksa koneksi internet, lalu coba lagi.');
      }
    });
  }

  return (
    <AlertDialog open={data !== null} onOpenChange={(b) => { if (!b) tutup(); }}>
      <AlertDialogContent {...fokus}>
        <AlertDialogHeader className="text-start">
          <AlertDialogTitle className="text-[20px] leading-tight font-bold wrap-anywhere">Hapus {isi?.nama}?</AlertDialogTitle>
          <AlertDialogDescription>{isi?.akibat}</AlertDialogDescription>
        </AlertDialogHeader>
        {isi?.ketik && (
          <div className="grid gap-2">
            <Label htmlFor={id}>Ketik {isi.ketik} untuk melanjutkan</Label>
            <Input id={id} value={ketikan} autoComplete="off" onChange={(e) => setKetikan(e.target.value)} />
          </div>
        )}
        <p role="alert" className="text-sm font-medium text-destructive empty:hidden">{pesan}</p>
        <AlertDialogFooter>
          <AlertDialogCancel>Batal</AlertDialogCancel>
          <Button variant="destructive" onClick={hapus} disabled={menghapus || Boolean(isi?.ketik && ketikan.trim().toUpperCase() !== isi.ketik)}>{menghapus ? <><LoaderCircle className="animate-spin" />Menghapus…</> : <><Trash2 />Hapus</>}</Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
