'use client';
import { Check, LoaderCircle, Trash2 } from 'lucide-react';
import { useRef, type FormEvent, type ReactNode, type Ref } from 'react';
import { Button } from '@/src/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/src/components/ui/dialog';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetFooter, SheetHeader, SheetTitle } from '@/src/components/ui/sheet';
import { cn } from '@/src/lib/utils';

type PropsWadah = { buka: boolean; tutup: () => void; judul: string; ket: string; className?: string; children: ReactNode };

/** Setelah ditutup, fokus kembali ke yang membukanya. Radix hanya melakukannya untuk tombol Trigger miliknya. */
export function useKembaliFokus() {
  const pembuka = useRef<Element | null>(null);
  return {
    onOpenAutoFocus: () => { pembuka.current = document.activeElement; },
    onCloseAutoFocus: (e: Event) => {
      e.preventDefault();
      if (pembuka.current instanceof HTMLElement) pembuka.current.focus({ preventScroll: true });
    },
  };
}

/** Begitu ada isian yang diubah, klik di luar formulir tidak lagi menutupnya, supaya ketikan tidak hilang */
function useJagaIsian() {
  const diubah = useRef(false);
  const kembali = useKembaliFokus();
  return {
    ...kembali,
    onOpenAutoFocus: () => { diubah.current = false; kembali.onOpenAutoFocus(); },
    onInput: () => { diubah.current = true; },
    onInteractOutside: (e: Event) => { if (diubah.current) e.preventDefault(); },
  };
}

/** Formulir di panel yang bergeser dari kanan. Untuk data dengan banyak isian. */
export function LaciForm({ buka, tutup, judul, ket, className, children }: PropsWadah) {
  const jaga = useJagaIsian();
  return (
    <Sheet open={buka} onOpenChange={(b) => { if (!b) tutup(); }}>
      <SheetContent {...jaga} className={cn('gap-0 max-sm:w-full', className)}>
        <SheetHeader className="px-6 pe-14 pt-6 text-start"><SheetTitle className="text-[22px] leading-tight font-bold">{judul}</SheetTitle><SheetDescription>{ket}</SheetDescription></SheetHeader>
        {children}
      </SheetContent>
    </Sheet>
  );
}

/** Formulir di jendela tengah. Untuk data dengan sedikit isian. */
export function JendelaForm({ buka, tutup, judul, ket, className, children }: PropsWadah) {
  const jaga = useJagaIsian();
  return (
    <Dialog open={buka} onOpenChange={(b) => { if (!b) tutup(); }}>
      <DialogContent {...jaga} className={cn('max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-lg', className)}>
        <DialogHeader className="text-start"><DialogTitle className="text-[22px] leading-tight font-bold">{judul}</DialogTitle><DialogDescription>{ket}</DialogDescription></DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  );
}

type PropsIsi = {
  form: Ref<HTMLFormElement>;
  kirim: (e: FormEvent<HTMLFormElement>) => void;
  label: string;
  menyimpan: boolean;
  pesan: string;
  /** Tombol Hapus di kaki formulir, untuk data yang sudah ada */
  hapus?: () => void;
  children: ReactNode;
};

const Pesan = ({ pesan }: { pesan: string }) => <p role="alert" className="text-sm font-medium text-destructive empty:hidden">{pesan}</p>;

export function IsiLaci({ form, kirim, label, menyimpan, pesan, hapus, children }: PropsIsi) {
  return (
    <form ref={form} onSubmit={kirim} noValidate className="flex min-h-0 flex-1 flex-col">
      <div className="flex-1 space-y-6 overflow-y-auto px-6 py-3">{children}</div>
      <SheetFooter className="border-t border-line px-6">
        <Pesan pesan={pesan} />
        <div className="flex items-center gap-2">
          {hapus && <Button type="button" variant="ghost" onClick={hapus} className="-ms-3 h-11 px-3 text-destructive hover:text-destructive"><Trash2 />Hapus</Button>}
          <SheetClose asChild><Button type="button" variant="ghost" className="ms-auto h-11 max-[359px]:hidden">Batal</Button></SheetClose>
          <Button type="submit" disabled={menyimpan} className="h-11 px-6 max-[359px]:ms-auto">{menyimpan ? <><LoaderCircle className="animate-spin" />Menyimpan…</> : <><Check />{label}</>}</Button>
        </div>
      </SheetFooter>
    </form>
  );
}

export function IsiJendela({ form, kirim, label, menyimpan, pesan, children }: PropsIsi) {
  return (
    <form ref={form} onSubmit={kirim} noValidate className="grid gap-6">
      {children}
      <Pesan pesan={pesan} />
      <DialogFooter>
        <DialogClose asChild><Button type="button" variant="outline">Batal</Button></DialogClose>
        <Button type="submit" disabled={menyimpan}>{menyimpan ? <><LoaderCircle className="animate-spin" />Menyimpan…</> : <><Check />{label}</>}</Button>
      </DialogFooter>
    </form>
  );
}
