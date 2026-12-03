import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Foto produk paling besar 10 MB (src/lib/isian.ts) ditambah isian formulir
    serverActions: { bodySizeLimit: "11mb" },
  },
  images: {
    // Foto di public/gambar yang ditimpa dengan file baru tampil setelah 1 menit (bawaan Next.js: 4 jam)
    minimumCacheTTL: 60,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
