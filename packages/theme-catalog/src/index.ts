import type { UniversalThemeArchitecture } from "@investoravenue/theme-types";
import { ThemeALuxuryEditorial } from "./themes/luxury-editorial";
import { ThemeBModernCorporate } from "./themes/modern-corporate";

export { ThemeALuxuryEditorial } from "./themes/luxury-editorial";
export { ThemeBModernCorporate } from "./themes/modern-corporate";

export const ALL_CATALOG_THEMES: UniversalThemeArchitecture[] = [
  ThemeALuxuryEditorial,
  ThemeBModernCorporate,
];

export function getCatalogThemeById(themeId: string): UniversalThemeArchitecture | undefined {
  return ALL_CATALOG_THEMES.find(
    (t) => t.manifest.themeId.toLowerCase() === themeId.toLowerCase()
  );
}

export function listCatalogThemeManifests() {
  return ALL_CATALOG_THEMES.map((t) => ({
    ...t.manifest,
    swatches: [
      t.tokens.colors?.primary || "#000000",
      t.tokens.colors?.accent || "#c9a227",
      t.tokens.colors?.buttonBg || t.tokens.colors?.accent || "#c9a227",
    ] as [string, string, string],
    previewImage:
      t.manifest.themeId === "luxury-editorial"
        ? "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop"
        : "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop",
  }));
}
