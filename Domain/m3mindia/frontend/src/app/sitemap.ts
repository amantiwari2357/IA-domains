import type { MetadataRoute } from "next";
import AppInfo from "@/utils/web-meta";
import { API_BASE_URL } from "@/site/api/env";
import { API_ENDPOINTS } from "@/site/conatant";

export const revalidate = 3600;

const SITEMAP_PROJECT_PAGE_SIZE = 100;
const SITEMAP_PROJECT_MAX_PAGES = 20;

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

const STATIC_ROUTES: Array<[string, ChangeFrequency, number]> = [
  ["/", "daily", 1],
  ["/projects", "daily", 0.9],
  ["/about", "monthly", 0.6],
  ["/contact", "yearly", 0.6],
  ["/decoding-land", "monthly", 0.6],
  ["/privacy-policy", "yearly", 0.2],
  ["/terms-and-conditions", "yearly", 0.2],
  ["/disclaimer", "yearly", 0.2],
];

function absoluteUrl(path: string): string {
  return `${AppInfo.mainUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

function pickProjectSlug(row: Record<string, unknown>): string {
  const id = row.id;
  if (typeof id === "string" && id.trim()) return id.trim();
  const slug = row.slug;
  if (typeof slug === "string" && slug.trim()) return slug.trim();
  return "";
}

function isM3MProject(row: Record<string, unknown>): boolean {
  const t = String(row.title || row.name || "").toLowerCase();
  const slug = String(row.slug || "").toLowerCase();
  const dev =
    typeof row.developer === "object" && row.developer !== null
      ? String((row.developer as Record<string, unknown>).brand_name || "").toLowerCase()
      : String(row.developer || row.developer_name || "").toLowerCase();

  return (
    t.includes("m3m") ||
    slug.includes("m3m") ||
    dev.includes("m3m") ||
    t === "nagpur marina" ||
    t === "premium varanasi"
  );
}

async function fetchProjectSlugs(): Promise<string[]> {
  const base = API_BASE_URL.replace(/\/+$/, "");
  const slugs: string[] = [];

  for (let page = 1; page <= SITEMAP_PROJECT_MAX_PAGES; page += 1) {
    let payload: { data?: unknown; hasNextPage?: boolean };
    try {
      const res = await fetch(
        `${base}${API_ENDPOINTS.propertyLists}?page=${page}&page_size=${SITEMAP_PROJECT_PAGE_SIZE}&domain=m3mindia`,
        {
          headers: {
            "Accept": "application/json",
            "X-Domain": "m3mindia",
          },
          next: { revalidate },
        },
      );
      if (!res.ok) break;
      payload = await res.json();
    } catch {
      break;
    }

    const rows = Array.isArray(payload?.data) ? payload.data : [];
    for (const row of rows) {
      if (row && typeof row === "object") {
        const r = row as Record<string, unknown>;
        if (isM3MProject(r)) {
          const slug = pickProjectSlug(r);
          if (slug) slugs.push(slug);
        }
      }
    }
    if (rows.length === 0 || !payload?.hasNextPage) break;
  }

  return [...new Set(slugs)];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const entries: MetadataRoute.Sitemap = STATIC_ROUTES.map(
    ([path, changeFrequency, priority]) => ({
      url: absoluteUrl(path),
      lastModified,
      changeFrequency,
      priority,
    }),
  );

  for (const slug of await fetchProjectSlugs()) {
    entries.push({
      url: absoluteUrl(`/projects/${encodeURIComponent(slug)}`),
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    });
  }

  return entries;
}
