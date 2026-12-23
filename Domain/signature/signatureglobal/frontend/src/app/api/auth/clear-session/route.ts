import { NextRequest, NextResponse } from "next/server";
import { clearAuthCookiesOnResponse } from "@/lib/auth/cookies";
import { sanitizeAuthRedirectPath } from "@/lib/auth/session-paths";

function requestOrigin(request: NextRequest): string {
  const host =
    request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return request.url;
  const proto =
    request.headers.get("x-forwarded-proto") ??
    new URL(request.url).protocol.replace(":", "");
  return `${proto}://${host}`;
}

export function GET(request: NextRequest) {
  const redirect = sanitizeAuthRedirectPath(
    request.nextUrl.searchParams.get("redirect"),
    "/login?role=agent",
  );

  const response = NextResponse.redirect(
    new URL(redirect, requestOrigin(request)),
  );
  return clearAuthCookiesOnResponse(response);
}
