'use client';
import { hapusProduk } from '@/app/admin/produk/aksi';
import { AKIBAT_HAPUS } from '@/src/lib/formProduk';
import type { PilihanForm, ProdukAdmin } from '@/src/lib/kelola';
import DialogHapus, { useHapus } from './DialogHapus';
import FormProduk from './FormProduk';
import { LaciForm } from './LaciForm';

type Props = { buka: boolean; isi: ProdukAdmin | null; tutup: () => void; pilihan: PilihanForm; /** Kategori yang sudah terpilih untuk produk baru */ idKategori?: number };

/** Formulir produk di panel kanan, dipakai etalase dan tabel */
export default function LaciProduk({ buka, isi, tutup, pilihan, idKategori }: Props) {
  const [hapus, setHapus] = useHapus();
  return (
    <>
      <LaciForm buka={buka} tutup={tutup} judul={isi ? 'Ubah produk' : 'Tambah produk'} ket={isi ? 'Perubahannya langsung terlihat di toko setelah disimpan.' : 'Produk langsung tampil di toko kalau harga dan stoknya sudah diisi.'} className="sm:max-w-lg">
        <FormProduk
          key={isi?.id ?? `baru-${idKategori}`}
          produk={isi}
          pilihan={pilihan}
          idKategori={idKategori}
          tutup={tutup}
          hapus={() => isi && setHapus({ nama: isi.nama, akibat: AKIBAT_HAPUS, aksi: () => hapusProduk(isi.id), selesai: tutup })}
        />
      </LaciForm>
      <DialogHapus data={hapus} tutup={() => setHapus(null)} />
    </>
  );
}
