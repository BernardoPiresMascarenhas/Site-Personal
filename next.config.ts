import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // As fotos são pré-otimizadas por `npm run images` (AVIF/WebP em /public/img) e servidas
    // como arquivos estáticos. Desligar o otimizador garante zero transformações na Vercel.
    unoptimized: true,
  },
  async headers() {
    return [
      {
        // Nomes de arquivo incluem hash do conteúdo → podem ser cacheados para sempre.
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  poweredByHeader: false,
  turbopack: { root: process.cwd() },
};

export default nextConfig;
