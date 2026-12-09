'use client';
import { ArrowRight, LockKeyhole, UserRound } from 'lucide-react';
import { useActionState } from 'react';
import { login } from '@/app/admin/aksi';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import IsianSandi from './IsianSandi';

const ISIAN = 'h-12 rounded-xl bg-white ps-11 text-[15px] md:text-[15px] transition-[border-color,box-shadow] hover:border-ink/50 focus-visible:ring-4 focus-visible:ring-ink/10';
const IKON = 'pointer-events-none absolute inset-s-4 top-1/2 size-[18px] -translate-y-1/2 text-redup';

export default function FormLogin() {
  const [hasil, aksi, memproses] = useActionState(login, null);
  return (
    <form action={aksi} className="grid gap-5 pendek:gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Nama pengguna atau email</Label>
        <div className="relative">
          <UserRound aria-hidden="true" className={IKON} />
          <Input id="email" name="email" autoComplete="username" autoCapitalize="none" spellCheck={false} required maxLength={50} defaultValue={hasil?.email} className={ISIAN} />
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="sandi">Kata sandi</Label>
        <div className="relative">
          <LockKeyhole aria-hidden="true" className={`${IKON} z-10`} />
          <IsianSandi id="sandi" name="sandi" autoComplete="current-password" required className={ISIAN} />
        </div>
      </div>
      <p role="alert" className="text-sm font-medium text-destructive empty:hidden">{!memproses && hasil?.pesan}</p>
      <Button type="submit" disabled={memproses} className="group mt-2 h-12 rounded-xl text-[15px] shadow-[0_1px_2px_rgb(0_0_0/.2),inset_0_1px_0_rgb(255_255_255/.12)] hover:bg-ink/85">
        {memproses ? 'Memeriksa…' : <>Masuk<ArrowRight aria-hidden="true" className="transition-transform group-hover:translate-x-0.5" /></>}
      </Button>
    </form>
  );
}
