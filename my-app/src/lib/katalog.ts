// Semua query halaman toko. Hanya untuk Server Component.
// Perubahan lewat halaman admin langsung tampil (TAG_KATALOG).
// Perubahan langsung di database tampil dalam beberapa menit (cacheLife).
import { cacheLife, cacheTag } from 'next/cache';
import { db } from '@/src/db';

export const TAG_KATALOG = 'katalog';

// Produk dengan stok 0 atau harga 0 tidak ditampilkan ke pembeli
const DIJUAL = { stok: { gt: 0 }, harga: { gt: 0 } } as const;

// Setiap produk diambil bersama kategori dan jenisnya
const LENGKAP = {
  kategori: { with: { jenis: true } },
} as const;

/** Semua produk, urut menurut jenis lalu kategori */
export async function ambilProduk() {
  'use cache';
  cacheLife('minutes');
  cacheTag(TAG_KATALOG);
  return db.query.produk.findMany({
    where: DIJUAL,
    with: LENGKAP,
    orderBy: { kategori: { idJenis: 'asc', id: 'asc' }, id: 'asc' },
  });
}

/** Jenis beserta kategorinya. Yang tidak punya produk dilewati. */
export async function ambilJenis() {
  'use cache';
  cacheLife('minutes');
  cacheTag(TAG_KATALOG);
  return db.query.jenis.findMany({
    where: { kategori: { produk: DIJUAL } },
    with: { kategori: { where: { produk: DIJUAL }, orderBy: { id: 'asc' } } },
    orderBy: { id: 'asc' },
  });
}

/** Banner beranda, produk di bawahnya, dan harga di kategorinya (termurah dulu) */
export async function ambilBanner() {
  'use cache';
  cacheLife('minutes');
  cacheTag(TAG_KATALOG);
  return db.query.banner.findMany({
    with: {
      kategori: { with: { produk: { columns: { harga: true }, where: DIJUAL, orderBy: { harga: 'asc' } } } },
      produk: { where: DIJUAL, with: LENGKAP, orderBy: { id: 'asc' } },
    },
    orderBy: { id: 'asc' },
  });
}

export async function ambilToko() {
  'use cache';
  cacheLife('minutes');
  cacheTag(TAG_KATALOG);
  return (await db.query.toko.findFirst()) ?? null;
}

export type Produk = Awaited<ReturnType<typeof ambilProduk>>[number];
export type Jenis = Awaited<ReturnType<typeof ambilJenis>>[number];
export type DataBanner = Awaited<ReturnType<typeof ambilBanner>>[number];
export type Toko = NonNullable<Awaited<ReturnType<typeof ambilToko>>>;
