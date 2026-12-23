import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Static export served by nginx; no Node process required.
  output: "export",
  turbopack: {
    root: path.resolve(__dirname, "../../.."),
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
      { protocol: "https", hostname: "cdn.investorsavenue.co.in", pathname: "/**" },
    ],
  },
  trailingSlash: true,
};

export default nextConfig;
