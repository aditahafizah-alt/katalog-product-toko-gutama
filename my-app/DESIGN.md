# Arah desain Gutama

## Toko (untuk pembeli)

Putih bersih, judul tipis, harga tebal rapat, foto barang saja (tanpa kaki, tangan, atau model) di bidang abu. Banner: barang yang sama ditata besar di atas kertas berwarna, satu warna per banner (biru, hijau toska, merah putih, jingga, merah muda, hijau tua), dan kiri bawahnya kosong untuk tulisan. Aksen biru `#1B3A8C`, huruf Archivo. Temanya di `app/globals.css`.

## Halaman admin

Mengikuti gambar referensi yang dipilih pemilik proyek ("AksesorisPlus Admin Dashboard"): menu samping biru tua dengan lengkungan ungu, aksen ungu, dan kartu putih di latar kebiruan. Temanya di `app/admin.css` dan hanya berlaku di dalam `.admin`, jadi toko tidak ikut berubah.

| Bagian | Nilai |
|---|---|
| Aksen | ungu `#6344E8`, gradasi `#6E54F7` ke `#5F3FE6` |
| Menu samping | `#171C3E` |
| Huruf | Figtree |
| Sudut | kartu 14px, tombol dan isian 10px |
| Grafik donat | `#1D4ED8`, `#B07CF7`, `#0F9F8F`, `#E0861A`, diperiksa untuk buta warna |

Yang sengaja berbeda dari referensi:

- Semua angka berasal dari database. Tidak ada "+12% dari bulan lalu", karena riwayat bulanan tidak disimpan.
- Titik merah di lonceng hanya muncul kalau ada produk yang perlu diisi.
- Kartu stok berjudul "Stok Paling Sedikit" selama belum ada yang menipis (sisa 5 atau kurang).
- Banner memakai foto toko sendiri, bukan gambar contoh.

Gambar sambutan (`public/gambar/admin/sambutan.webp`) dipotong dari gambar referensi.
