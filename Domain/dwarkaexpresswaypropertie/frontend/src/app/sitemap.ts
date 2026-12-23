import type { MetadataRoute } from "next";
import { fetchSearch, inScope } from "@/lib/api";
import { site, siteUrl } from "@/lib/site";

export const dynamic = "force-static";

const STATIC_PATHS = ["", "projects/", "about/", "contact/", "privacy/", "disclaimer/"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = STATIC_PATHS.map((p) => ({
    url: siteUrl(p),
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.7,
  }));

  try {
    const slugs = new Set<string>();
    for (let page = 1; page <= 30; page++) {
      const res = await fetchSearch({ page, per_page: 100 });
      const items = (res.data || []).filter(inScope);
      items.forEach((p) => p.slug && slugs.add(p.slug));
      if (!res.hasNextPage || items.length === 0) break;
    }
    slugs.forEach((slug) => {
      entries.push({
        url: siteUrl(`projects/${slug}/`),
        changeFrequency: "weekly",
        priority: 0.8,
      });
    });
  } catch {
    // API unreachable at build time — static routes still listed.
  }
  return entries;
}
