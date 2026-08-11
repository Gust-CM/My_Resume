/**
 * Next.js configuration.
 * - React strict mode enabled for cleaner dev diagnostics.
 * - Image optimization enabled with remote patterns reserved for future CMS use.
 * - SWC minification by default in Next 14.
 * - Experimental features enabled for package import optimization.
 */
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' }
    ]
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'framer-motion']
  }
}

module.exports = nextConfig
