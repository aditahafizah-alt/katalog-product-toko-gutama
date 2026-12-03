import Link from 'next/link';
import FotoProduk from './FotoProduk';
import { rupiah } from '@/src/lib/format';
import type { Produk } from '@/src/lib/katalog';

export default function KartuProduk({ p }: { p: Produk }) {
  return (
    <Link href={`/produk/${p.id}`} className="group flex h-full flex-col">
      {/* mix-blend-multiply: latar putih pada foto ikut menjadi abu yang sama */}
      <span className="relative isolate block aspect-[3/4] overflow-hidden bg-foto">
        <FotoProduk src={p.gambar} alt="" sizes="(min-width: 1224px) 294px, (min-width: 768px) 25vw, 50vw" className="mix-blend-multiply transition-opacity group-hover:opacity-80" />
      </span>
      <span className="pt-3 pr-3 text-[13px] text-redup">{p.kategori.nama}</span>
      <span className="pt-1 pr-3 text-[15px] leading-snug text-pretty underline-offset-4 group-hover:underline group-active:text-biru sm:text-[16px]">{p.nama}</span>
      <span className="harga pt-1.5 text-[18px] leading-tight sm:text-[20px]">{rupiah(p.harga)}</span>
      {p.stok <= 5 && <span className="pt-1 text-[13px] text-warn">Sisa {p.stok}</span>}
    </Link>
  );
}
