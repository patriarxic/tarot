import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: "/:locale(en|el)",
        destination: "/",
      },
      {
        source: "/:locale(en|el)/thank-you",
        destination: "/",
      },
      {
        source: "/thank-you",
        destination: "/",
      },
    ];
  },
};

export default nextConfig;
