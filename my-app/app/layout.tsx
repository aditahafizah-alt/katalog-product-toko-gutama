import type { Metadata } from 'next';
import { Archivo, Figtree } from 'next/font/google';
import './globals.css';

// Archivo: grotesk yang jelas di ukuran kecil. Sumbu lebar (wdth) dipakai untuk harga dan menu yang dirapatkan.
const archivo = Archivo({ subsets: ['latin'], axes: ['wdth'], variable: '--font-utama' });
// Huruf halaman admin. Tanpa preload, jadi pembeli tidak ikut mengunduhnya.
const figtree = Figtree({ subsets: ['latin'], variable: '--font-admin', preload: false });

export const metadata: Metadata = {
  title: { default: 'Gutama · Kaus kaki, sarung tangan, tali sepatu', template: '%s · Gutama' },
  description: 'Kaus kaki sekolah, olahraga, muslimah, anak, sarung tangan, dan tali sepatu. Pesan langsung ke admin lewat WhatsApp.',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="id" className={`${archivo.variable} ${figtree.variable}`}>
      <head>
        <meta name="google-site-verification" content="ezADnXlu74qOt3LVyEBJk0Kuj_0S6ai2CI4bH43j9Y4" />
      </head>
      <body className="flex min-h-dvh flex-col bg-white font-sans text-[15px] text-ink antialiased max-lg:has-data-bar-pesan:pb-[73px]">{children}</body>
    </html>
  );
}
