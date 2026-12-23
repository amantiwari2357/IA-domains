import { NextRequest, NextResponse } from "next/server";
import { normalizeUserType } from "@/lib/auth/cookies";

export async function POST(request: NextRequest) {
  let body: {
    access?: string;
    refresh?: string;
    user_type?: string;
    rememberMe?: boolean;
  };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const access = String(body.access ?? "").trim();
  if (!access) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const refresh = String(body.refresh ?? "").trim();
  const userType = normalizeUserType(body.user_type) ?? "AGENT";
  const accessMaxAge = body.rememberMe ? 60 * 60 * 24 * 7 : 60 * 60 * 8;
  const refreshMaxAge = 60 * 60 * 24 * 7;

  const response = NextResponse.json({ ok: true });
  response.cookies.set("access_token", access, {
    path: "/",
    maxAge: accessMaxAge,
    sameSite: "lax",
    httpOnly: false,
  });
  response.cookies.set("user_type", userType, {
    path: "/",
    maxAge: accessMaxAge,
    sameSite: "lax",
    httpOnly: false,
  });
  if (refresh) {
    response.cookies.set("refresh_token", refresh, {
      path: "/",
      maxAge: refreshMaxAge,
      sameSite: "lax",
      httpOnly: false,
    });
  }
  return response;
}
