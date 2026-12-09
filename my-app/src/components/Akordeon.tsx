import { Ikon } from './Ikon';

type Props = { judul: string; terbuka?: boolean; children: React.ReactNode };

export default function Akordeon({ judul, terbuka = false, children }: Props) {
  return (
    <details open={terbuka} className="group border-b border-line">
      <summary className="flex min-h-13 items-center justify-between gap-4 py-3 font-medium -outline-offset-2 hover:text-body">
        {judul}
        <span className="shrink-0 group-open:hidden"><Ikon nama="tambah" /></span>
        <span className="hidden shrink-0 group-open:inline"><Ikon nama="kurang" /></span>
      </summary>
      <div className="max-w-[68ch] pb-5 leading-relaxed text-body">{children}</div>
    </details>
  );
}
