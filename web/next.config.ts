import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // No `dangerouslyAllowSVG`: SVG posters are rendered with `unoptimized`
    // (see `src/lib/image.ts`) and served as static files, never through
    // `/_next/image`.
    contentSecurityPolicy:
      "default-src 'self'; script-src 'none'; sandbox;",
    qualities: [75],
  },
};

export default nextConfig;
