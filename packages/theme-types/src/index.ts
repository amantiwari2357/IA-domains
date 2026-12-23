/**
 * Core domain theme contracts shared between Workspace, Backend API responses,
 * and Domain Frontend shells.
 */

export type ThemeColors = {
  primary: string;
  accent: string;
  secondary: string;
  background: string;
  text: string;
  button_bg: string;
  button_text: string;
  border: string;
};

export type ThemeFonts = {
  display: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type PublicDomainTheme = {
  slug: string;
  name: string;
  logoUrl: string;
  faviconUrl: string;
  colors: ThemeColors;
  fonts: ThemeFonts;
  navLinks: NavLink[];
  footer: Record<string, unknown>;
  contact: Record<string, unknown>;
  meta: {
    title: string;
    description: string;
  };
  builder_slug: string;
  hero_style: string;
  home_sections: string[];
  featured_project_ids: number[];
  hidden_project_ids: number[];
  pages: Array<{ slug: string; title?: string; enabled?: boolean }>;
  published_at: string | null;
  theme_notes?: string;
  catalog_theme_id?: string;
  catalog_theme_name?: string;
};

export type DomainContentPayload = {
  key: string;
  title: string;
  body: Record<string, unknown>;
  updated_at?: string;
};
