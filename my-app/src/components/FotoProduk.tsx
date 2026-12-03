'use client';
import Image from 'next/image';
import { useState } from 'react';

type Props = {
  /** Kosong kalau kolom gambar_produk belum diisi */
  src: string | undefined;
  alt: string;
  sizes: string;
  /** true untuk foto paling atas di layar (LCP) */
  utama?: boolean;
  /** Bagian foto yang tetap terlihat saat terpotong, contoh "50% 100%" untuk bagian bawah */
  fokus?: string;
  className?: string;
};

// Foto yang mengisi kotak induknya (induk wajib relative + ukuran/aspek tetap).
// Kalau foto belum ada atau gagal dimuat, tampil keterangan, bukan kotak kosong.
export default function FotoProduk({ src, alt, sizes, utama = false, fokus, className = '' }: Props) {
  const [gagal, setGagal] = useState(false);
  if (!src || gagal) {
    return <span className="absolute inset-0 flex items-center justify-center p-2 text-center text-[13px] text-redup">{src ? 'Foto belum bisa dimuat' : 'Belum ada foto'}</span>;
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized={src.startsWith('http')}
      loading={utama ? 'eager' : 'lazy'}
      fetchPriority={utama ? 'high' : undefined}
      onError={() => setGagal(true)}
      style={{ objectPosition: fokus }}
      className={`object-cover ${className}`}
    />
  );
}
