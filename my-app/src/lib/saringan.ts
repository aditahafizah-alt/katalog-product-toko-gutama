// Status produk di admin. Kuncinya dipakai di URL, contoh /admin/produk?status=menipis
export const STOK_MENIPIS = 5;

export const STATUS = {
  tampil: 'Tampil',
  menipis: 'Stok menipis',
  habis: 'Stok habis',
  'tanpa-harga': 'Belum ada harga',
};
export type Status = keyof typeof STATUS;

/** Yang habis atau belum ada harganya tidak terlihat oleh pembeli */
export function statusProduk(p: { stok: number; harga: number }): Status {
  if (p.stok <= 0) return 'habis';
  if (p.harga <= 0) return 'tanpa-harga';
  return p.stok <= STOK_MENIPIS ? 'menipis' : 'tampil';
}
