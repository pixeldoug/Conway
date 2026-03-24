import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { hostname: "cdn2.suno.ai" },
      { hostname: "cdn1.suno.ai" },
    ],
  },
};

export default nextConfig;
