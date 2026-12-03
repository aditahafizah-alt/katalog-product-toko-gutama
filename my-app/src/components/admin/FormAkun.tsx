'use client';
import { useState } from 'react';
import { toast } from 'sonner';
import { simpanAkun } from '@/app/admin/pengguna/aksi';
import { Input } from '@/src/components/ui/input';
import { periksaAkun } from '@/src/lib/formAkun';
import IsiPengaturan from './IsiPengaturan';
import { Kolom, useIsian, useKunciFormulir } from './Isian';
import IsianSandi from './IsianSandi';
import type { Akun } from './Kerangka';

export default function FormAkun({ akun }: { akun: Akun }) {
  const [tersimpan, setTersimpan] = useState(0);
  return <Formulir key={`${tersimpan} ${useKunciFormulir(akun)}`} akun={akun} selesai={() => setTersimpan((n) => n + 1)} />;
}

function Formulir({ akun, selesai }: { akun: Akun; selesai: () => void }) {
  const { form, galat, pesan, menyimpan, kirim, atribut } = useIsian({
    periksa: (data) => periksaAkun(data, akun.email),
    simpan: simpanAkun,
    selesai: () => { toast.success('Akun sudah disimpan'); selesai(); }, // isian sandinya dikosongkan lagi
  });
  return (
    <IsiPengaturan form={form} kirim={kirim} label="Simpan akun" menyimpan={menyimpan} pesan={pesan}>
      <Kolom untuk="nama" label="Nama" galat={galat.nama} ket="Tampil di menu admin, tidak terlihat oleh pembeli.">
        <Input {...atribut('nama')} required maxLength={65} autoComplete="name" defaultValue={akun.nama} />
      </Kolom>
      <Kolom untuk="email" label="Nama pengguna atau email" galat={galat.email} ket="Dipakai untuk login.">
        <Input {...atribut('email')} required maxLength={50} autoComplete="username" autoCapitalize="none" spellCheck={false} defaultValue={akun.email} />
      </Kolom>
      <Kolom untuk="sandiBaru" label="Kata sandi baru" galat={galat.sandiBaru} ket="Paling sedikit 8 huruf. Kosongkan kalau tidak diganti. Perangkat lain harus login lagi.">
        <IsianSandi {...atribut('sandiBaru')} autoComplete="new-password" />
      </Kolom>
      <Kolom untuk="ulangi" label="Ulangi kata sandi baru" galat={galat.ulangi}>
        <IsianSandi {...atribut('ulangi')} autoComplete="new-password" />
      </Kolom>
      <Kolom untuk="sandiLama" label="Kata sandi sekarang" galat={galat.sandiLama} ket="Wajib kalau mengganti nama pengguna atau kata sandi.">
        <IsianSandi {...atribut('sandiLama')} autoComplete="current-password" />
      </Kolom>
    </IsiPengaturan>
  );
}
