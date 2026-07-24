import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Placeholder photography is hotlinked from Unsplash's CDN during
    // development. Swap for owned assets (or keep and audit licensing)
    // before launch.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
