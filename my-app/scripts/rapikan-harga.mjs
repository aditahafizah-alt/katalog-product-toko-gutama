// Merapikan harga produk: harga yang tercatat dalam ribuan (contoh 15 = Rp15.000)
// diubah menjadi rupiah penuh (15000). Harga 0 dan harga yang sudah >= 1000 tidak disentuh.
//
// Lihat rencana perubahan saja:  node scripts/rapikan-harga.mjs
// Jalankan perubahan:            node scripts/rapikan-harga.mjs --jalankan
//
// Aman dijalankan ulang: setelah dirapikan, semua harga sudah >= 1000 sehingga tidak berubah lagi.
import 'dotenv/config';
import mysql from 'mysql2/promise';

const jalankan = process.argv.includes('--jalankan');
const conn = await mysql.createConnection({ uri: process.env.DATABASE_URL });

const [baris] = await conn.query(
  'SELECT id_produk, nama_produk, harga_produk FROM produk WHERE harga_produk > 0 AND harga_produk < 1000 ORDER BY id_produk'
);

if (baris.length === 0) {
  console.log('Tidak ada harga yang perlu dirapikan.');
} else {
  console.log(`${baris.length} produk akan diubah:`);
  for (const p of baris) {
    console.log(`  #${p.id_produk} ${p.nama_produk}: ${p.harga_produk} -> ${p.harga_produk * 1000}`);
  }
  if (jalankan) {
    const [hasil] = await conn.query(
      'UPDATE produk SET harga_produk = harga_produk * 1000 WHERE harga_produk > 0 AND harga_produk < 1000'
    );
    console.log(`Selesai: ${hasil.affectedRows} baris diubah.`);
  } else {
    console.log('\nBelum ada yang diubah. Tambahkan --jalankan untuk menerapkan.');
  }
}
await conn.end();
