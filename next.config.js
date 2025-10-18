/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuración optimizada para Vercel
  images: {
    unoptimized: true
  },
  // Variables de entorno
  env: {
    VERCEL_ENV: process.env.VERCEL_ENV || 'development',
  }
}

module.exports = nextConfig
