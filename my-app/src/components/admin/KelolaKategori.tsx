'use client';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import type { ColumnDef } from '@tanstack/react-table';
import Link from 'next/link';
import { useMemo } from 'react';
import { toast } from 'sonner';
import { hapusKategori, simpanKategori } from '@/app/admin/kategori/aksi';
import FotoProduk from '@/src/components/FotoProduk';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { periksaKategori } from '@/src/lib/formKategori';
import { useFormulir } from './alamat';
import DialogHapus, { useHapus } from './DialogHapus';
import { Kolom, Pilih, useIsian } from './Isian';
import KepalaHalaman from './KepalaHalaman';
import { IsiJendela, JendelaForm } from './LaciForm';
import { LENCANA } from './lencana';
import TabelData, { adaDi, KepalaKolom } from './TabelData';

type Kategori = { id: number; nama: string; namaPendek: string; idJenis: number; jenis: string; produk: number; gambar: string };
type Props = { kategori: Kategori[]; jenis: { id: number; nama: string }[] };

const cocok = (k: Kategori, kata: string) => `${k.nama} ${k.namaPendek} ${k.jenis}`.toLowerCase().includes(kata);

export default function KelolaKategori({ kategori, jenis }: Props) {
  const { buka, isi, bukaFormulir, tutup } = useFormulir(kategori);
  const [hapus, setHapus] = useHapus();

  const kolom = useMemo<ColumnDef<Kategori>[]>(() => [
    {
      accessorKey: 'nama',
      header: ({ column }) => <KepalaKolom kolom={column} judul="Kategori" />,
      cell: ({ row: { original: k } }) => (
        <div className="flex items-center gap-3">
          <span className="relative isolate size-13 shrink-0 max-sm:size-10 overflow-hidden rounded-lg bg-foto text-[0px] max-[389px]:hidden"><FotoProduk src={k.gambar} alt="" sizes="52px" className="mix-blend-multiply" /></span>
          <span className="text-[15px] font-semibold">{k.nama}</span>
        </div>
      ),
      enableHiding: false,
      meta: { judul: 'Kategori', className: 'w-1/2 whitespace-normal' },
    },
    {
      id: 'jenis',
      accessorFn: (k) => k.jenis,
      getUniqueValues: (k) => [String(k.idJenis)],
      filterFn: adaDi,
      header: ({ column }) => <KepalaKolom kolom={column} judul="Jenis" />,
      cell: ({ row }) => <span className={LENCANA.netral}>{row.original.jenis}</span>,
      meta: { judul: 'Jenis', className: '@max-xl/content:hidden' },
    },
    { accessorKey: 'namaPendek', header: ({ column }) => <KepalaKolom kolom={column} judul="Nama di tab" />, meta: { judul: 'Nama di tab', className: '@max-3xl/content:hidden' } },
    {
      accessorKey: 'produk',
      header: ({ column }) => <KepalaKolom kolom={column} judul="Produk" />,
      cell: ({ row: { original: k } }) => (k.produk > 0
        ? <Link href={`/admin/produk?kategori=${k.id}`} className="font-semibold text-biru underline-offset-4 hover:underline max-md:inline-flex max-md:min-h-11 max-md:items-center">{k.produk} produk</Link>
        : <span className="text-redup">Kosong</span>),
      meta: { judul: 'Produk' },
    },
    {
      id: 'aksi',
      header: () => <span className="sr-only">Aksi</span>,
      cell: ({ row: { original: k } }) => (
        <div className="flex justify-end gap-1 max-sm:flex-col">
          {/* Yang masih berisi produk tidak bisa dihapus, jadi tombolnya baru muncul setelah kosong */}
          {k.produk === 0 && <Button variant="ghost" onClick={() => setHapus({ nama: k.nama, akibat: 'Kategori ini tidak berisi produk. Banner yang menuju ke sini akan membuka semua produk.', aksi: () => hapusKategori(k.id) })} className="px-3 max-sm:px-1 text-destructive hover:text-destructive"><Trash2 className="max-sm:hidden" />Hapus<span className="sr-only"> {k.nama}</span></Button>}
          <Button variant="ghost" onClick={() => bukaFormulir(k.id)} className="px-3 max-sm:px-1 text-biru hover:text-biru"><Pencil className="max-sm:hidden" />Ubah<span className="sr-only"> {k.nama}</span></Button>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
      meta: { className: 'text-end' },
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps -- bukaFormulir dan setHapus tidak bergantung pada isi render
  ], []);

  return (
    <>
      <KepalaHalaman ket="Kategori menjadi pilihan di katalog toko. Yang belum berisi produk tidak terlihat oleh pembeli.">
        {jenis.length > 0 && <Button onClick={() => bukaFormulir('baru')} className="h-11 px-6"><Plus />Tambah kategori</Button>}
      </KepalaHalaman>
      <TabelData
        data={kategori}
        kolom={kolom}
        satuan="kategori"
        cocok={cocok}
        saringan={[{ kolom: 'jenis', judul: 'Jenis', pilihan: jenis.map((j) => ({ nilai: String(j.id), label: j.nama })) }]}
        kosong={jenis.length ? 'Belum ada kategori. Tambahkan yang pertama.' : <>Belum ada kategori. <Link href="/admin/jenis" className="text-biru underline underline-offset-4">Buat jenis barang</Link> lebih dulu.</>}
      />
      <JendelaForm buka={buka} tutup={tutup} judul={isi ? 'Ubah kategori' : 'Tambah kategori'} ket="Kategori menjadi pilihan di katalog toko. Hanya kategori tanpa produk yang bisa dihapus.">
        <FormKategori key={isi?.id ?? 'baru'} kategori={isi} jenis={jenis} tutup={tutup} />
      </JendelaForm>
      <DialogHapus data={hapus} tutup={() => setHapus(null)} />
    </>
  );
}

function FormKategori({ kategori, jenis, tutup }: { kategori: Kategori | null; jenis: Props['jenis']; tutup: () => void }) {
  const { form, galat, pesan, menyimpan, kirim, bersihkan, tanda, atribut } = useIsian({
    periksa: periksaKategori,
    simpan: (data) => simpanKategori(kategori?.id ?? null, data),
    selesai: () => { toast.success(`Kategori sudah ${kategori ? 'disimpan' : 'ditambahkan'}`); tutup(); },
  });
  return (
    <IsiJendela form={form} kirim={kirim} label={kategori ? 'Simpan perubahan' : 'Tambah kategori'} menyimpan={menyimpan} pesan={pesan}>
      <Kolom untuk="nama" label="Nama kategori" galat={galat.nama}>
        <Input {...atribut('nama')} required maxLength={50} autoComplete="off" defaultValue={kategori?.nama} placeholder="Kaus kaki olahraga" />
      </Kolom>
      <Kolom untuk="namaPendek" label="Nama pendek" galat={galat.namaPendek} ket="Tampil di tab katalog.">
        <Input {...atribut('namaPendek')} required maxLength={25} autoComplete="off" defaultValue={kategori?.namaPendek} placeholder="Olahraga" />
      </Kolom>
      <Kolom untuk="idJenis" label="Jenis barang" galat={galat.idJenis}>
        <Pilih kolom="idJenis" awal={kategori?.idJenis} placeholder="Pilih jenis barang" kelompok={[{ isi: jenis }]} tanda={tanda('idJenis')} onUbah={() => bersihkan('idJenis')} />
      </Kolom>
    </IsiJendela>
  );
}
