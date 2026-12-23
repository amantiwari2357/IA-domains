import { site } from "./site";

export type ProjectListItem = {
  id?: string | number;
  property_id?: string;
  slug?: string;
  project_name?: string;
  title?: string;
  city?: string;
  city_slug?: string;
  state?: string;
  sector?: string;
  locality?: string;
  corridor?: string;
  corridor_slug?: string;
  main_image?: string;
  property_images?: Array<{ image?: string; is_primary?: boolean; order?: number }>;
  developer_brand_name?: string;
  developer_name?: string;
  developer_slug?: string;
  developer_logo?: string;
  description?: string;
  configuration?: string;
  property_type?: string;
  property_subtype?: string;
  project_status?: string;
  possession_date?: string;
  posession?: string;
  area?: string;
  carpet_area?: string | number;
  built_up_area?: string | number;
  super_area?: string | number;
  plot_area?: string | number;
  plot_area_unit?: string;
  asking_price?: string;
  price_range?: string;
  min_price?: string;
  max_price?: string;
  price_per_sqft?: string;
  listing_type?: string;
  is_rera_approved?: boolean;
  rera_registration_no?: string;
  is_featured?: boolean;
  is_trending?: boolean;
  is_exclusive?: boolean;
  featured_property?: boolean;
  trending_property?: boolean;
  exclusive_property?: boolean;
  is_resale?: boolean;
  tags?: string[];
  highlights?: unknown;
  highlights_text?: string;
  video_url?: string;
  amenities?: unknown;
  faqs?: Array<{ question?: string; answer?: string; q?: string; a?: string }>;
  brochure?: string;
  floor_plan_images?: Array<{ image?: string } | string>;
  master_plan_images?: Array<{ image?: string } | string>;
  configurations?: unknown;
  google_map_url?: string;
  recent_updates?: unknown;
  pricing?: unknown;
  developer?: Record<string, unknown>;
  meta_title?: string;
  meta_description?: string;
  page_title?: string;
};

export type SearchResponse = {
  statusCode?: number;
  count?: number;
  hasNextPage?: boolean;
  next?: string | null;
  data?: ProjectListItem[];
};

export type SearchParams = {
  search?: string;
  page?: number;
  per_page?: number;
  property_type?: string;
  property_subtype?: string;
  configuration?: string;
  locality?: string;
  corridor?: string;
  min_budget?: string;
  max_budget?: string;
  sorting?: string;
  developer_name?: string;
};

function apiUrl(path: string): string {
  return `${site.apiUrl}/api/v1/public/${path.replace(/^\/+/, "")}`;
}

export function buildSearchQuery(params: SearchParams): string {
  const q = new URLSearchParams();
  q.set("city", site.city);
  const corridor = (site.corridor as string).trim();
  if (corridor) q.set("corridor", corridor);
  if (params.search?.trim()) q.set("search", params.search.trim());
  if (params.property_type?.trim()) q.set("property_type", params.property_type.trim());
  if (params.property_subtype?.trim()) q.set("property_subtype", params.property_subtype.trim());
  if (params.configuration?.trim()) q.set("configuration", params.configuration.trim());
  if (params.locality?.trim()) q.set("locality", params.locality.trim());
  if (!site.corridor && params.corridor?.trim()) q.set("corridor", params.corridor.trim());
  if (params.min_budget?.trim()) q.set("min_budget", params.min_budget.trim());
  if (params.max_budget?.trim()) q.set("max_budget", params.max_budget.trim());
  if (params.sorting?.trim()) q.set("sorting", params.sorting.trim());
  if (params.developer_name?.trim()) q.set("developer_name", params.developer_name.trim());
  q.set("page", String(params.page ?? 1));
  q.set("per_page", String(params.per_page ?? 12));
  return q.toString();
}

export async function fetchSearch(params: SearchParams): Promise<SearchResponse> {
  const res = await fetch(`${apiUrl("search/")}?${buildSearchQuery(params)}`, {
    next: { revalidate: 300 },
  });
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  return res.json();
}

/** Client-side fetch (browser) — used by interactive listing/homepage sections. */
export async function fetchSearchClient(params: SearchParams): Promise<SearchResponse> {
  const res = await fetch(`${apiUrl("search/")}?${buildSearchQuery(params)}`);
  if (!res.ok) throw new Error(`Search failed: ${res.status}`);
  return res.json();
}

export async function fetchProjectDetail(slug: string): Promise<ProjectListItem | null> {
  const res = await fetch(apiUrl(`projects/${encodeURIComponent(slug)}/`), {
    next: { revalidate: 600 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Project detail failed: ${res.status}`);
  const json = await res.json();
  return (json?.data ?? json) as ProjectListItem;
}

export async function fetchFeaturedProjects(): Promise<ProjectListItem[]> {
  try {
    const res = await fetch(
      `${site.apiUrl}/api/v1/public/featured-projects/?city=${encodeURIComponent(site.city)}`,
      { next: { revalidate: 600 } },
    );
    if (!res.ok) return [];
    const json = await res.json();
    const items = (json?.data ?? json) as ProjectListItem[];
    return Array.isArray(items) ? items : [];
  } catch {
    return [];
  }
}

export function inScope(project: ProjectListItem): boolean {
  const city = (project.city_slug || project.city || "").toLowerCase();
  if (city !== site.city.toLowerCase()) return false;
  const corridor = (site.corridor as string).trim();
  if (corridor) {
    const expected = `gurugram-${corridor.toLowerCase().replace(/\s+/g, "-")}`;
    return (project.corridor_slug || "").toLowerCase() === expected;
  }
  return true;
}
