import { drizzle } from 'drizzle-orm/mysql2';
import { createPool, type QueryOptions } from 'mysql2/promise';
import { relations } from './relations';

// DATABASE_URL dibaca Next.js dari file .env
const pool = createPool(process.env.DATABASE_URL!);

// Drizzle sudah membaca kolom JSON (hasil with: {...}) sebagai utf8, tetapi mysql2 tetap menulis peringatan
// "JSON column ... is interpreted as BINARY" di setiap baris. Pembaca JSON bawaan mysql2 hasilnya sama tanpa peringatan.
const query = pool.query.bind(pool) as (opsi: QueryOptions, nilai?: unknown) => Promise<unknown>;
pool.query = ((opsi: QueryOptions, nilai?: unknown) => {
  const asli = opsi.typeCast;
  if (typeof asli !== 'function') return query(opsi, nilai);
  return query({ ...opsi, typeCast: (kolom, next) => (kolom.type === 'JSON' ? next() : asli(kolom, next)) }, nilai);
}) as typeof pool.query;

export const db = drizzle({ client: pool, relations });
