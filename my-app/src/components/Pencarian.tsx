'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import FotoProduk from './FotoProduk';
import { Ikon } from './Ikon';
import { cocokKata, rupiah } from '@/src/lib/format';
import type { Produk } from '@/src/lib/katalog';

type Props = { produk: Produk[]; onTutup: (kembalikanFokus: boolean) => void };

// Kolom pencarian di navbar dengan hasil langsung. Hanya dipasang selama pencarian dibuka.
export default function Pencarian({ produk, onTutup }: Props) {
  const router = useRouter();
  const [kata, setKata] = useState('');
  const [hasilTerbuka, setHasilTerbuka] = useState(true);
  const formCari = useRef<HTMLFormElement>(null);
  const inputCari = useRef<HTMLInputElement>(null);
  const daftarHasil = useRef<HTMLDivElement>(null);

  const kunci = kata.trim();
  const cocok = produk.filter((p) => cocokKata(p, kunci));
  const hasilTampil = kunci !== '' && hasilTerbuka;
  const urlHasil = `/katalog?q=${encodeURIComponent(kunci)}`;
  const infoCari = !hasilTampil ? '' : cocok.length ? `${cocok.length} produk cocok` : 'Tidak ada produk yang cocok';

  useEffect(() => inputCari.current?.focus(), []);

  // Escape pertama menutup hasil, Escape kedua menutup pencarian. Klik di luar langsung menutup.
  useEffect(() => {
    const tekan = (e: globalThis.KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (!hasilTampil) return onTutup(true);
      setHasilTerbuka(false);
      inputCari.current?.focus();
    };
    const klik = (e: MouseEvent) => {
      if (!formCari.current?.contains(e.target as Node)) onTutup(false);
    };
    document.addEventListener('keydown', tekan);
    document.addEventListener('mousedown', klik);
    return () => {
      document.removeEventListener('keydown', tekan);
      document.removeEventListener('mousedown', klik);
    };
  }, [hasilTampil, onTutup]);

  // Panah atas/bawah berpindah antara kolom input dan tautan hasil
  function pindahFokus(e: KeyboardEvent) {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const urutan = [inputCari.current, ...(daftarHasil.current?.querySelectorAll('a') ?? [])];
    const posisi = urutan.findIndex((x) => x === document.activeElement);
    if (posisi === -1) return;
    const tujuan = urutan[posisi + (e.key === 'ArrowDown' ? 1 : -1)];
    if (tujuan || posisi > 0) e.preventDefault();
    tujuan?.focus();
  }

  return (
    <form
      id="form-cari"
      ref={formCari}
      role="search"
      autoComplete="off"
      onSubmit={(e) => {
        e.preventDefault();
        if (!kunci) return;
        router.push(urlHasil);
        onTutup(false);
      }}
      onKeyDown={pindahFokus}
      className="relative flex min-w-0 flex-1 items-center gap-2"
    >
      <label htmlFor="cari-atas" className="absolute left-4">
        <Ikon nama="cari" />
        <span className="sr-only">Cari produk</span>
      </label>
      <input
        ref={inputCari}
        id="cari-atas"
        type="search"
        name="q"
        value={kata}
        onChange={(e) => { setKata(e.target.value); setHasilTerbuka(true); }}
        placeholder="Cari kaus kaki, sarung tangan"
        aria-describedby="info-cari"
        className="h-11 min-w-0 flex-1 rounded-full border border-field bg-white pr-4 pl-11 text-[16px] placeholder:text-redup focus:border-ink focus:outline-1 focus:outline-offset-0 focus:outline-ink [&::-webkit-search-cancel-button]:hidden"
      />
      <button type="button" onClick={() => onTutup(true)} aria-label="Tutup pencarian" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full hover:bg-abu active:bg-line">
        <Ikon nama="tutup" ukuran={20} />
      </button>
      <p id="info-cari" className="sr-only" aria-live="polite">{infoCari}</p>

      {hasilTampil && (
        <div ref={daftarHasil} className="absolute top-full right-0 left-0 mt-2.5 max-h-[min(70vh,520px)] overflow-y-auto border border-line bg-white text-ink shadow-[0_16px_32px_-12px_rgba(26,26,26,.25)] sm:right-auto sm:w-[min(560px,100%)]">
          {cocok.length > 0 ? (
            <>
              <ul className="py-1">
                {cocok.slice(0, 5).map((p) => (
                  <li key={p.id}>
                    <Link href={`/produk/${p.id}`} onClick={() => onTutup(false)} className="flex items-center gap-3 px-3 py-2 hover:bg-abu focus:bg-abu active:bg-line">
                      <span className="relative h-12 w-12 shrink-0 overflow-hidden bg-abu">
                        <FotoProduk src={p.gambar} alt="" sizes="48px" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate">{p.nama}</span>
                        <span className="block text-[13px] text-redup">{p.kategori.nama}</span>
                      </span>
                      <span className="shrink-0 text-[15px]">{rupiah(p.harga)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={urlHasil} onClick={() => onTutup(false)} className="flex min-h-12 items-center border-t border-line px-3 text-[15px] underline underline-offset-4 hover:no-underline focus:bg-abu">
                Lihat semua hasil ({cocok.length})
              </Link>
            </>
          ) : (
            <div className="p-4 text-[15px]">
              <p>Belum ada produk yang cocok dengan “{kunci}”. Coba kata lain.</p>
              <Link href="/katalog" onClick={() => onTutup(false)} className="inline-flex min-h-11 items-center underline underline-offset-4 hover:no-underline">
                Lihat semua produk
              </Link>
            </div>
          )}
        </div>
      )}
    </form>
  );
}
