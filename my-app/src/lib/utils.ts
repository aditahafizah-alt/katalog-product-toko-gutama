import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Menggabungkan kelas Tailwind. Yang ditulis belakangan menang. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
