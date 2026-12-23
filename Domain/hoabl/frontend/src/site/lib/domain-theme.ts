import { API_BASE_URL, API_VERSION, DOMAIN_SLUG } from "@/site/api/env";

/** Host origin for public theme routes — strips trailing `/api` from env. */
function apiOrigin(): string {
  if (typeof window !== "undefined") {
    // In browser, relative URL /api/v1/... is proxied by Nginx to https://api.investorsavenue.co.in/api/v1/...
    // This eliminates CORS preflight requests and private network loopback errors completely.
    return "";
  }
  const base = (
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    API_BASE_URL ||
    "https://api.investorsavenue.co.in"
  ).replace(/\/+$/, "");
  return base.replace(/\/api$/i, "");
}

function publicDomainUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  const origin = apiOrigin();
  return origin ? `${origin}/api/${API_VERSION}${p}` : `/api/${API_VERSION}${p}`;
}

export type PublicDomainTheme = {
  slug: string;
  name: string;
  logoUrl: string;
  faviconUrl: string;
  colors: {
    primary: string;
    accent: string;
    secondary: string;
    background: string;
    text: string;
    button_bg: string;
    button_text: string;
    border: string;
  };
  fonts: { display: string };
  navLinks: Array<{ label: string; href: string }>;
  footer: Record<string, unknown>;
  contact: Record<string, unknown>;
  meta: { title: string; description: string };
  builder_slug: string;
  hero_style: string;
  layout_mode?: string;
  home_sections: string[];
  featured_project_ids: number[];
  hidden_project_ids: number[];
  pages: Array<{ slug: string; title?: string; enabled?: boolean }>;
  published_at: string | null;
  theme_notes?: string;
};

/** Domain fallback when published theme API is down. */
export const FALLBACK_THEME: PublicDomainTheme = {
  slug: DOMAIN_SLUG,
  name: "HOABL · The Ridge",
  logoUrl: "/hoabl-logo.jpeg",
  faviconUrl: "",
  colors: {
    primary: "#1F3D30",
    accent: "#C4A054",
    secondary: "#C4A054",
    background: "#F3EEE3",
    text: "#1F3D30",
    button_bg: "#C4A054",
    button_text: "#1F3D30",
    border: "rgba(31, 61, 48, 0.18)",
  },
  fonts: { display: "serif" },
  navLinks: [
    { label: "Overview", href: "/#overview" },
    { label: "Pricing", href: "/#pricing" },
    { label: "Floor Plans", href: "/#plans" },
    { label: "Gallery", href: "/#gallery" },
    { label: "Amenities", href: "/#amenities" },
    { label: "Connectivity", href: "/#connectivity" },
    { label: "Virtual Tour", href: "/#tour" },
    { label: "Developer", href: "/#developer" },
  ],
  footer: {
    text: "Private Himalayan residences by The House of Abhinandan Lodha in Mashobra, Shimla.",
  },
  contact: {
    phone: "+91 80599 12000",
    email: "enquire@hoabl.in",
    cta_label: "Enquire",
  },
  meta: {
    title: "The Ridge Mashobra | Luxury Himalayan Villas",
    description:
      "Explore 3 and 4 BHK luxury villas in Mashobra, Shimla by The House of Abhinandan Lodha.",
  },
  builder_slug: "hoabl",
  hero_style: "full-bleed",
  layout_mode: "split",
  home_sections: [
    "hero",
    "overview",
    "pricing",
    "plans",
    "gallery",
    "amenities",
    "hospitality",
    "connectivity",
    "tour",
    "developer",
  ],
  featured_project_ids: [],
  hidden_project_ids: [],
  pages: [],
  published_at: null,
};

function mixSurface(hex: string, lift = 0.06): string {
  const raw = hex.replace("#", "").trim();
  if (raw.length !== 6) return hex;
  const n = Number.parseInt(raw, 16);
  if (Number.isNaN(n)) return hex;
  const r = Math.min(255, Math.round(((n >> 16) & 255) + 255 * lift));
  const g = Math.min(255, Math.round(((n >> 8) & 255) + 255 * lift));
  const b = Math.min(255, Math.round((n & 255) + 255 * lift));
  return `#${[r, g, b].map((x) => x.toString(16).padStart(2, "0")).join("")}`;
}

export function themeToCssVars(theme: PublicDomainTheme): Record<string, string> {
  const c = theme.colors;
  const layout = theme.layout_mode || "split";
  const forest = c.primary || "#1F3D30";
  const gold = c.accent || "#C4A054";
  const bg = c.background || "#F3EEE3";
  const isSans = String(theme.fonts?.display || "serif").toLowerCase() === "sans";
  const night = layout === "night";
  const pageBg = night ? forest : bg;
  const pageText = night ? c.text || "#F4EFE4" : c.text || forest;
  
  // Use header-specific colors if available, otherwise fallback to primary/secondary
  const headerBg = (c as any).header_bg || c.secondary || gold;
  const headerText = (c as any).header_text || c.text || (night ? "#F4EFE4" : "#1F3D30");
  
  return {
    "--domain-primary": forest,
    "--domain-accent": gold,
    "--domain-secondary": c.secondary || gold,
    "--domain-bg": pageBg,
    "--domain-text": pageText,
    "--domain-btn-bg": c.button_bg || gold,
    "--domain-btn-text": c.button_text || (night ? forest : "#1F3D30"),
    "--domain-border": night ? "rgba(244, 239, 228, 0.16)" : c.border || "rgba(31, 61, 48, 0.18)",
    "--domain-surface": night ? "#18241e" : mixSurface(bg, -0.02),
    "--domain-surface-elevated": night ? "#1e2c25" : mixSurface(bg, 0.04),
    "--domain-muted": night ? "rgba(244, 239, 228, 0.62)" : "rgba(31, 61, 48, 0.55)",
    "--domain-forest": forest,
    "--domain-forest-fg": night ? pageText : bg,
    "--domain-gold": gold,
    "--domain-layout": layout,
    "--domain-header-bg": headerBg,
    "--domain-header-text": headerText,
    "--domain-font-body": "var(--font-work-sans), system-ui, sans-serif",
    "--domain-font-display": isSans
      ? "var(--font-work-sans), system-ui, sans-serif"
      : "var(--font-instrument), Georgia, serif",
  };
}

