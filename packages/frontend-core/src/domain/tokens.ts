import type { PublicDomainTheme } from "@investoravenue/theme-types";

export function mixSurface(hex: string, lift = 0.06): string {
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
