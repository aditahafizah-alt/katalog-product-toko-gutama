import { bacaFoto } from '@/src/lib/foto';

export async function GET(_req: Request, { params }: RouteContext<'/gambar/unggahan/[nama]'>) {
  const foto = await bacaFoto((await params).nama);
  if (!foto) return new Response('Foto tidak ditemukan', { status: 404 });
  return new Response(new Uint8Array(foto), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable', // foto pengganti selalu bernama baru
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
