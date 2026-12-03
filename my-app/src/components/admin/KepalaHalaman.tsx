import type { ReactNode } from 'react';

/** Penjelasan halaman dengan tombol utamanya di kanan. Judulnya ada di bilah atas (Kerangka). */
export default function KepalaHalaman({ ket, children }: { ket: ReactNode; children?: ReactNode }) {
  return (
    <div className="mb-4 flex flex-wrap items-center justify-between gap-x-8 gap-y-3">
      <p className="max-w-[80ch] text-body">{ket}</p>
      {children && <div className="flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}
