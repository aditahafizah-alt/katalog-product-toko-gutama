# Database toko_gutama

`jenis` → `kategori` → `produk`

| Tabel | Isi |
|---|---|
| `jenis` | Kelompok di navbar (sarung tangan, kaus kaki, tali sepatu) dan cara merawatnya |
| `kategori` | Bagian dari satu jenis. `nama_pendek` adalah label di tab katalog |
| `produk` | `gambar_produk` adalah alamat fotonya. Stok 0 atau harga 0 tidak tampil. `id_banner` menentukan produk ini tampil di bawah banner mana |
| `banner` | Foto lebar di beranda. `id_banner` terkecil menjadi foto pembuka |
| `toko` | Nama, alamat, dan nomor toko |
| `pengguna` | Akun admin. Dibuat dengan `npm run admin:buat`, jangan diisi manual karena kata sandinya harus berupa hash |

Urutan tampil mengikuti nomor id.

## Mengelola isi toko

Login di `/admin/login`, lalu kelola produk di `/admin/produk`, kategori di `/admin/kategori`,
jenis dan cara merawat di `/admin/jenis`, banner beranda di `/admin/banner`, nama, alamat, dan nomor WhatsApp di `/admin/toko`,
serta akun admin di `/admin/pengguna`. Perubahannya langsung tampil di toko.

Foto yang diunggah disimpan di folder `unggahan` (di samping `public`), bukan di database. Saat mencadangkan atau
memindahkan situs, salin folder itu bersama ekspor database.

Di server dengan Nginx, izinkan unggahan sampai 12 MB di dalam blok `server { }`, karena bawaannya hanya 1 MB:

```nginx
client_max_body_size 12m;
```

## Mengganti foto tanpa halaman admin

Timpa filenya di `public/gambar/produk` atau `public/gambar/banner` dengan foto baru bernama sama.
Database tidak perlu diubah. Tunggu 1 menit, lalu muat ulang halaman dua kali.

Foto produk berukuran 1500 x 2000 piksel, berlatar putih keabuan, dan hanya memperlihatkan barangnya. Letakkan barang di
tengah supaya tetap utuh saat dipotong persegi. Asal tiap foto ada di `public/gambar/produk/sumber-foto.txt`; hapus barisnya
kalau fotonya sudah diganti dengan foto toko sendiri.

## Perubahan lain

```sql
-- Memakai file foto dengan nama lain
UPDATE produk SET gambar_produk = '/gambar/produk/nama-file.jpg' WHERE id_produk = 10;

-- Menampilkan produk di bawah banner 3, atau melepasnya
UPDATE produk SET id_banner = 3 WHERE id_produk = 7;
UPDATE produk SET id_banner = NULL WHERE id_produk = 7;

-- Menggeser foto banner yang terpotong: kiri-kanan, lalu atas-bawah
UPDATE banner SET fokus_gambar = '50% 100%' WHERE id_banner = 3;
```

Perubahan langsung di database muncul di situs dalam beberapa menit. Kalau situs dijalankan dengan `npm run start`,
file bernama baru akan terbaca setelah server dijalankan ulang.

## File di folder ini

- `toko_gutama.sql`: database yang dipakai sekarang. Impor ini di komputer lain.
- `cadangan-sebelum-migrasi.sql` dan `cadangan-sebelum-disederhanakan.sql`: isi database versi lama.

## Akun admin

```
npm run admin:buat
```

Perintah ini menanyakan nama pengguna (atau email), nama, dan kata sandi, lalu membuat akunnya. Kalau sudah terdaftar, kata sandinya diganti.
Di komputer baru, perintah ini juga menambahkan `SESSION_SECRET` ke `.env`. Login lewat `/admin/login`.

Setelah ada akun admin, ekspor database ikut berisi email dan hash kata sandinya. Jangan bagikan ekspor itu ke umum.
