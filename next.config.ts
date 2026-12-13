// next.config.ts :
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export", // statis penuh: tanpa server, tanpa API route
  poweredByHeader: false,
  reactStrictMode: true,
  images: { unoptimized: true }, // export statis tidak punya image optimizer; aset sudah diperkecil manual
  experimental: {
    agentFeedback: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
