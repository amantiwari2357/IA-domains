import { cookies } from "next/headers";
import { extractWishlistPropertyIdFromRow } from "@/lib/utils";


export async function getWishlistedPropertyIdsForUser(): Promise<string[]> {
  const cookieStore = await cookies();
  const userType = cookieStore
    .get("user_type")
    ?.value?.replace(/^"|"$/g, "")
    .trim()
    .toUpperCase();

  if (userType !== "USER") {
    return [];
  }

  const baseUrl = (process.env.INTERNAL_API_URL ?? process.env.NEXT_PUBLIC_API_URL)?.trim().replace(/\/$/, "");
  if (!baseUrl) {
    return [];
  }
  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ");

  try {
    const response = await fetch(`${baseUrl}/user/wishlist`, {
      method: "GET",
      headers: {
        Cookie: cookieHeader,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!response.ok) {
      return [];
    }

    const body = (await response.json()) as {
      statusCode?: number;
      data?: unknown;
    };

    const raw = body.data;
    if (!Array.isArray(raw)) {
      return [];
    }

    return raw
      .map((row) => extractWishlistPropertyIdFromRow(row))
      .filter((x): x is string => x != null);
  } catch {
    return [];
  }
}
