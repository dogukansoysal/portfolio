import type { NextConfig } from 'next';

const nextConfig: NextConfig =
  process.env.GITHUB_PAGES === 'true'
    ? {
        output: 'export',
        // This page uses anchor links. Avoid Vinext beta's basePath prerender
        // mismatch while keeping scripts, fonts and public assets prefixed.
        assetPrefix: process.env.NEXT_PUBLIC_BASE_PATH ?? '/portfolio',
        // true makes the export prerender of /mobile fail with a 308 (Vinext beta).
        trailingSlash: false,
        images: { unoptimized: true },
      }
    : {};

export default nextConfig;
