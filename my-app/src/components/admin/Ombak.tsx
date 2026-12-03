import { useId } from 'react';

/** Lengkungan ungu di latar menu dan halaman login. Induknya wajib relative, isolate, dan overflow-hidden. */
export default function Ombak() {
  const id = useId(); // menu samping dan menu ponsel bisa ada bersamaan
  const a = `url(#${id}a)`;
  return (
    <svg aria-hidden="true" viewBox="0 0 256 1024" preserveAspectRatio="none" className="absolute inset-0 -z-10 size-full">
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="1" x2=".6" y2="0"><stop stopColor="#2a2a78" stopOpacity=".1" /><stop offset="1" stopColor="#4b42c4" /></linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="1" x2="1" y2="0"><stop stopColor="#4a37b8" /><stop offset="1" stopColor="#2b2a7a" stopOpacity=".5" /></linearGradient>
      </defs>
      <path d="M184 128c14-26 42-38 72-38v30c-22 14-48 16-72 8Z" fill={a} opacity=".7" />
      <path d="M0 760c44-8 66-34 100-66s86-56 156-42v374H0Z" fill={a} opacity=".5" />
      <path d="M0 900c20-110 120-210 256-224v348H0Z" fill={a} opacity=".6" />
      <path d="M0 958c40-24 92-22 134 2s82 22 122-14v78H0Z" fill={`url(#${id}b)`} />
    </svg>
  );
}
