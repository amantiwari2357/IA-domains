import { API_BASE_URL, API_VERSION, DOMAIN_SLUG } from "@/site/api/env";

/** Host origin for public theme routes — strips trailing `/api` from env. */
function apiOrigin(): string {
  const base = (API_BASE_URL || "http://localhost:8000").replace(/\/+$/, "");
  return base.replace(/\/api$/i, "");
}

function publicDomainUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${apiOrigin()}/api/${API_VERSION}${p}`;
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
  home_sections: string[];
  featured_project_ids: number[];
  hidden_project_ids: number[];
  pages: Array<{ slug: string; title?: string; enabled?: boolean }>;
  published_at: string | null;
  catalog_theme_id?: string;
  catalog_theme_name?: string;
  architecture_theme_id?: string;
  architecture?: any;
};

function formatDomainName(slug: string): string {
  if (!slug) return "Luxury Real Estate";
  const map: Record<string, string> = {
    lodhagroup: "Lodha Group",
    elangroup: "Elan Group",
    m3mindia: "M3M India",
    prestigegroup: "Prestige Group",
    signatureglobal: "Signature Global",
  };
  if (map[slug.toLowerCase()]) return map[slug.toLowerCase()];
  return slug.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

const defaultDomainName = formatDomainName(DOMAIN_SLUG);

/** Domain fallback when published theme API is down. */
export const FALLBACK_THEME: PublicDomainTheme = {
  slug: DOMAIN_SLUG,
  name: defaultDomainName,
  logoUrl: "/images/signature/logo.png",
  faviconUrl: "/images/signature/logo.png",
  colors: {
    primary: "#0e2617",
    accent: "#207238",
    secondary: "#589438",
    background: "#ffffff",
    text: "#1a1a1a",
    button_bg: "#207238",
    button_text: "#ffffff",
    border: "rgba(32,114,56,0.18)",
  },
  fonts: { display: "sans" },
  navLinks: [
    { label: "HOME", href: "/" },
    { label: "RESIDENTIAL", href: "/projects?type=residential" },
    { label: "COMMERCIAL", href: "/projects?type=commercial" },
    { label: "CONTACT US", href: "/contact" },
  ],
  footer: {},
  contact: {},
  meta: {
    title: `${defaultDomainName} | Luxury Real Estate Developments`,
    description: `Leading Real Estate Development Company in India, reshaping the housing market in Northern India.`,
  },
  builder_slug: DOMAIN_SLUG,
  hero_style: "full-bleed",
  home_sections: ["hero", "stats", "showcase", "vision", "faq"],
  featured_project_ids: [],
  hidden_project_ids: [],
  pages: [],
  published_at: null,
};

export function themeToCssVars(theme: PublicDomainTheme): Record<string, string> {
  const c = theme.colors;
  return {
    "--domain-primary": c.primary,
    "--domain-accent": c.accent,
    "--domain-secondary": c.secondary,
    "--domain-bg": c.background,
    "--domain-text": c.text,
    "--domain-btn-bg": c.button_bg,
    "--domain-btn-text": c.button_text,
    "--domain-border": c.border,
  };
}

export function themeCssText(theme: PublicDomainTheme): string {
  const vars = themeToCssVars(theme);
  const body = Object.entries(vars)
    .map(([k, v]) => `${k}:${v}`)
    .join(";");
  return `:root{${body}}`;
}

export async function fetchPublishedTheme(
  slug: string = DOMAIN_SLUG,
): Promise<PublicDomainTheme> {
  const url = publicDomainUrl(`/public/domains/${slug}/theme/`);
  try {
    const res = await fetch(url, {
      ...(process.env.NODE_ENV !== 'production' ? { cache: 'no-store' } : { next: { revalidate: 60 } }),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return FALLBACK_THEME;
    const data = (await res.json()) as Partial<PublicDomainTheme>;
    return {
      ...FALLBACK_THEME,
      ...data,
      colors: { ...FALLBACK_THEME.colors, ...(data.colors || {}) },
      fonts: { ...FALLBACK_THEME.fonts, ...(data.fonts || {}) },
      meta: { ...FALLBACK_THEME.meta, ...(data.meta || {}) },
      navLinks:
        Array.isArray(data.navLinks) && data.navLinks.length
          ? data.navLinks
          : FALLBACK_THEME.navLinks,
      home_sections:
        Array.isArray(data.home_sections) && data.home_sections.length
          ? data.home_sections
          : FALLBACK_THEME.home_sections,
      pages: Array.isArray(data.pages) ? data.pages : [],
      architecture_theme_id: (data as any)?.architecture_theme_id || "",
      architecture: (data as any)?.architecture || null,
    };
  } catch {
    return FALLBACK_THEME;
  }
}

export async function fetchPublishedContent(
  key?: string,
  slug: string = DOMAIN_SLUG,
): Promise<Array<{ key: string; title: string; body: Record<string, unknown> }>> {
  const qs = key ? `?key=${encodeURIComponent(key)}` : "";
  const url = publicDomainUrl(`/public/domains/${slug}/content/${qs}`);
  try {
    const res = await fetch(url, {
      ...(process.env.NODE_ENV !== 'production' ? { cache: 'no-store' } : { next: { revalidate: 60 } }),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export async function fetchDomainProjects(slug: string = DOMAIN_SLUG) {
  const url = publicDomainUrl(`/public/domains/${slug}/projects/`);
  try {
    const res = await fetch(url, {
      ...(process.env.NODE_ENV !== 'production' ? { cache: 'no-store' } : { next: { revalidate: 60 } }),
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
