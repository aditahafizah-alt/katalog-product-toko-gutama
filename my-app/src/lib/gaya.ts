// Kelas Tailwind yang dipakai di beberapa halaman
export const WRAP = 'mx-auto w-full max-w-[1224px] px-4 sm:px-6';
export const BTN = 'inline-flex items-center justify-center gap-2 rounded-full text-center text-[15px] transition-colors';
export const BTN_UTAMA = `${BTN} bg-biru font-semibold text-white hover:bg-biru-tua active:bg-ink`;
export const BTN_GARIS = `${BTN} border border-ink hover:bg-ink hover:text-white active:bg-body`;
export const TAUTAN = 'inline-flex min-h-11 items-center text-biru underline-offset-4 hover:underline active:text-ink';
export const JUDUL_BAGIAN = 'text-[22px] leading-tight sm:text-[26px]';
/** Foto berdempetan dengan sela 1px, 2 kolom di ponsel dan 4 di layar lebar */
export const GRID_PRODUK = 'grid grid-cols-2 gap-x-px gap-y-9 md:grid-cols-4 md:gap-y-14';
