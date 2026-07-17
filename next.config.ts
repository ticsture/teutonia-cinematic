import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async headers() {
    const mediaCache = [
      {
        key: "Cache-Control",
        value: "public, max-age=3600, s-maxage=31536000, stale-while-revalidate=86400",
      },
    ];
    return [
      { source: "/cinematic-sequence/:path*", headers: mediaCache },
      { source: "/cinematic-source-frames/:path*", headers: mediaCache },
    ];
  },
};

export default nextConfig;
