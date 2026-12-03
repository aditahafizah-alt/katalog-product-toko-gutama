// Hubungan antartabel, supaya query bisa memakai with: { kategori: true }
import { defineRelations } from 'drizzle-orm';
import * as schema from './schema';

export const relations = defineRelations(schema, (r) => ({
  jenis: {
    kategori: r.many.kategori(),
  },
  kategori: {
    jenis: r.one.jenis({ from: r.kategori.idJenis, to: r.jenis.id, optional: false }),
    produk: r.many.produk(),
  },
  produk: {
    kategori: r.one.kategori({ from: r.produk.idKategori, to: r.kategori.id, optional: false }),
    banner: r.one.banner({ from: r.produk.idBanner, to: r.banner.id }),
  },
  banner: {
    kategori: r.one.kategori({ from: r.banner.idKategori, to: r.kategori.id }),
    produk: r.many.produk(),
  },
}));
