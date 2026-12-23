import type { NextConfig } from "next";
import path from "node:path";

const BASE_URL = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/+$/, "");
const INTERNAL_BASE_URL = (process.env.INTERNAL_API_URL ?? BASE_URL).replace(/\/+$/, "");
const parsedApiUrl = (() => {
  try {
    return new URL(BASE_URL);
  } catch {
    return null;
  }
})();
const apiHostname = parsedApiUrl?.hostname ?? "";
const apiProtocol = (parsedApiUrl?.protocol.replace(":", "") || "https") as
  | "http"
  | "https";

const nextConfig: NextConfig = {
  transpilePackages: ["@investoravenue/frontend-core", "@investoravenue/theme-types"],
  output: "standalone",
  skipTrailingSlashRedirect: true,
  turbopack: {
    root: path.resolve(__dirname, "../../.."),
  },
  experimental: {
    proxyClientMaxBodySize: "50mb",
  },
  async redirects() {
    return [
      { source: "/properties", destination: "/projects", permanent: false },
      { source: "/properties/:slug", destination: "/projects/:slug", permanent: false },
      { source: "/featured-properties/:slug", destination: "/projects/:slug", permanent: false },
      { source: "/exclusive-properties/:slug", destination: "/projects/:slug", permanent: false },
      { source: "/trending-properties/:slug", destination: "/projects/:slug", permanent: false },
      { source: "/search", destination: "/projects", permanent: false },
      { source: "/about-us", destination: "/about", permanent: false },
      { source: "/contact-us", destination: "/contact", permanent: false },
      { source: "/developers/:slug", destination: "/projects", permanent: false },
      { source: "/real-estate-in/:city", destination: "/projects", permanent: false },
      { source: "/real-estate-in/:city/:slug", destination: "/projects/:slug", permanent: false },
      { source: "/locality/:city/:locality", destination: "/projects", permanent: false },
      { source: "/budget/:city/:range", destination: "/projects", permanent: false },
    ];
  },
  async rewrites() {
    if (!INTERNAL_BASE_URL) return [];
    return [
      {
        source: "/api/:path*",
        destination: `${INTERNAL_BASE_URL}/api/:path*`,
      },
    ];
  },
  images: {
    remotePatterns: [
      ...(apiHostname
        ? [
            {
              protocol: apiProtocol,
              hostname: apiHostname,
              port: parsedApiUrl?.port || undefined,
              pathname: "/**" as const,
            },
          ]
        : []),
      {
        protocol: "https",
        hostname: "cdn.investorsavenue.co.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "api.investorsavenue.co.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "d2dy9w7mmecm6m.cloudfront.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.cloudfront.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "hoabl-bucket.s3.ap-south-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.amazonaws.com",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*.(svg|jpg|jpeg|png|webp|ico|woff|woff2)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=2592000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
