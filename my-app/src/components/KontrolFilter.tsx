import { Ikon } from './Ikon';

type PropsTab = { aktif: boolean; onClick: () => void; children: React.ReactNode };

export function Tab({ aktif, onClick, children }: PropsTab) {
  return (
    <button type="button" aria-pressed={aktif} onClick={onClick} className={`h-10 shrink-0 rounded-full px-4 text-[14px] font-medium whitespace-nowrap transition-colors max-sm:h-11 ${aktif ? 'bg-ink text-white' : 'bg-abu text-body hover:bg-[#e9e9eb] hover:text-ink'}`}>
      {children}
    </button>
  );
}

type Opsi = { nilai: string; label: string };
type PropsUrutan = { nilai: string; opsi: Opsi[]; onUbah: (nilai: string) => void };

export function Urutan({ nilai, opsi, onUbah }: PropsUrutan) {
  return (
    <span className="relative inline-flex items-center">
      <span className="pointer-events-none absolute left-0"><Ikon nama="urut" /></span>
      <select aria-label="Urutkan produk" value={nilai} onChange={(e) => onUbah(e.target.value)} className="h-11 appearance-none bg-transparent pr-1 pl-6 text-[14px] underline-offset-4 hover:underline">
        {opsi.map((o) => <option key={o.nilai} value={o.nilai}>{o.label}</option>)}
      </select>
    </span>
  );
}

type PropsPilihan = { nama: string; judul: string; nilai: string; opsi: (Opsi & { anak?: boolean })[]; onUbah: (nilai: string) => void };

/** Daftar pilihan tunggal di dalam laci filter */
export function Pilihan({ nama, judul, nilai, opsi, onUbah }: PropsPilihan) {
  return (
    <fieldset className="mb-6 border-b border-line pb-4">
      <legend className="pb-1 text-[16px] font-semibold">{judul}</legend>
      {opsi.map((o) => (
        <label key={o.nilai} className={`flex min-h-11 items-center gap-3 hover:text-body ${o.anak ? 'pl-8' : ''}`}>
          <input type="radio" name={nama} value={o.nilai} checked={nilai === o.nilai} onChange={() => onUbah(o.nilai)} className="h-5 w-5 shrink-0 accent-ink" />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}
