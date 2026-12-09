'use client';
import { useEffect, useRef } from 'react';
import { Ikon } from './Ikon';

type Props = { terbuka: boolean; onTutup: () => void; judul: string; children: React.ReactNode; kaki?: React.ReactNode };

// Panel dari sisi kanan untuk menu dan filter. <dialog> sudah mengurus fokus dan tombol Escape.
export default function Laci({ terbuka, onTutup, judul, children, kaki }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialog.current;
    if (terbuka && !d?.open) d?.showModal();
    // Ikut tertutup saat pindah halaman, supaya halaman berikutnya tetap bisa digulir
    return () => d?.close();
  }, [terbuka]);

  return (
    <dialog
      ref={dialog}
      aria-label={judul}
      onClose={onTutup}
      onClick={(e) => { if (e.target === e.currentTarget) onTutup(); }}
      className="ml-auto h-dvh max-h-none w-full max-w-[420px] bg-white text-ink backdrop:bg-black/50"
    >
      <div className="flex h-full flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line pr-2 pl-5">
          <h2 className="text-[18px] font-semibold tracking-tight">{judul}</h2>
          <button type="button" onClick={onTutup} aria-label={`Tutup ${judul.toLowerCase()}`} className="inline-flex h-11 w-11 items-center justify-center rounded-xl hover:bg-abu active:bg-line">
            <Ikon nama="tutup" ukuran={22} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">{children}</div>
        {kaki && <div className="flex shrink-0 gap-2 border-t border-line p-4">{kaki}</div>}
      </div>
    </dialog>
  );
}
