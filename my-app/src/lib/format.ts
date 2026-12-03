export function rupiah(n: number): string {
  return 'Rp' + n.toLocaleString('id-ID');
}

/** Awalan 0 pada nomor toko diganti 62, sesuai aturan WhatsApp */
export function linkWa(nomor: string, pesan?: string): string {
  return `https://wa.me/${nomor.replace(/^0/, '62')}${pesan ? `?text=${encodeURIComponent(pesan)}` : ''}`;
}

export function linkPeta(alamat: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(alamat)}`;
}

/** Pencarian di nama produk dan kategorinya. Kata kosong cocok dengan semua produk. */
export function cocokKata(produk: { nama: string; kategori: { nama: string } }, kata: string): boolean {
  return `${produk.nama} ${produk.kategori.nama}`.toLowerCase().includes(kata.trim().toLowerCase());
}
