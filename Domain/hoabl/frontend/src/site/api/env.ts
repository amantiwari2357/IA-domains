function clean(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function stripTrailingSlash(url: string) {
  return url.replace(/\/+$/, "");
}

export const DEFAULT_API_URL = "https://api.investorsavenue.co.in";

function getResolvedApiUrl(): string {
  let val =
    clean(process.env.NEXT_PUBLIC_API_URL) ??
    clean(process.env.NEXT_PUBLIC_API_BASE_URL) ??
    DEFAULT_API_URL;

  if (typeof window !== "undefined") {
    if (window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
      if (!val || val.includes("localhost") || val.includes("127.0.0.1")) {
        val = DEFAULT_API_URL;
      }
    }
  } else if (process.env.NODE_ENV === "production") {
    if (!val || val.includes("localhost") || val.includes("127.0.0.1")) {
      val = DEFAULT_API_URL;
    }
  }

  return stripTrailingSlash(val);
}

const apiUrl = getResolvedApiUrl();
const apiVersion = clean(process.env.NEXT_PUBLIC_API_VERSION) ?? "v1";

export const env = {
  apiUrl,
  apiVersion,
  apiToken: clean(process.env.NEXT_PUBLIC_API_TOKEN),
  wsUrl: clean(process.env.NEXT_PUBLIC_WS_URL),
  appUrl: clean(process.env.NEXT_PUBLIC_APP_URL),
  supportEmail: clean(process.env.NEXT_PUBLIC_SUPPORT_EMAIL),
  domainSlug: clean(process.env.NEXT_PUBLIC_DOMAIN_SLUG) ?? "hoabl",
};

export const API_BASE_URL = apiUrl;
export const API_VERSION = apiVersion;
export const API_TOKEN = env.apiToken;
export const WS_URL = env.wsUrl;
export const SITE_URL =
  env.appUrl ?? (apiUrl ? new URL(apiUrl).origin : undefined);
export const SUPPORT_EMAIL = env.supportEmail;
export const DOMAIN_SLUG = env.domainSlug;

