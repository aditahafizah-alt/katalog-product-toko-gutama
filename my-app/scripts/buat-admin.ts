// Membuat akun admin, atau mengganti kata sandinya kalau nama pengguna atau emailnya sudah terdaftar.
// Jalankan: npm run admin:buat
import 'dotenv/config';
import { randomBytes } from 'node:crypto';
import { appendFileSync } from 'node:fs';
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import { eq } from 'drizzle-orm';
import { db } from '../src/db';
import { pengguna } from '../src/db/schema';
import { acakSandi } from '../src/lib/sandi';

let sembunyikan = false;
const layar = new Writable({
  write(teks, _enc, selesai) {
    if (!sembunyikan) process.stdout.write(teks);
    selesai();
  },
});
const rl = createInterface({ input: process.stdin, output: layar, terminal: process.stdin.isTTY });
const baris = rl[Symbol.asyncIterator]();

async function tanya(teks: string, rahasia = false): Promise<string> {
  rl.setPrompt(teks);
  rl.prompt();
  sembunyikan = rahasia;
  const { value, done } = await baris.next();
  sembunyikan = false;
  if (rahasia) process.stdout.write('\n');
  if (done) throw new Error('Dibatalkan.');
  return value;
}

async function main() {
  const email = (await tanya('Nama pengguna atau email: ')).trim().toLowerCase();
  if (!/^\S{3,50}$/.test(email)) throw new Error('Isi 3 sampai 50 huruf tanpa spasi.');
  const [lama] = await db.select().from(pengguna).where(eq(pengguna.email, email));
  if (lama) console.log(`${email} sudah terdaftar. Kata sandinya akan diganti.`);

  const nama = lama ? lama.nama : (await tanya('Nama: ')).trim();
  if (!nama || nama.length > 65) throw new Error('Nama wajib diisi (paling panjang 65 huruf).');
  const sandi = await tanya('Kata sandi (minimal 8 huruf, tidak terlihat saat diketik): ', true);
  if (sandi.length < 8 || sandi.length > 200) throw new Error('Kata sandi minimal 8 dan paling panjang 200 huruf.');
  if (sandi !== (await tanya('Ulangi kata sandi: ', true))) throw new Error('Kedua kata sandi tidak sama.');

  const password = await acakSandi(sandi);
  if (lama) await db.update(pengguna).set({ password, role: 'admin' }).where(eq(pengguna.id, lama.id));
  else await db.insert(pengguna).values({ nama, email, password, noTelfon: '', alamat: '', role: 'admin' });

  // Kunci penanda tangan cookie, cukup dibuat sekali di setiap komputer
  if (!process.env.SESSION_SECRET) {
    appendFileSync('.env', `\nSESSION_SECRET="${randomBytes(32).toString('hex')}"\n`);
    console.log('SESSION_SECRET ditambahkan ke .env.');
  }
  console.log('Selesai. Login lewat /admin/login');
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => {
    rl.close();
    return db.$client.end();
  });
