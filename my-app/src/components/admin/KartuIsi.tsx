import type { LucideIcon } from 'lucide-react';
import { useId, type ReactNode } from 'react';

type Props = { Ikon: LucideIcon; judul: string; aksi?: ReactNode; /** Garis di bawah judul */ garis?: boolean; children: ReactNode };

/** Kartu di dashboard: ikon, judul, dan tombolnya di kanan */
export default function KartuIsi({ Ikon, judul, aksi, garis = false, children }: Props) {
  const id = useId();
  return (
    <section aria-labelledby={id} className="kartu flex min-w-0 flex-col p-3.5 sm:px-5 sm:py-4">
      <div className={`flex min-h-9 items-center gap-3 ${garis ? 'border-b border-line pb-3' : ''}`}>
        <Ikon aria-hidden="true" className="size-6 shrink-0" strokeWidth={1.9} />
        <h2 id={id} className="min-w-0 flex-1 text-[18px] leading-tight font-bold">{judul}</h2>
        {aksi}
      </div>
      {children}
    </section>
  );
}
