'use client'; // Error boundary wajib Client Component

import { useEffect } from 'react';
import { Ikon } from '@/src/components/Ikon';
import { BTN_UTAMA, JUDUL_BAGIAN, WRAP } from '@/src/lib/gaya';

// Tampil kalau data gagal dimuat, misalnya database MySQL belum berjalan.
export default function GagalMemuat({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className={`${WRAP} flex flex-col items-start gap-4 py-20`}>
      <h1 className={JUDUL_BAGIAN}>Katalog sedang tidak bisa dimuat</h1>
      <p className="max-w-[52ch] leading-relaxed text-body">
        Data produk gagal diambil dari database. Coba muat ulang sebentar lagi. Kalau Anda pengelola toko, pastikan server MySQL sudah berjalan.
      </p>
      <button type="button" onClick={() => retry()} className={`${BTN_UTAMA} h-12 px-8`}><Ikon nama="ulang" />Coba muat ulang</button>
    </div>
  );
}
