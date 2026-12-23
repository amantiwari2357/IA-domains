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
  theme_notes?: string;
  architecture_theme_id?: string;
  architecture?: any;
};

/** Domain fallback when published theme API is down. */
export const FALLBACK_THEME: PublicDomainTheme = {
  slug: DOMAIN_SLUG,
  name: "Lodha Group",
  logoUrl: "",
  faviconUrl: "",
  colors: {
    primary: "#0a0310",
    accent: "#E8C547",
    secondary: "#E8C547",
    background: "#0a0310",
    text: "#ffffff",
    button_bg: "#E8C547",
    button_text: "#0a0310",
    border: "rgba(255,255,255,0.12)",
  },
  fonts: { display: "serif" },
  navLinks: [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  footer: {},
  contact: {},
  meta: {
    title: "Lodha Group | Luxury Real Estate",
    description: "Premium residential and commercial developments by Lodha Group.",
  },
  builder_slug: DOMAIN_SLUG,
  hero_style: "full-bleed",
  home_sections: ["hero", "stats", "verticals", "journey", "flagship", "faq"],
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
  const bg = c.background || c.primary || "#0a0310";
  const isSans = String(theme.fonts?.display || "serif").toLowerCase() === "sans";
  return {
    "--domain-primary": c.primary,
    "--domain-accent": c.accent,
    "--domain-secondary": c.secondary,
    "--domain-bg": bg,
    "--domain-text": c.text || "#ffffff",
    "--domain-btn-bg": c.button_bg || c.accent,
    "--domain-btn-text": c.button_text || c.primary,
    "--domain-border": c.border || "rgba(255,255,255,0.12)",
    "--domain-surface": mixSurface(bg, 0.04),
    "--domain-surface-elevated": mixSurface(bg, 0.08),
    "--domain-muted": "rgba(255,255,255,0.55)",
    "--domain-font-body": isSans
      ? "var(--font-poppins), system-ui, sans-serif"
      : "var(--font-euclid), system-ui, sans-serif",
    "--domain-font-display": isSans
      ? "var(--font-poppins), system-ui, sans-serif"
      : "var(--font-austin), Georgia, serif",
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
      cache: "no-store",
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
      footer:
        data.footer && typeof data.footer === "object"
          ? { ...FALLBACK_THEME.footer, ...(data.footer as Record<string, unknown>) }
          : FALLBACK_THEME.footer,
      contact:
        data.contact && typeof data.contact === "object"
          ? { ...FALLBACK_THEME.contact, ...(data.contact as Record<string, unknown>) }
          : FALLBACK_THEME.contact,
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
      cache: "no-store",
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
