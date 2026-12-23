import type { MetadataRoute } from "next";
import AppInfo from "@/lib/web-meta";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = AppInfo.mainUrl;
  return [
    { url: base, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${base}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/disclaimer`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
  ];
}
