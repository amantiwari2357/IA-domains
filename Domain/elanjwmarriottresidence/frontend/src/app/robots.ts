import type { MetadataRoute } from "next";
import AppInfo from "@/lib/web-meta";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${AppInfo.mainUrl}/sitemap.xml`,
  };
}
