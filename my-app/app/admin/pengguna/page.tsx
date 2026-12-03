import type { Metadata } from 'next';
import FormAkun from '@/src/components/admin/FormAkun';
import KepalaHalaman from '@/src/components/admin/KepalaHalaman';
import { LENCANA } from '@/src/components/admin/lencana';
import { ambilPengguna } from '@/src/lib/kelola';
import { wajibAdmin } from '@/src/lib/sesi';

export const metadata: Metadata = { title: 'Pengguna', robots: { index: false } };
export const instant = false; // menunggu pemeriksaan sesi di server

export default async function HalamanPengguna() {
  const { id, nama, email } = await wajibAdmin();
  const pengguna = await ambilPengguna();
  return (
    <>
      <KepalaHalaman ket="Akun yang bisa masuk ke halaman admin. Tidak terlihat oleh pembeli." />
      <div className="grid items-start gap-4 @4xl/content:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <section aria-labelledby="judul-akun" className="kartu p-5 sm:p-6">
          <h2 id="judul-akun" className="mb-5 text-[18px] font-bold">Akun Anda</h2>
          <FormAkun akun={{ nama, email }} />
        </section>
        <section aria-labelledby="judul-semua" className="kartu p-5 sm:p-6">
          <h2 id="judul-semua" className="text-[18px] font-bold">Semua pengguna</h2>
          <ul className="mt-2 divide-y divide-line">
            {pengguna.map((p) => (
              <li key={p.id} className="flex items-center gap-3 py-3">
                <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full bg-ungu-lembut font-bold text-biru uppercase">{p.nama[0]}</span>
                <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.nama}</p><p className="truncate text-sm text-redup">{p.email}</p></div>
                {p.id === id && <span className={LENCANA.netral}>Anda</span>}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </>
  );
}
