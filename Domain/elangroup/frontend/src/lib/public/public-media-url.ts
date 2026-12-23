function backendOrigin(): string {
  return process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "") ?? "";
}

function servedByBackendMedia(s: string): boolean {
  const t = s.trim();
  return t.startsWith("/media/") || /^media\//i.test(t);
}

export function resolvePublicAssetUrl(raw: string): string {
  const s = raw.trim();
  if (!s) return s;
  if (/^https?:\/\//i.test(s)) {
    try {
      const absolute = new URL(s);
      const path = absolute.pathname || "";
      if (!servedByBackendMedia(path)) return s;

      const origin = backendOrigin();
      if (!origin) return s;

      const apiOrigin = new URL(origin);
      if (absolute.hostname === apiOrigin.hostname) return s;

      return `${origin}${path}`;
    } catch {
      return s;
    }
  }
  const lower = s.startsWith("/") ? s.toLowerCase() : s;
  if (lower.startsWith("/_next/")) return s;
  if (!servedByBackendMedia(s)) return s;
  const origin = backendOrigin();
  if (!origin) return s;
  const path = s.startsWith("/") ? s : `/${s}`;
  return `${origin}${path}`;
}
