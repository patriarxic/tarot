import type { NextConfig } from "next";

const ROBOTS_HEADER =
  "noindex, nofollow, noarchive, nosnippet, noimageindex, nocache, noai, noimageai";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: ROBOTS_HEADER,
          },
        ],
      },
    ];
  },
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
