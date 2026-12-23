function clean(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function stripTrailingSlash(url: string) {
  return url.replace(/\/+$/, "");
}

/** Django backend — production API fallback */
export const DEFAULT_API_URL = "https://api.investorsavenue.co.in";

function getInitialApiUrl() {
  const fromEnv = clean(process.env.NEXT_PUBLIC_API_URL) ?? clean(process.env.NEXT_PUBLIC_API_BASE_URL);
  if (fromEnv && !fromEnv.includes("localhost:8000")) {
    return stripTrailingSlash(fromEnv);
  }
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host !== "localhost" && host !== "127.0.0.1") {
      return "https://api.investorsavenue.co.in";
    }
  }
  return stripTrailingSlash(fromEnv ?? DEFAULT_API_URL);
}

const apiUrl = getInitialApiUrl();
const apiVersion = clean(process.env.NEXT_PUBLIC_API_VERSION) ?? "v1";

export const env = {
  apiUrl,
  apiVersion,
  apiToken: clean(process.env.NEXT_PUBLIC_API_TOKEN),
  wsUrl: clean(process.env.NEXT_PUBLIC_WS_URL),
  appUrl: clean(process.env.NEXT_PUBLIC_APP_URL),
  supportEmail: clean(process.env.NEXT_PUBLIC_SUPPORT_EMAIL),
};

export const API_BASE_URL = apiUrl;
export const API_VERSION = apiVersion;
export const API_TOKEN = env.apiToken;
export const WS_URL = env.wsUrl;
export const SITE_URL =
  env.appUrl ?? (apiUrl ? new URL(apiUrl).origin : undefined);
export const SUPPORT_EMAIL = env.supportEmail;
