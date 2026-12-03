'use client';
import { useActionState } from 'react';
import { login } from '@/app/admin/aksi';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Label } from '@/src/components/ui/label';
import IsianSandi from './IsianSandi';

export default function FormLogin() {
  const [hasil, aksi, memproses] = useActionState(login, null);
  return (
    <form action={aksi} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Nama pengguna atau email</Label>
        <Input id="email" name="email" autoComplete="username" autoCapitalize="none" spellCheck={false} required maxLength={50} defaultValue={hasil?.email} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="sandi">Kata sandi</Label>
        <IsianSandi id="sandi" name="sandi" autoComplete="current-password" required />
      </div>
      <p role="alert" className="text-sm font-medium text-destructive empty:hidden">{!memproses && hasil?.pesan}</p>
      <Button type="submit" disabled={memproses} className="mt-2 h-11">{memproses ? 'Memeriksa…' : 'Login'}</Button>
    </form>
  );
}
