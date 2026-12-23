import type { DesignTokens } from "@investoravenue/theme-types";

export function generateThemeCssVars(tokens?: DesignTokens): Record<string, string> {
  const c = tokens?.colors;
  const t = tokens?.typography;
  const r = tokens?.radii;

  return {
    "--theme-primary": c?.primary || "#0f172a",
    "--theme-accent": c?.accent || "#c9a227",
    "--theme-secondary": c?.secondary || "#334155",
    "--theme-background": c?.background || "#0a0310",
    "--theme-surface": c?.surface || "#160e1d",
    "--theme-surface-muted": c?.surfaceMuted || "#21142a",
    "--theme-text": c?.text || "#ffffff",
    "--theme-text-muted": c?.textMuted || "#94a3b8",
    "--theme-border": c?.border || "rgba(255,255,255,0.12)",
    "--theme-button-bg": c?.buttonBg || "#c9a227",
    "--theme-button-text": c?.buttonText || "#0a0310",
    "--theme-radius-sm": r?.sm || "0.25rem",
    "--theme-radius-md": r?.md || "0.5rem",
    "--theme-radius-lg": r?.lg || "1rem",
    "--theme-radius-card": r?.card || "0.75rem",
    "--theme-font-display": t?.fontFamilyDisplay || (t?.displayFont === "serif" ? "Georgia, serif" : "system-ui, sans-serif"),
    "--theme-font-body": t?.fontFamilyBody || "system-ui, sans-serif",
  };
}

export function generateThemeStyleSheet(tokens?: DesignTokens): string {
  const vars = generateThemeCssVars(tokens);
  const rules = Object.entries(vars)
    .map(([k, v]) => `  ${k}: ${v};`)
    .join("\n");
  return `:root {\n${rules}\n}`;
}
