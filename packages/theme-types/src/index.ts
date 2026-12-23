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

/* ------------------------------------------------------------------ */
/* Architecture theme contracts (UniversalThemeArchitecture et al.)    */
/* Reconstructed from @investoravenue/theme-catalog data + runtime     */
/* usage in @investoravenue/frontend-runtime.                          */
/* ------------------------------------------------------------------ */

export type DesignTokens = {
  colors?: {
    primary?: string;
    accent?: string;
    secondary?: string;
    background?: string;
    surface?: string;
    surfaceMuted?: string;
    text?: string;
    textMuted?: string;
    border?: string;
    buttonBg?: string;
    buttonText?: string;
    [key: string]: string | undefined;
  };
  typography?: {
    displayFont?: string;
    bodyFont?: string;
    fontFamilyDisplay?: string;
    fontFamilyBody?: string;
    scale?: string;
    headingTracking?: string;
    bodyLeading?: string;
    [key: string]: string | undefined;
  };
  spacing?: {
    sectionGap?: string;
    containerPadding?: string;
    cardGap?: string;
    [key: string]: string | undefined;
  };
  radii?: {
    sm?: string;
    md?: string;
    lg?: string;
    full?: string;
    card?: string;
    button?: string;
    [key: string]: string | undefined;
  };
  [key: string]: Record<string, string | undefined> | undefined;
};

export type DeclarativeAction = {
  type: string;
  payload?: {
    href?: string;
    targetId?: string;
    projectTitle?: string;
    phone?: string;
    message?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
};

export type ArchitectureNode = {
  id: string;
  type: string;
  props?: Record<string, unknown>;
  bindings?: Record<string, string>;
  children?: ArchitectureNode[];
  className?: string;
  actions?: DeclarativeAction[];
  [key: string]: unknown;
};

export type ArchitectureTemplate = {
  id: string;
  name?: string;
  rootNodes: ArchitectureNode[];
  [key: string]: unknown;
};

export type HeaderArchitecture = {
  variant?: string;
  sticky?: boolean;
  blur?: boolean;
  showBrandName?: boolean;
  logoPlacement?: string;
  topBar?: {
    enabled?: boolean;
    showPhone?: boolean;
    showEmail?: boolean;
    showWorkingHours?: boolean;
    [key: string]: unknown;
  };
  ctaButton?: {
    enabled?: boolean;
    label?: string;
    href?: string;
    action?: string;
    variant?: string;
    [key: string]: unknown;
  };
  mobileNavigation?: string;
  navLinks?: NavLink[];
  [key: string]: unknown;
};

export type FooterArchitecture = {
  variant?: string;
  showNewsletter?: boolean;
  showSocialIcons?: boolean;
  showReraDisclaimer?: boolean;
  columns?: unknown[];
  copyrightNotice?: string;
  [key: string]: unknown;
};

export type ThemeManifest = {
  schemaVersion?: string;
  themeId: string;
  name: string;
  version?: string;
  description?: string;
  author?: string;
  tags?: string[];
  category?: string;
  [key: string]: unknown;
};

export type UniversalThemeArchitecture = {
  manifest: ThemeManifest;
  tokens: DesignTokens;
  layout?: {
    variant?: string;
    maxWidth?: string;
    shellStyle?: string;
    noiseTexture?: boolean;
    pageHeaderOverlap?: boolean;
    [key: string]: unknown;
  };
  header?: HeaderArchitecture;
  footer?: FooterArchitecture;
  templates?: Record<string, ArchitectureTemplate>;
  seo?: {
    titleTemplate?: string;
    openGraphType?: string;
    twitterCard?: string;
    enableJsonLd?: boolean;
    organizationType?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
};
