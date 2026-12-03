import { Box, House, Image, Layers, Store, Tag, Users } from 'lucide-react';

/** Menu admin. Dipakai juga oleh judul halaman dan pencarian cepat. */
export const HALAMAN = [
  { judul: 'Dashboard', href: '/admin', Ikon: House },
  { judul: 'Toko', href: '/admin/toko', Ikon: Store },
  { judul: 'Jenis', href: '/admin/jenis', Ikon: Layers },
  { judul: 'Kategori', href: '/admin/kategori', Ikon: Tag },
  { judul: 'Produk', href: '/admin/produk', Ikon: Box },
  { judul: 'Banner', href: '/admin/banner', Ikon: Image },
  { judul: 'Pengguna', href: '/admin/pengguna', Ikon: Users },
];
