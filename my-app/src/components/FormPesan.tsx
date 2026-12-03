'use client';
import { useState } from 'react';
import { Ikon } from './Ikon';
import { linkWa, rupiah } from '@/src/lib/format';
import { BTN_GARIS, BTN_UTAMA } from '@/src/lib/gaya';

type Props = { id: number; nama: string; harga: number; stok: number; noTelfon: string | null };

const BTN_JUMLAH = 'inline-flex h-full w-11 items-center justify-center rounded-full max-sm:w-10 -outline-offset-2 hover:bg-line active:bg-field disabled:bg-transparent disabled:opacity-40';

export default function FormPesan({ id, nama, harga, stok, noTelfon }: Props) {
  const [jumlah, setJumlah] = useState(1);
  const [infoBagikan, setInfoBagikan] = useState('');

  const ubah = (n: number) => setJumlah(Math.min(Math.max(n || 1, 1), stok));
  const wa = noTelfon && linkWa(noTelfon, `Halo admin Gutama, saya mau pesan:\n${nama} (kode ${id})\nJumlah: ${jumlah}`);

  async function bagikan() {
    if (navigator.share) {
      try { await navigator.share({ title: document.title, url: location.href }); } catch { /* dibatalkan pengguna */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(location.href);
      setInfoBagikan('Link produk disalin');
      setTimeout(() => setInfoBagikan(''), 2500);
    } catch {
      setInfoBagikan('Salin link dari kolom alamat');
    }
  }

  return (
    <>
      <div className="flex gap-3">
        <div className="flex h-13 shrink-0 items-center rounded-full bg-abu">
          <button type="button" onClick={() => ubah(jumlah - 1)} disabled={jumlah <= 1} aria-label="Kurangi jumlah" className={BTN_JUMLAH}><Ikon nama="kurang" ukuran={16} /></button>
          <input
            id="jumlah"
            type="number"
            aria-label="Jumlah"
            min={1}
            max={stok}
            value={jumlah}
            onChange={(e) => ubah(parseInt(e.target.value, 10))}
            className="h-full w-9 [appearance:textfield] bg-transparent text-center text-[16px] -outline-offset-2 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <button type="button" onClick={() => ubah(jumlah + 1)} disabled={jumlah >= stok} aria-label="Tambah jumlah" className={BTN_JUMLAH}><Ikon nama="tambah" ukuran={16} /></button>
        </div>
        {wa ? (
          <a href={wa} className={`${BTN_UTAMA} h-13 flex-1 px-3 whitespace-nowrap max-sm:text-[14px]`}><Ikon nama="wa" ukuran={20} />Pesan via WhatsApp</a>
        ) : (
          <p className="text-danger">Nomor WhatsApp toko belum diisi di database.</p>
        )}
      </div>
      <p className="mt-3 text-[13px] leading-relaxed text-redup" aria-live="polite">
        {jumlah > 1 && <>Perkiraan {rupiah(harga * jumlah)}. </>}
        Total harga dan ongkos kirim dikonfirmasi admin sebelum Anda membayar.
      </p>

      <div className="mt-4 flex gap-3">
        <button type="button" onClick={bagikan} aria-label="Bagikan produk" title="Bagikan produk" className={`${BTN_GARIS} h-11 w-11 shrink-0 border-line`}><Ikon nama="bagikan" /></button>
        {noTelfon && (
          <a href={linkWa(noTelfon, `Halo admin Gutama, saya mau tanya tentang ${nama} (kode ${id}):`)} className={`${BTN_GARIS} h-11 flex-1 border-line text-[14px]`}>Tanya ukuran dan warna</a>
        )}
      </div>
      <p className="min-h-6 pt-1 text-[13px]" aria-live="polite">{infoBagikan}</p>

      {wa && (
        <div data-bar-pesan className="fixed inset-x-0 bottom-0 z-30 flex items-center gap-4 border-t border-line bg-white px-4 py-3 lg:hidden">
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="truncate text-[13px] text-redup">{nama}</span>
            <span className="harga text-[20px]">{rupiah(harga)}</span>
          </span>
          <a href={wa} className={`${BTN_UTAMA} ml-auto h-12 shrink-0 px-8`}><Ikon nama="wa" />Pesan</a>
        </div>
      )}
    </>
  );
}
