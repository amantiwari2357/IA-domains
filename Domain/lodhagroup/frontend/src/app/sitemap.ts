import type { MetadataRoute } from "next";
import { SITE_URL } from "@/site/api/env";
import { fetchPublishedTheme } from "@/site/lib/domain-theme";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL || "http://localhost:3013";
  const theme = await fetchPublishedTheme();
  const staticRoutes = ["", "/projects", "/about", "/contact", "/decoding-land"].map(
    (path) => ({
      url: `${base}${path || "/"}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    }),
  );
  const cms = (theme.pages || [])
    .filter((p) => p.enabled !== false && p.slug)
    .map((p) => ({
      url: `${base}/p/${p.slug}`,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: 0.5,
    }));
  return [...staticRoutes, ...cms];
}
