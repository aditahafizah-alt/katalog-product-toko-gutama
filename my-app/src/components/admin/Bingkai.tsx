'use client';
import { useLayoutEffect, type ReactNode } from 'react';
import { TooltipProvider } from '@/src/components/ui/tooltip';

/** Pembungkus semua halaman admin dan login */
export default function Bingkai({ children }: { children: ReactNode }) {
  // Menu, dialog, dan panel dirender langsung di body, jadi <html> juga memerlukan kelasnya. Dilepas saat pindah ke toko.
  useLayoutEffect(() => {
    document.documentElement.classList.add('admin');
    return () => document.documentElement.classList.remove('admin');
  }, []);
  return <div className="admin flex flex-1 flex-col bg-latar text-ink"><TooltipProvider>{children}</TooltipProvider></div>;
}
