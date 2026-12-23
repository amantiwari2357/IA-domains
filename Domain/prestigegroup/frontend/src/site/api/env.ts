function clean(value: string | undefined) {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

function stripTrailingSlash(url: string) {
  return url.replace(/\/+$/, "");
}

/** Django backend â€” used when NEXT_PUBLIC_API_URL is missing so fetches never hit Next.js. */
export const DEFAULT_API_URL = "http://localhost:8000";

const apiUrl = stripTrailingSlash(
  clean(process.env.NEXT_PUBLIC_API_URL) ??
    clean(process.env.NEXT_PUBLIC_API_BASE_URL) ??
    DEFAULT_API_URL
);
const apiVersion = clean(process.env.NEXT_PUBLIC_API_VERSION) ?? "v1";

export const env = {
  apiUrl,
  apiVersion,
  apiToken: clean(process.env.NEXT_PUBLIC_API_TOKEN),
  wsUrl: clean(process.env.NEXT_PUBLIC_WS_URL),
  appUrl: clean(process.env.NEXT_PUBLIC_APP_URL),
  supportEmail: clean(process.env.NEXT_PUBLIC_SUPPORT_EMAIL),
  domainSlug: clean(process.env.NEXT_PUBLIC_DOMAIN_SLUG) ?? "prestigegroup",
};

export const API_BASE_URL = apiUrl;
export const API_VERSION = apiVersion;
export const API_TOKEN = env.apiToken;
export const WS_URL = env.wsUrl;
export const SITE_URL =
  env.appUrl ?? (apiUrl ? new URL(apiUrl).origin : undefined);
export const SUPPORT_EMAIL = env.supportEmail;
export const DOMAIN_SLUG = env.domainSlug;

