import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Static export for low-RAM multi-domain nginx host; override with STANDALONE=1 for node.
  output: process.env.STANDALONE === "1" ? "standalone" : "export",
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
};

export default nextConfig;
