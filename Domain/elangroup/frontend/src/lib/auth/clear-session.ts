import { loginPathForUserType, sanitizeAuthRedirectPath } from "./session-paths";
import { clearStoredTokens } from "./token-storage";

export { loginPathForUserType, sanitizeAuthRedirectPath } from "./session-paths";

export function forceClearAuthSession(redirectPath: string): void {
  if (typeof window === "undefined") return;
  clearStoredTokens();

  const safe = sanitizeAuthRedirectPath(
    redirectPath,
    "/login?role=agent",
  );
  const url = `/api/auth/clear-session?redirect=${encodeURIComponent(safe)}`;
  window.location.assign(url);
}


export function loginPathFromDocumentCookie(): string {
  if (typeof document === "undefined") return "/login?role=agent";

  const match = document.cookie.match(
    /(?:^|; )user_type=([^;]*)/,
  );
  let raw = match?.[1] ?? "";
  try {
    raw = decodeURIComponent(raw);
  } catch {
    
  }
  const normalized = raw.replace(/^"|"$/g, "").trim().toUpperCase();
  return loginPathForUserType(
    normalized === "AGENT" ? "AGENT" : normalized === "USER" ? "USER" : null,
  );
}
