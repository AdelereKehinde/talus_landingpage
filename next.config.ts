import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.openai.com",
        pathname: "/static-rsc-4/**",
        search: "?purpose=inline",
      },
    ],
  },
};

export default nextConfig;
