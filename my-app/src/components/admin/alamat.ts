'use client';
import { usePathname, useSearchParams } from 'next/navigation';
import { useState } from 'react';

type Perubahan = Record<string, string | null>;

// history dipakai langsung (bukan router), jadi server tidak diminta merender ulang halaman yang sama
function ganti(alamat: string, perubahan: Perubahan, cara: 'pushState' | 'replaceState') {
  const query = new URLSearchParams(window.location.search);
  for (const [nama, nilai] of Object.entries(perubahan)) {
    if (nilai === null) query.delete(nama);
    else query.set(nama, nilai);
  }
  const teks = query.toString().replaceAll('%2C', ',');
  window.history[cara](null, '', teks ? `${alamat}?${teks}` : alamat);
}

export function useAlamatTabel() {
  const alamat = usePathname();
  const query = useSearchParams();
  return {
    baca: (nama: string) => query.get(nama),
    tulis: (perubahan: Perubahan) => ganti(alamat, perubahan, 'replaceState'),
  };
}

/**
 * Formulir yang dibuka lewat alamat: ?ubah=baru atau ?ubah=12. Tombol kembali di browser menutupnya,
 * dan pencarian cepat atau ringkasan bisa menautkan langsung ke sana.
 */
export function useFormulir<T extends { id: number }>(data: T[], nama = 'ubah') {
  const alamat = usePathname();
  const nilai = useSearchParams().get(nama);
  const baru = nilai === 'baru';
  const dipilih = baru ? null : data.find((d) => String(d.id) === nilai);
  const buka = baru || Boolean(dipilih);

  // Isi terakhir tetap ditampilkan selama panelnya bergeser keluar
  const [akhir, setAkhir] = useState<T | null>(dipilih ?? null);
  if (buka && akhir !== dipilih) setAkhir(dipilih ?? null);

  return {
    buka,
    /** null = data baru */
    isi: buka ? (dipilih ?? null) : akhir,
    bukaFormulir: (id: number | 'baru') => ganti(alamat, { [nama]: String(id) }, 'pushState'),
    tutup: () => ganti(alamat, { [nama]: null }, 'replaceState'),
  };
}
