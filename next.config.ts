import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Team portraits are placeholder avatars; next/image resizes and serves
    // them as AVIF/WebP at the size each card actually needs.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{ protocol: "https", hostname: "i.pravatar.cc" }],
  },
};

export default nextConfig;
