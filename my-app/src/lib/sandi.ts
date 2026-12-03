// Kata sandi disimpan sebagai hash scrypt: "garam.hash". Sandi aslinya tidak pernah disimpan.
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const hitung = promisify(scrypt) as (sandi: string, garam: string, panjang: number) => Promise<Buffer>;

export async function acakSandi(sandi: string): Promise<string> {
  const garam = randomBytes(16).toString('hex');
  return `${garam}.${(await hitung(sandi, garam, 64)).toString('hex')}`;
}

export async function cocokSandi(sandi: string, tersimpan: string): Promise<boolean> {
  const [garam, hash = ''] = tersimpan.split('.');
  const asli = Buffer.from(hash, 'hex');
  const masukan = await hitung(sandi, garam, 64);
  return asli.length === masukan.length && timingSafeEqual(asli, masukan);
}
