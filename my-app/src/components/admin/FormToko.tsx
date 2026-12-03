'use client';
import { toast } from 'sonner';
import { simpanToko } from '@/app/admin/toko/aksi';
import { Input } from '@/src/components/ui/input';
import { Textarea } from '@/src/components/ui/textarea';
import { linkPeta, linkWa } from '@/src/lib/format';
import { periksaToko } from '@/src/lib/formToko';
import IsiPengaturan from './IsiPengaturan';
import { Kolom, useIsian, useKunciFormulir } from './Isian';

type Props = { toko?: { nama: string; alamat: string; noTelfon: string } };
const TAUTAN = 'font-medium text-foreground underline underline-offset-4 max-md:inline-flex max-md:min-h-11 max-md:items-center';

export default function FormToko(props: Props) {
  return <Formulir key={useKunciFormulir(props.toko)} {...props} />;
}

function Formulir({ toko }: Props) {
  const { form, galat, pesan, menyimpan, kirim, atribut } = useIsian({ periksa: periksaToko, simpan: simpanToko, selesai: () => toast.success('Data toko sudah disimpan') });
  return (
    <IsiPengaturan form={form} kirim={kirim} label="Simpan data toko" menyimpan={menyimpan} pesan={pesan}>
      <Kolom untuk="nama" label="Nama toko" galat={galat.nama} ket="Tampil di bagian bawah toko.">
        <Input {...atribut('nama')} required maxLength={50} autoComplete="off" defaultValue={toko?.nama} />
      </Kolom>
      <Kolom untuk="noTelfon" label="Nomor WhatsApp" galat={galat.noTelfon} ket={<>Semua pesanan dikirim ke nomor ini. {toko && <a href={linkWa(toko.noTelfon)} target="_blank" rel="noreferrer" className={TAUTAN}>Coba buka WhatsApp</a>}</>}>
        <Input {...atribut('noTelfon')} type="tel" required maxLength={25} autoComplete="off" defaultValue={toko?.noTelfon} />
      </Kolom>
      <Kolom untuk="alamat" label="Alamat" galat={galat.alamat} ket={<>Dipakai untuk petunjuk arah pembeli. {toko && <a href={linkPeta(toko.alamat)} target="_blank" rel="noreferrer" className={TAUTAN}>Coba buka Google Maps</a>}</>}>
        <Textarea {...atribut('alamat')} rows={3} required maxLength={255} defaultValue={toko?.alamat} />
      </Kolom>
    </IsiPengaturan>
  );
}
