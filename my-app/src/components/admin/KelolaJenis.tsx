'use client';
import { ArrowRight, Layers, Pencil, Plus, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';
import { hapusJenis, simpanJenis } from '@/app/admin/kategori/aksi';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Textarea } from '@/src/components/ui/textarea';
import { periksaJenis } from '@/src/lib/formKategori';
import { useFormulir } from './alamat';
import DialogHapus, { useHapus } from './DialogHapus';
import { Kolom, useIsian } from './Isian';
import KepalaHalaman from './KepalaHalaman';
import { IsiJendela, JendelaForm } from './LaciForm';

type Jenis = { id: number; nama: string; perawatan: string; kategori: { id: number; nama: string; produk: number }[] };

export default function KelolaJenis({ jenis }: { jenis: Jenis[] }) {
  const { buka, isi, bukaFormulir, tutup } = useFormulir(jenis);
  const [hapus, setHapus] = useHapus();

  return (
    <>
      <KepalaHalaman ket="Jenis barang menjadi menu di bagian atas toko. Setiap jenis berisi beberapa kategori.">
        <Button onClick={() => bukaFormulir('baru')} className="h-11 px-6"><Plus />Tambah jenis</Button>
      </KepalaHalaman>

      {jenis.length === 0 && <p className="kartu px-6 py-16 text-center text-redup">Belum ada jenis barang. Mulai dari “Tambah jenis”, contohnya Kaus kaki, lalu isi kategorinya.</p>}

      <ul className="grid gap-4 @2xl/content:grid-cols-2 @5xl/content:grid-cols-3">
        {jenis.map((j) => (
          <li key={j.id} className="kartu flex flex-col p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-ungu-lembut text-biru"><Layers aria-hidden="true" className="size-6" /></span>
              <div className="min-w-0">
                <h2 className="text-[18px] leading-tight font-bold wrap-anywhere">{j.nama}</h2>
                <p className="text-sm text-redup">{j.kategori.length} kategori, {j.kategori.reduce((n, k) => n + k.produk, 0)} produk</p>
              </div>
            </div>
            {j.kategori.length > 0 ? (
              <ul className="mt-4 divide-y divide-line border-t border-line">
                {j.kategori.map((k) => <li key={k.id} className="flex justify-between gap-4 py-2.5"><span className="wrap-anywhere">{k.nama}</span><span className="text-redup tabular-nums">{k.produk}</span></li>)}
              </ul>
            ) : <p className="mt-4 border-t border-line pt-3 text-redup">Belum ada kategori di dalamnya.</p>}
            <div className="mt-auto flex gap-2 pt-4">
              <Button variant="outline" onClick={() => bukaFormulir(j.id)}><Pencil />Ubah<span className="sr-only"> jenis {j.nama}</span></Button>
              {/* Yang masih berisi kategori tidak bisa dihapus, jadi tombolnya baru muncul setelah kosong */}
              {j.kategori.length === 0
                ? <Button variant="ghost" onClick={() => setHapus({ nama: j.nama, akibat: 'Jenis barang ini tidak berisi kategori, jadi toko tidak berubah.', aksi: () => hapusJenis(j.id) })} className="text-destructive hover:text-destructive"><Trash2 />Hapus<span className="sr-only"> jenis {j.nama}</span></Button>
                : <Button asChild variant="ghost" className="text-biru hover:text-biru"><Link href={`/admin/kategori?jenis=${j.id}`}>Atur kategori<span className="sr-only"> {j.nama}</span><ArrowRight /></Link></Button>}
            </div>
          </li>
        ))}
      </ul>

      <JendelaForm buka={buka} tutup={tutup} judul={isi ? 'Ubah jenis barang' : 'Tambah jenis barang'} ket="Jenis barang menjadi menu di bagian atas toko.">
        <FormJenis key={isi?.id ?? 'baru'} jenis={isi} tutup={tutup} />
      </JendelaForm>
      <DialogHapus data={hapus} tutup={() => setHapus(null)} />
    </>
  );
}

function FormJenis({ jenis, tutup }: { jenis: Jenis | null; tutup: () => void }) {
  const { form, galat, pesan, menyimpan, kirim, atribut } = useIsian({
    periksa: periksaJenis,
    simpan: (data) => simpanJenis(jenis?.id ?? null, data),
    selesai: () => { toast.success(`Jenis barang sudah ${jenis ? 'disimpan' : 'ditambahkan'}`); tutup(); },
  });
  return (
    <IsiJendela form={form} kirim={kirim} label={jenis ? 'Simpan perubahan' : 'Tambah jenis'} menyimpan={menyimpan} pesan={pesan}>
      <Kolom untuk="nama" label="Nama jenis barang" galat={galat.nama}>
        <Input {...atribut('nama')} required maxLength={50} autoComplete="off" defaultValue={jenis?.nama} placeholder="Kaus kaki" />
      </Kolom>
      <Kolom untuk="perawatan" label="Cara merawat" galat={galat.perawatan} ket="Satu petunjuk per baris. Tampil di halaman semua produk jenis ini.">
        <Textarea {...atribut('perawatan')} rows={6} required maxLength={2000} defaultValue={jenis?.perawatan} />
      </Kolom>
    </IsiJendela>
  );
}
