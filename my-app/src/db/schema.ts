import { int, mysqlTable, text, varchar } from 'drizzle-orm/mysql-core';

export const toko = mysqlTable('toko', {
  id: int('id_toko').autoincrement().primaryKey(),
  nama: varchar('nama_toko', { length: 50 }).notNull(),
  deskripsi: text('deskripsi_toko').notNull(),
  alamat: varchar('alamat_toko', { length: 255 }).notNull(),
  noTelfon: varchar('no_telfon', { length: 15 }).notNull(),
});

/** Kelompok besar di navbar: sarung tangan, kaus kaki, tali sepatu */
export const jenis = mysqlTable('jenis', {
  id: int('id_jenis').autoincrement().primaryKey(),
  nama: varchar('nama_jenis', { length: 50 }).notNull(),
  perawatan: text('perawatan').notNull(), // satu baris satu petunjuk
});

export const kategori = mysqlTable('kategori', {
  id: int('id_kategori').autoincrement().primaryKey(),
  idJenis: int('id_jenis').notNull().references(() => jenis.id, { onUpdate: 'cascade' }),
  nama: varchar('nama_kategori', { length: 50 }).notNull(),
  namaPendek: varchar('nama_pendek', { length: 25 }).notNull(), // label di tab, contoh "Olahraga"
});

export const produk = mysqlTable('produk', {
  id: int('id_produk').autoincrement().primaryKey(),
  idKategori: int('id_kategori').notNull().references(() => kategori.id, { onUpdate: 'cascade' }),
  idBanner: int('id_banner').references(() => banner.id, { onDelete: 'set null', onUpdate: 'cascade' }), // tampil di bawah banner ini, boleh kosong
  nama: varchar('nama_produk', { length: 155 }).notNull(),
  deskripsi: text('deskripsi_produk').notNull(),
  gambar: varchar('gambar_produk', { length: 255 }).notNull().default(''), // contoh "/gambar/produk/nama.jpg"
  stok: int('stok_produk').notNull(),
  harga: int('harga_produk').notNull(), // rupiah penuh, contoh 15000
});

/** Foto lebar di beranda. Yang nomornya terkecil menjadi foto pembuka. */
export const banner = mysqlTable('banner', {
  id: int('id_banner').autoincrement().primaryKey(),
  idKategori: int('id_kategori').references(() => kategori.id, { onDelete: 'set null', onUpdate: 'cascade' }),
  judul: varchar('judul_banner', { length: 80 }).notNull(),
  isi: varchar('isi_banner', { length: 200 }).notNull(),
  url: varchar('url_gambar', { length: 255 }).notNull(),
  fokus: varchar('fokus_gambar', { length: 15 }).notNull().default('50% 50%'),
});

export const pengguna = mysqlTable('pengguna', {
  id: int('id_pengguna').autoincrement().primaryKey(),
  nama: varchar('nama_pengguna', { length: 65 }).notNull(),
  email: varchar('email_pengguna', { length: 50 }).notNull().unique('uq_email_pengguna'),
  password: varchar('password_pengguna', { length: 255 }).notNull(), // hash, bukan sandi asli
  noTelfon: varchar('no_telfon', { length: 15 }).notNull(),
  alamat: varchar('alamat_pengguna', { length: 155 }).notNull(),
  role: varchar('role_pengguna', { length: 10 }).notNull(),
});
