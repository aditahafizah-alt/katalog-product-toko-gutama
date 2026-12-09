import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import FotoProduk from './FotoProduk';
import { rupiah } from '@/src/lib/format';
import type { Produk } from '@/src/lib/katalog';

// Saat disorot (atau difokus lewat keyboard) foto sedikit membesar dan tombol "Lihat detail" naik
// dari bawah, menutupi pita alamat yang ada di setiap poster. Di layar sentuh tombolnya tidak muncul:
// seluruh kartu sudah bisa diketuk.
export default function KartuProduk({ p }: { p: Produk }) {
  return (
    <Link href={`/produk/${p.id}`} className="group flex h-full flex-col">
      {/* mix-blend-multiply: latar putih pada foto ikut menjadi abu yang sama */}
      <span className="relative isolate block aspect-[3/4] overflow-hidden rounded-[14px] bg-foto">
        <FotoProduk src={p.gambar} alt="" sizes="(min-width: 1224px) 280px, (min-width: 768px) 24vw, 48vw" className="mix-blend-multiply motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:scale-[1.04]" />
        <span aria-hidden className="absolute inset-x-2.5 bottom-2.5 flex h-11 translate-y-16 items-center justify-center gap-2 rounded-[10px] bg-ink text-[14px] font-semibold text-white motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0 max-md:hidden">
          Lihat detail <FiArrowRight className="size-4" />
        </span>
      </span>
      <span className="pt-3.5 text-[13px] text-redup">{p.kategori.nama}</span>
      <span className="judul pt-0.5 text-[15px] leading-snug font-semibold tracking-[-0.01em] text-pretty sm:text-[16px]">{p.nama}</span>
      <span className="flex flex-wrap items-baseline gap-x-2.5 pt-1.5">
        <span className="harga text-[17px] leading-tight sm:text-[18px]">{rupiah(p.harga)}</span>
        {p.stok <= 5 && <span className="text-[13px] font-medium text-merah">Sisa {p.stok}</span>}
      </span>
    </Link>
  );
}
