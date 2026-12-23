import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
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
