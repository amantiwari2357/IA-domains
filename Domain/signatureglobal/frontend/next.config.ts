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
  output: "standalone",
  outputFileTracingRoot: path.join(__dirname, "../../.."),
  transpilePackages: [
    "@investoravenue/frontend-core",
    "@investoravenue/frontend-runtime",
    "@investoravenue/theme-catalog",
    "@investoravenue/theme-types",
  ],
  typescript: { ignoreBuildErrors: true },
  skipTrailingSlashRedirect: true,
  turbopack: {
    root: path.join(__dirname, "../../.."),
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ignored: ["**/node_modules/**", "**/.next/**", "**/.git/**"],
        aggregateTimeout: 300,
      };
    }
    return config;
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
        hostname: "d2dy9w7mmecm6m.cloudfront.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "hoabl-bucket.s3.ap-south-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.investorsavenue.co.in",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "investorsavenue-assets-prod.s3.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.s3.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.s3.us-east-1.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
    localPatterns: [
      {
        pathname: "/api/v1/media/file/**",
        search: "*",
      },
      {
        pathname: "/images/**",
        search: "",
      },
    ],
  },
};

export default nextConfig;
