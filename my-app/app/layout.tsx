import type { Metadata } from 'next';
import { Inter, Montserrat } from 'next/font/google';
import './globals.css';

// Montserrat untuk judul, Inter untuk teks. Montserrat lebar dan geometris, Inter netral dan rapat,
// jadi keduanya jelas berbeda. Dipakai di toko dan admin supaya terasa satu merek.
const inter = Inter({ subsets: ['latin'], variable: '--font-utama' });
const montserrat = Montserrat({ subsets: ['latin'], variable: '--font-judul-asli' });

export const metadata: Metadata = {
  title: { default: 'Gutama · Kaus kaki, sarung tangan, tali sepatu', template: '%s · Gutama' },
  description: 'Kaus kaki sekolah, olahraga, muslimah, anak, sarung tangan, dan tali sepatu. Pesan langsung ke admin lewat WhatsApp.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="id" className={`${inter.variable} ${montserrat.variable}`}>
      <head>
        <meta name="google-site-verification" content="ezADnXlu74qOt3LVyEBJk0Kuj_0S6ai2CI4bH43j9Y4" />
      </head>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-[15px] text-ink antialiased max-lg:has-data-bar-pesan:pb-[73px]">{children}</body>
    </html>
  );
}
