import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  turbopack: {
    root: __dirname,
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
  async redirects() {
    return [
      // Un seul domaine canonique : atriasolutionsparis.com -> www.atriasolutionsparis.com
      {
        source: "/:path*",
        has: [{ type: "host", value: "atriasolutionsparis.com" }],
        destination: "https://www.atriasolutionsparis.com/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
