import { cookies } from "next/headers";
import type { UserProfile } from "@/types/auth.type";


export async function fetchUserProfileServer(): Promise<UserProfile | null> {
  const cookieStore = await cookies();
  const userType = cookieStore
    .get("user_type")
    ?.value?.replace(/^"|"$/g, "")
    .trim()
    .toUpperCase();

  if (userType !== "USER") {
    return null;
  }

  const baseUrl = (process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL)?.trim().replace(/\/$/, "");
  if (!baseUrl) {
    return null;
  }
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");

  try {
    const response = await fetch(`${baseUrl}/user/profile`, {
      method: "GET",
      headers: {
        Cookie: cookieHeader,
        Accept: "application/json",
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
      data?: UserProfile;
    };

    if (body.statusCode !== 200 || !body.data) {
      return null;
    }

    return body.data;
  } catch {
    return null;
  }
}
