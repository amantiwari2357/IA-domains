import { cookies } from "next/headers";
import type { AgentProfile } from "@/types/auth.type";
import { API_ENDPOINT } from "@/lib/constants/URL";

function readCookieValue(raw: string | undefined): string {
  if (!raw) return "";
  const trimmed = raw.replace(/^"|"$/g, "").trim();
  try {
    return decodeURIComponent(trimmed);
  } catch {
    return trimmed;
  }
}

function apiBaseUrl(): string {
  return (
    process.env.INTERNAL_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    ""
  )
    .trim()
    .replace(/\/+$/, "");
}

export async function fetchAdminProfileServer(): Promise<AgentProfile | null> {
  const cookieStore = await cookies();
  const token = readCookieValue(cookieStore.get("access_token")?.value);
  if (!token) return null;

  const baseUrl = apiBaseUrl();
  if (!baseUrl) return null;

  try {
    const response = await fetch(`${baseUrl}/${API_ENDPOINT.AUTH.AGENT_PROFILE}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    if (response.status === 401 || response.status === 403) {
      return null;
    }
    if (!response.ok) {
      return null;
    }

    const body = (await response.json()) as {
      statusCode?: number;
      data?: AgentProfile | null;
    };

    if (body.statusCode !== 200 || !body.data) {
      return null;
    }

    return body.data;
  } catch {
    return null;
  }
}
