import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  // Para GitHub Pages con un repositorio específico, descomenta y ajusta la siguiente línea:
  // basePath: '/nombre-de-tu-repositorio',
  // assetPrefix: '/nombre-de-tu-repositorio/',
};

export default nextConfig;
