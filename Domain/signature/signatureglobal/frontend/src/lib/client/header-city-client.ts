import { HEADER_CITY_COOKIE_NAME } from "@/lib/constants";


export function getHeaderCityCookieValue(): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(
    new RegExp(`(?:^|; )${HEADER_CITY_COOKIE_NAME.replace(/[.$?*|{}()[\]\\/+^]/g, "\\$&")}=([^;]*)`),
  );
  if (!m?.[1]) return null;
  try {
    return decodeURIComponent(m[1]);
  } catch {
    return m[1];
  }
}


export function syncHeaderCityCookieClient(value: string): void {
  if (typeof document === "undefined") return;
  const name = HEADER_CITY_COOKIE_NAME;
  const v = value.trim();
  const maxAge = 60 * 60 * 24 * 365;
  if (!v) {
    document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
    return;
  }
  document.cookie = `${name}=${encodeURIComponent(v)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}