export function themeCssText(theme: PublicDomainTheme): string {
  const vars = themeToCssVars(theme);
  const body = Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
  return `:root{${body}}`;
}

let cachedTheme: { theme: PublicDomainTheme; timestamp: number } | null = null;
const contentCache = new Map<string, { data: any; timestamp: number }>();
const THEME_CACHE_TTL_MS = 5 * 60 * 1000; // 5 minutes cache for 0ms loads

export async function fetchPublishedTheme(
  slug: string = DOMAIN_SLUG,
): Promise<PublicDomainTheme> {
  const now = Date.now();
  if (cachedTheme && now - cachedTheme.timestamp < THEME_CACHE_TTL_MS) {
    return cachedTheme.theme;
  }

  const url = publicDomainUrl(`/public/domains/${slug}/theme/`);
  try {
    const res = await fetch(url, {
      next: { revalidate: 300 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return cachedTheme ? cachedTheme.theme : FALLBACK_THEME;
    const data = (await res.json()) as Partial<PublicDomainTheme> & { logo_url?: string };
    const resolvedLogo = (data.logoUrl || data.logo_url || "").trim() || "/hoabl-logo.jpeg";
    const finalTheme: PublicDomainTheme = {
      ...FALLBACK_THEME,
      ...data,
      logoUrl: resolvedLogo,
      colors: { ...FALLBACK_THEME.colors, ...(data.colors || {}) },
      fonts: { ...FALLBACK_THEME.fonts, ...(data.fonts || {}) },
      meta: {
        ...FALLBACK_THEME.meta,
        ...(data.meta || {}),
        title: (data.meta?.title || FALLBACK_THEME.meta.title).replace(/The Edge/gi, "The Ridge"),
      },
      navLinks:
        Array.isArray(data.navLinks) && data.navLinks.length
          ? data.navLinks
          : FALLBACK_THEME.navLinks,
      home_sections:
        Array.isArray(data.home_sections) && data.home_sections.length
          ? data.home_sections
          : FALLBACK_THEME.home_sections,
      footer:
        data.footer && typeof data.footer === "object"
          ? { ...FALLBACK_THEME.footer, ...(data.footer as Record<string, unknown>) }
          : FALLBACK_THEME.footer,
      contact:
        data.contact && typeof data.contact === "object"
          ? { ...FALLBACK_THEME.contact, ...(data.contact as Record<string, unknown>) }
          : FALLBACK_THEME.contact,
      pages: Array.isArray(data.pages) ? data.pages : [],
    };
    cachedTheme = { theme: finalTheme, timestamp: now };
    return finalTheme;
  } catch {
    return cachedTheme ? cachedTheme.theme : FALLBACK_THEME;
  }
}

export async function fetchPublishedContent(
  key?: string,
  slug: string = DOMAIN_SLUG,
): Promise<Array<{ key: string; title: string; body: Record<string, unknown> }>> {
  const cacheKey = `${slug}:${key || "all"}`;
  const now = Date.now();
  const cached = contentCache.get(cacheKey);
  if (cached && now - cached.timestamp < THEME_CACHE_TTL_MS) {
    return cached.data;
  }

  const qs = key ? `?key=${encodeURIComponent(key)}` : "";
  const url = publicDomainUrl(`/public/domains/${slug}/content/${qs}`);
  try {
    const res = await fetch(url, {
      next: { revalidate: 300 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return cached ? cached.data : [];
    const data = await res.json();
    const result = Array.isArray(data) ? data : [];
    contentCache.set(cacheKey, { data: result, timestamp: now });
    return result;
  } catch {
    return cached ? cached.data : [];
  }
}

export async function fetchDomainProjects(slug: string = DOMAIN_SLUG) {
  const url = publicDomainUrl(`/public/domains/${slug}/projects/`);
  try {
    const res = await fetch(url, {
      next: { revalidate: 60 },
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return { results: [], featured_project_ids: [] as number[] };
    return await res.json();
  } catch {
    return { results: [], featured_project_ids: [] as number[] };
  }
}

/** Merge domain theme colors with project theme_config.domains[slug]. */
export function mergeProjectDomainTheme(
  domainTheme: PublicDomainTheme,
  projectDomainTheme?: Record<string, unknown> | null,
): PublicDomainTheme["colors"] & { cta_label?: string } {
  const override = projectDomainTheme || {};
  return {
    ...domainTheme.colors,
    primary: String(override.primary || domainTheme.colors.primary),
    accent: String(override.accent || domainTheme.colors.accent),
    background: String(override.background || domainTheme.colors.background),
    cta_label: typeof override.cta_label === "string" ? override.cta_label : undefined,
  };
}
