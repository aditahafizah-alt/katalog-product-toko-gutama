import Image from 'next/image';

/** Tanda Gutama (kaus kaki dan G dalam lingkaran merah) dengan namanya. Warna tulisan mengikuti induknya. */
export default function Logo({ ukuran = 32, className = '' }: { ukuran?: number; className?: string }) {
  return (
    <span className={`judul inline-flex items-center gap-2.5 font-semibold tracking-tight ${className}`}>
      <Image src="/gambar/logo-gutama-ikon.png" alt="" width={ukuran} height={ukuran} className="shrink-0 rounded-full" />
      Gutama
    </span>
  );
}
