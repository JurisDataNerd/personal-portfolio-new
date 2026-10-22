import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "fauzanarisanto.vercel.app",
          },
        ],
        destination: "https://www.fauzanarisanto.my.id/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "fauzanarisanto.my.id",
          },
        ],
        destination: "https://www.fauzanarisanto.my.id/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
