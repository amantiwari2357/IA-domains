"use client";

export function getUserTypeFromCookie(): string | null {
  if (typeof document === "undefined") return null;

  const cookieMap = document.cookie
    .split(";")
    .map((item) => item.trim())
    .filter(Boolean)
    .reduce<Record<string, string>>((acc, item) => {
      const separatorIndex = item.indexOf("=");
      if (separatorIndex < 0) return acc;
      const key = item.slice(0, separatorIndex);
      const value = item.slice(separatorIndex + 1);
      acc[key] = decodeURIComponent(value);
      return acc;
    }, {});

  const normalizedUserType = (cookieMap.user_type ?? "")
    .replace(/^"|"$/g, "")
    .trim()
    .toUpperCase();

  return normalizedUserType || null;
}
