'use client';
import { Eye, EyeOff } from 'lucide-react';
import { useState, type ComponentProps } from 'react';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { cn } from '@/src/lib/utils';

/** Isian kata sandi dengan tombol untuk melihat ketikannya */
export default function IsianSandi(props: Omit<ComponentProps<typeof Input>, 'type'>) {
  const [terlihat, setTerlihat] = useState(false);
  return (
    <div className="relative">
      <Input {...props} type={terlihat ? 'text' : 'password'} maxLength={200} className={cn(props.className, 'pe-11')} />
      <Button type="button" size="icon" variant="ghost" onClick={() => setTerlihat(!terlihat)} aria-label={terlihat ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'} className="absolute inset-e-1 top-1/2 size-7 -translate-y-1/2 text-muted-foreground max-md:inset-e-0">{terlihat ? <Eye /> : <EyeOff />}</Button>
    </div>
  );
}
