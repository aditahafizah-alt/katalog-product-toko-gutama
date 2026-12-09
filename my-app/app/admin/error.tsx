'use client'; // Error boundary wajib Client Component
import { RotateCw } from 'lucide-react';

import { useEffect } from 'react';
import { Button } from '@/src/components/ui/button';

export default function GagalMemuat({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="m-auto flex max-w-md flex-col items-center gap-2 py-16 text-center">
      <h1 className="text-[28px] leading-tight">Halaman ini gagal dimuat</h1>
      <p className="text-body">Data tidak bisa diambil dari database. Pastikan server MySQL berjalan, lalu coba lagi.</p>
      <Button onClick={() => retry()} className="mt-4"><RotateCw />Muat ulang</Button>
    </div>
  );
}
