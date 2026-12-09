import { Check, LoaderCircle } from 'lucide-react';
import type { FormEvent, ReactNode, Ref } from 'react';
import { Button } from '@/src/components/ui/button';

type Props = { form: Ref<HTMLFormElement>; kirim: (e: FormEvent<HTMLFormElement>) => void; label: string; menyimpan: boolean; pesan: string; children: ReactNode };

/** Formulir yang langsung tampil di halaman: data toko dan akun */
export default function IsiPengaturan({ form, kirim, label, menyimpan, pesan, children }: Props) {
  return (
    <form ref={form} onSubmit={kirim} noValidate className="space-y-6">
      {children}
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={menyimpan} className="h-11 px-6">{menyimpan ? <><LoaderCircle className="animate-spin" />Menyimpan…</> : <><Check />{label}</>}</Button>
        <p role="alert" className="text-sm font-medium text-destructive empty:hidden">{pesan}</p>
      </div>
    </form>
  );
}
