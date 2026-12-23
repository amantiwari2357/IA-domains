import type { DomainContentPayload, PublicDomainTheme } from "@investoravenue/theme-types";

export function formatDomainName(slug: string): string {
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

export function createFallbackTheme(domainSlug: string): PublicDomainTheme {
  const name = formatDomainName(domainSlug);
  return {
    slug: domainSlug,
    name,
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
      title: `${name} | Luxury Real Estate`,
      description: `Premium residential and commercial developments by ${name}.`,
    },
    builder_slug: domainSlug,
    hero_style: "full-bleed",
    home_sections: ["hero", "stats", "verticals", "journey", "flagship", "faq"],
    featured_project_ids: [],
    hidden_project_ids: [],
    pages: [],
    published_at: null,
  };
}

export function createDomainService(config: {
  apiBaseUrl: string;
  apiVersion?: string;
  domainSlug: string;
}) {
  const version = config.apiVersion || "v1";
  const origin = (config.apiBaseUrl || "http://localhost:8000").replace(/\/+$/, "").replace(/\/api$/i, "");
  const slug = config.domainSlug;

  function publicUrl(path: string): string {
    const p = path.startsWith("/") ? path : `/${path}`;
    return `${origin}/api/${version}${p}`;
  }

  async function fetchPublishedTheme(): Promise<PublicDomainTheme> {
    const fallback = createFallbackTheme(slug);
    const url = publicUrl(`/public/domains/${slug}/theme/`);
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
      });
      if (!res.ok) return fallback;
      const data = (await res.json()) as Partial<PublicDomainTheme>;
      return {
        ...fallback,
        ...data,
        colors: { ...fallback.colors, ...(data.colors || {}) },
        fonts: { ...fallback.fonts, ...(data.fonts || {}) },
        meta: { ...fallback.meta, ...(data.meta || {}) },
        navLinks: Array.isArray(data.navLinks) && data.navLinks.length ? data.navLinks : fallback.navLinks,
        home_sections: Array.isArray(data.home_sections) && data.home_sections.length ? data.home_sections : fallback.home_sections,
        footer: data.footer && typeof data.footer === "object" ? { ...fallback.footer, ...(data.footer as Record<string, unknown>) } : fallback.footer,
        contact: data.contact && typeof data.contact === "object" ? { ...fallback.contact, ...(data.contact as Record<string, unknown>) } : fallback.contact,
        pages: Array.isArray(data.pages) ? data.pages : [],
      };
    } catch {
      return fallback;
    }
  }

  async function fetchPublishedContent(key?: string): Promise<DomainContentPayload[]> {
    const qs = key ? `?key=${encodeURIComponent(key)}` : "";
    const url = publicUrl(`/public/domains/${slug}/content/${qs}`);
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

  async function fetchDomainProjects() {
    const url = publicUrl(`/public/domains/${slug}/projects/`);
    try {
      const res = await fetch(url, {
        headers: { Accept: "application/json" },
        ...( { next: { revalidate: 60 } } as any ),
      });
      if (!res.ok) return { results: [], featured_project_ids: [] as number[], count: 0 };
      return await res.json();
    } catch {
      return { results: [], featured_project_ids: [] as number[], count: 0 };
    }
  }

  return {
    fetchPublishedTheme,
    fetchPublishedContent,
    fetchDomainProjects,
  };
}
