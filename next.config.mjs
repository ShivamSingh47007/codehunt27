// Two build modes:
//  * default (npm run dev / build / start): full Next.js server with API routes + MongoDB.
//  * static  (npm run build:static, STATIC_EXPORT=1): plain HTML/CSS/JS in ./out, deployable to
//    GitHub Pages or any static host. API routes are not available there; the UI degrades
//    gracefully (see src/lib/paths.js, unstop.js and ContactForm).

const isStatic = process.env.STATIC_EXPORT === '1';
// e.g. "/codehunt27" for https://<user>.github.io/codehunt27/ ; empty for a root/custom domain
const basePath = isStatic ? process.env.BASE_PATH || '' : '';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_EXPORT: isStatic ? '1' : '0',
  },
  ...(isStatic
    ? {
        output: 'export',
        trailingSlash: true,
        basePath: basePath || undefined,
        assetPrefix: basePath || undefined,
        images: { unoptimized: true },
      }
    : {
        images: {
          formats: ['image/avif', 'image/webp'],
          remotePatterns: [
            { protocol: 'https', hostname: 'upload.wikimedia.org' },
            { protocol: 'https', hostname: 'images.unsplash.com' },
            { protocol: 'https', hostname: 'images.pexels.com' },
          ],
        },
        async headers() {
          return [
            {
              // Video/GIF/image assets are immutable once downloaded; let browsers cache hard
              source: '/assets/:path*',
              headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
            },
            {
              // Allow byte-range requests so mobile Safari can stream the hero loop
              source: '/assets/video/:path*',
              headers: [
                { key: 'Accept-Ranges', value: 'bytes' },
                { key: 'Content-Type', value: 'video/mp4' },
              ],
            },
          ];
        },
      }),
};

export default nextConfig;
