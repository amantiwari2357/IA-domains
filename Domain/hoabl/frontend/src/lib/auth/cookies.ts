import type { NextResponse } from "next/server";

export const AUTH_COOKIE_NAMES = [
  "access_token",
  "refresh_token",
  "user_type",
] as const;

export type AuthUserType = "AGENT" | "USER";


export function normalizeUserType(
  raw: string | undefined,
): AuthUserType | null {
  if (!raw) return null;
  const normalized = raw.replace(/^"|"$/g, "").trim().toUpperCase();
  if (normalized === "AGENT" || normalized === "USER") return normalized;
  return null;
}


export function clearAuthCookiesOnResponse(response: NextResponse): NextResponse {
  for (const name of AUTH_COOKIE_NAMES) {
    response.cookies.delete(name);
  }
  return response;
}
