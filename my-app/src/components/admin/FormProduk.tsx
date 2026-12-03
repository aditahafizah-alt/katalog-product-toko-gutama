'use client';
import Link from 'next/link';
import { toast } from 'sonner';
import { simpanProduk } from '@/app/admin/produk/aksi';
import { Input } from '@/src/components/ui/input';
import { Textarea } from '@/src/components/ui/textarea';
import { bacaAngka, periksaProduk } from '@/src/lib/formProduk';
import type { PilihanForm, ProdukAdmin } from '@/src/lib/kelola';
import { Kolom, Pilih, PilihFoto, Pratinjau, useIsian } from './Isian';
import { IsiLaci } from './LaciForm';

type Props = { produk: ProdukAdmin | null; pilihan: PilihanForm; tutup: () => void; idKategori?: number; hapus: () => void };

export default function FormProduk({ produk, pilihan, tutup, idKategori, hapus }: Props) {
  const { form, galat, pesan, pratinjau, menyimpan, kirim, periksaKolom, bersihkan, tanda, atribut, pilihFoto } = useIsian({
    periksa: periksaProduk,
    simpan: async (data) => {
      const hasil = await simpanProduk(produk?.id ?? null, data);
      if ('id' in hasil) {
        const { nama, stok, harga } = periksaProduk(data).nilai;
        toast.success(`${nama} sudah ${produk ? 'disimpan' : 'ditambahkan'}`, {
          action: stok && harga ? <Link href={`/produk/${hasil.id}`} prefetch={false} className="ms-auto shrink-0 py-3 font-medium underline underline-offset-4">Lihat di toko</Link> : undefined,
        });
      }
      return hasil;
    },
    selesai: tutup,
  });

  return (
    <IsiLaci form={form} kirim={kirim} label={produk ? 'Simpan perubahan' : 'Tambah produk'} menyimpan={menyimpan} pesan={pesan} hapus={produk ? hapus : undefined}>
      <Kolom untuk="nama" label="Nama produk" galat={galat.nama}>
        <Input {...atribut('nama')} maxLength={155} required autoComplete="off" defaultValue={produk?.nama} placeholder="Kaus kaki sekolah putih" />
      </Kolom>
      <Kolom untuk="idKategori" label="Kategori" galat={galat.idKategori}>
        <Pilih kolom="idKategori" awal={produk?.idKategori ?? idKategori} placeholder="Pilih kategori" kelompok={pilihan.jenis.map((j) => ({ judul: j.nama, isi: j.kategori }))} tanda={tanda('idKategori')} onUbah={() => bersihkan('idKategori')} />
      </Kolom>
      <div className="grid grid-cols-2 gap-4">
        <Kolom untuk="harga" label="Harga" galat={galat.harga}>
          <div className="relative">
            <span aria-hidden="true" className="absolute inset-y-0 left-3 flex items-center text-sm text-muted-foreground">Rp</span>
            <Input
              {...atribut('harga')}
              inputMode="numeric"
              required
              autoComplete="off"
              defaultValue={produk?.harga.toLocaleString('id-ID')}
              onBlur={(e) => {
                const angka = bacaAngka(e.target.value);
                if (angka !== null) e.target.value = angka.toLocaleString('id-ID');
                periksaKolom(e.target.form, 'harga');
              }}
              className="pl-9"
            />
          </div>
        </Kolom>
        <Kolom untuk="stok" label="Stok" galat={galat.stok} ket="Isi 0 untuk menyembunyikan.">
          <Input {...atribut('stok')} inputMode="numeric" required autoComplete="off" defaultValue={produk?.stok} />
        </Kolom>
      </div>
      <Kolom untuk="foto" label="Foto" galat={galat.foto} ket="JPG, PNG, atau WebP, paling besar 10 MB. Di katalog, foto terpotong tegak seperti ini.">
        <div className="flex items-end gap-4">
          <div className="relative aspect-[3/4] w-28 shrink-0 overflow-hidden rounded-lg bg-foto"><Pratinjau baru={pratinjau} lama={produk?.gambar} alt={produk ? `Foto ${produk.nama} sekarang` : ''} sizes="112px" /></div>
          <div className="flex-1"><PilihFoto label={pratinjau || produk?.gambar ? 'Ganti foto' : 'Pilih foto'} galat={galat.foto} onChange={pilihFoto} /></div>
        </div>
      </Kolom>
      <Kolom untuk="deskripsi" label="Deskripsi" galat={galat.deskripsi}>
        <Textarea {...atribut('deskripsi')} rows={5} required maxLength={5000} defaultValue={produk?.deskripsi} placeholder="Bahan, ukuran, dan warnanya" />
      </Kolom>
      <Kolom untuk="idBanner" label="Tampil di beranda" galat={galat.idBanner} ket="Produk bisa ditampilkan di bawah salah satu banner.">
        <Pilih kolom="idBanner" awal={produk?.idBanner} kosong="Tidak tampil di beranda" kelompok={[{ isi: pilihan.banner.map((b) => ({ id: b.id, nama: `Di bawah “${b.judul}”` })) }]} tanda={tanda('idBanner')} onUbah={() => bersihkan('idBanner')} />
      </Kolom>
    </IsiLaci>
  );
}
