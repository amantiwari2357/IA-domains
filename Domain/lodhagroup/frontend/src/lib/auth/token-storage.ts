const ACCESS_TOKEN_KEY = "access_token";
const REFRESH_TOKEN_KEY = "refresh_token";
const USER_TYPE_KEY = "user_type";

function canUseStorage(): boolean {
  return typeof window !== "undefined" && typeof localStorage !== "undefined";
}

export function readStoredAccessToken(): string | null {
  if (!canUseStorage()) return null;
  const value = localStorage.getItem(ACCESS_TOKEN_KEY)?.trim() ?? "";
  return value || null;
}

export function persistTokensToStorage(params: {
  access: string;
  refresh?: string;
  userType?: string;
}): void {
  if (!canUseStorage()) return;
  localStorage.setItem(ACCESS_TOKEN_KEY, params.access);
  if (params.refresh) {
    localStorage.setItem(REFRESH_TOKEN_KEY, params.refresh);
  }
  if (params.userType) {
    localStorage.setItem(USER_TYPE_KEY, params.userType);
  }
}

export function clearStoredTokens(): void {
  if (!canUseStorage()) return;
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_TYPE_KEY);
}
