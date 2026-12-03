import Kerangka from '@/src/components/admin/Kerangka';
import { ambilPilihan, ambilSemuaProduk } from '@/src/lib/kelola';
import { statusProduk } from '@/src/lib/saringan';
import { wajibAdmin } from '@/src/lib/sesi';

export const instant = false; // menunggu pemeriksaan sesi di server

// Setiap halaman tetap memanggil wajibAdmin() sendiri, karena layout tidak dijalankan ulang saat pindah halaman
export default async function AdminLayout({ children }: LayoutProps<'/admin'>) {
  const akun = await wajibAdmin();
  const [produk, { jenis }] = await Promise.all([ambilSemuaProduk(), ambilPilihan()]);
  return (
    <Kerangka
      akun={{ nama: akun.nama, email: akun.email }}
      produk={produk.map((p) => ({ id: p.id, nama: p.nama, gambar: p.gambar, kategori: p.kategori.nama, stok: p.stok, status: statusProduk(p) }))}
      jenis={jenis.map((j) => ({ id: j.id, nama: j.nama }))}
      kategori={jenis.flatMap((j) => j.kategori.map((k) => ({ id: k.id, nama: k.nama })))}
    >
      {children}
    </Kerangka>
  );
}
