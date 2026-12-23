import { cookies } from "next/headers";
import { NextResponse } from "next/server";

function normalizeToken(raw: string | undefined): string | null {
  if (!raw) return null;
  let value = raw.trim();
  try {
    value = decodeURIComponent(value);
  } catch {
    
  }
  value = value.replace(/^"|"$/g, "").trim();
  if (/^bearer\s+/i.test(value)) {
    value = value.replace(/^bearer\s+/i, "").trim();
  }
  return value || null;
}

export async function GET() {
  const store = await cookies();
  const access = normalizeToken(store.get("access_token")?.value);
  if (!access) {
    return NextResponse.json({ access: null }, { status: 404 });
  }
  return NextResponse.json({ access });
}
