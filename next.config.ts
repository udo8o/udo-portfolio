import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/webp"],
    deviceSizes: [640, 750, 828, 900, 1080, 1200, 1600, 2000],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
  async redirects() {
    return [
      {
        source: "/projects/infinite-realms",
        destination: "/projects/before-you-see-us",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
