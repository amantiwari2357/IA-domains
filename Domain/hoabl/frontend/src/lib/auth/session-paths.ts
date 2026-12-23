import type { AuthUserType } from "./cookies";

export function loginPathForUserType(
  _userType?: AuthUserType | null,
): string {
  return "/login?role=agent";
}

export function sanitizeAuthRedirectPath(
  redirect: string | null | undefined,
  fallback: string,
): string {
  const value = (redirect ?? "").trim();
  if (!value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }
  return value;
}
