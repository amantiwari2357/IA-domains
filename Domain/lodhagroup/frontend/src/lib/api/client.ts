import { toast } from "react-hot-toast";
import {
  forceClearAuthSession,
  loginPathFromDocumentCookie,
} from "@/lib/auth/clear-session";
import { API_ENDPOINT, BASE_URL } from "@/lib/constants/URL";
import {
  clearStoredTokens,
  persistTokensToStorage,
  readStoredAccessToken,
} from "@/lib/auth/token-storage";
import { normalizeError } from "@/lib/errors/error-type";


const GLOBAL_5XX_TOAST_ID = "api-5xx";
const GLOBAL_AUTH_EXPIRED_TOAST_ID = "api-auth-expired";
let authRedirectInProgress = false;

let logoutApiInFlight: Promise<void> | null = null;
const AUTH_BYPASS_PATH_PATTERNS = [
  /^user\/login$/i,
  /^user\/google-login$/i,
  /^agent\/auth\/agent-login\/?$/i,
  /^user\/signup$/i,
  /^user\/forgot-password$/i,
  /^auth\/forgot-password\/?$/i,
  /^user\/verify-otp$/i,
  /^user\/set-password$/i,
  /^auth\/reset-password$/i,
  /^auth\/verify-token$/i,
  /^agent\/auth\/agent-reset-password\/?$/i,
  
  /^user\/logout$/i,
  /^agent\/logout\/?$/i,
];

type ApiOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  query?: Record<string, string | number | boolean>;
  body?: unknown;
  headers?: HeadersInit;
  credentials?: RequestCredentials;
};

export type ApiResponse<T> = {
  statusCode: number;
  message: string | null;
  data: T;
};

export class AppError extends Error {
  statusCode: number;
  type: string;
  data?: unknown;
  fields?: Record<string, string>;

  constructor(params: {
    statusCode: number;
    type: string;
    message: string;
    data?: unknown;
    fields?: Record<string, string>;
  }) {
    super(params.message);
    this.name = "AppError";
    this.statusCode = params.statusCode;
    this.type = params.type;
    this.data = params.data;
    this.fields = params.fields;

    Object.setPrototypeOf(this, AppError.prototype);
  }
}

function backendOrigin(): string {
  return (
    process.env.INTERNAL_API_URL ??
    process.env.NEXT_PUBLIC_API_URL ??
    ""
  )
    .trim()
    .replace(/\/+$/, "");
}

function isFormDataBody(body: unknown): body is FormData {
  if (typeof FormData === "undefined" || body == null || typeof body !== "object") {
    return false;
  }
  if (body instanceof FormData) return true;
  return Object.prototype.toString.call(body) === "[object FormData]";
}

export async function api<T>(
  path: string,
  options: ApiOptions = {},
): Promise<ApiResponse<T>> {
  const { method = "GET", query, body, headers, credentials = "include" } = options;
  const isFormData = isFormDataBody(body);
  const cleanPath = path.replace(/^\/+/, "");

  const qs = query
    ? `?${new URLSearchParams(
        Object.entries(query).map(([k, v]) => [k, String(v)]),
      )}`
    : "";

  let url = `${BASE_URL}/${cleanPath}${qs}`;

  if (typeof window === "undefined") {
    const backend = backendOrigin();
    url = backend
      ? `${backend}/${cleanPath}${qs}`
      : new URL(
          url,
          process.env.NEXT_PUBLIC_APP_URL ??
            `http://localhost:${process.env.PORT ?? "3000"}`,
        ).toString();
  }

  const accessToken = await getAccessToken();
  const requestUrl = /^https?:\/\//i.test(url)
    ? url
    : new URL(url, typeof window === "undefined"
        ? (backendOrigin() || `http://localhost:${process.env.PORT ?? "3000"}`)
        : window.location.origin).toString();
  const isCrossOrigin =
    typeof window !== "undefined" &&
    new URL(requestUrl).origin !== window.location.origin;

  const requestHeaders = new Headers();
  if (!isFormData) {
    requestHeaders.set("Content-Type", "application/json");
  }
  const domainSlug = process.env.NEXT_PUBLIC_DOMAIN_SLUG?.trim();
  if (domainSlug) {
    requestHeaders.set("X-Domain", domainSlug);
  }
  if (accessToken && !isAuthEntryPath(path)) {
    requestHeaders.set("Authorization", `Bearer ${accessToken}`);
  }
  if (headers) {
    new Headers(headers).forEach((value, key) => {
      if (isFormData && key.toLowerCase() === "content-type") return;
      requestHeaders.set(key, value);
    });
  }

  const res = await fetch(requestUrl, {
    method,
    headers: requestHeaders,
    credentials: isCrossOrigin ? "omit" : credentials,
    body: body ? (isFormData ? body : JSON.stringify(body)) : undefined,
  });

  if (!res.ok) {
    const parsedBody = await safeParse(res);
    const normalized = normalizeError(res.status, parsedBody, res.statusText);
    if (normalized.statusCode === 401 && !shouldBypassForcedLogout(path)) {
      await triggerSessionLogoutBestEffort();
    }
    if (
      (normalized.statusCode === 401 || normalized.statusCode === 403) &&
      !shouldBypassForcedLogout(path)
    ) {
      notifyAuthExpired(normalized.message);
    } else if (
      (normalized.statusCode === 401 || normalized.statusCode === 403) &&
      isLogoutPath(path) &&
      typeof window !== "undefined"
    ) {
      forceClearAuthSession(loginPathFromDocumentCookie());
    }
    if (normalized.statusCode >= 500 && normalized.statusCode <= 599) {
      notifyServerError(normalized.message);
    }
    throw normalized;
  }

  if (res.status === 204) {
    return { statusCode: 204, message: null, data: null as T };
  }

  const parsedBody = await safeParse(res);

  if (!parsedBody) {
    if (res.status === 200) {
      return { statusCode: 200, message: null, data: null as T };
    }
    throw new AppError({
      statusCode: res.status,
      type: "SERVER_ERROR",
      message: res.statusText?.trim() || "Invalid server response",
    });
  }
  

  return parsedBody as ApiResponse<T>;
}

async function safeParse(response: Response) {
  const contentType = response.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return null;
  }

  try {
    return await response.json();
  } catch {
    return null;
  }
}


function notifyServerError(message: string) {
  if (typeof window === "undefined") return;
  toast.error(message, { id: GLOBAL_5XX_TOAST_ID });
}

function shouldBypassForcedLogout(path: string): boolean {
  const normalizedPath = path.trim().replace(/^\/+/, "");
  return (
    isLogoutPath(path) ||
    isAuthEntryPath(path) ||
    /^agent\/change-password\/?$/i.test(normalizedPath) ||
    /^agent\/profile\/profile\/?$/i.test(normalizedPath)
  );
}

function isLogoutPath(path: string): boolean {
  const normalizedPath = path.trim().replace(/^\/+/, "");
  return /^user\/logout$/i.test(normalizedPath) ||
    /^agent\/logout\/?$/i.test(normalizedPath);
}

function isAuthEntryPath(path: string): boolean {
  const normalizedPath = path.trim().replace(/^\/+/, "");
  return AUTH_BYPASS_PATH_PATTERNS.some((pattern) => pattern.test(normalizedPath));
}

function normalizeToken(raw: string | null | undefined): string | null {
  if (!raw) return null;
  let value = raw.trim();
  try {
    value = decodeURIComponent(value);
  } catch {
    
  }
  value = value.replace(/^"|"$/g, "").trim();
  if (/^bearer\s+/i.test(value)) {
    value = value.replace(/^bearer\s+/i, "").trim();
  }
  return value || null;
}

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const m = document.cookie.match(
    new RegExp(
      `(?:^|; )${name.replace(/[.$?*|{}()[\]\\/+^]/g, "\\$&")}=([^;]*)`,
    ),
  );
  return normalizeToken(m?.[1]);
}

async function hydrateAccessTokenFromServerCookie(): Promise<string | null> {
  if (typeof window === "undefined") return null;
  try {
    const res = await fetch("/api/auth/access-token", {
      method: "GET",
      credentials: "include",
    });
    if (!res.ok) return null;
    const body = (await res.json()) as { access?: string | null };
    const access = normalizeToken(body.access);
    if (!access) return null;
    persistTokensToStorage({ access });
    return access;
  } catch {
    return null;
  }
}

async function getAccessToken(): Promise<string | null> {
  const fromStorage = normalizeToken(readStoredAccessToken());
  if (fromStorage) return fromStorage;

  const fromDocument = readCookie("access_token");
  if (fromDocument) {
    persistTokensToStorage({ access: fromDocument });
    return fromDocument;
  }

  if (typeof window !== "undefined") {
    return hydrateAccessTokenFromServerCookie();
  }

  try {
    const { cookies } = await import("next/headers");
    const store = await cookies();
    return normalizeToken(store.get("access_token")?.value);
  } catch {
    return null;
  }
}


export function clearAuthCookiesClient() {
  clearStoredTokens();
  if (typeof document === "undefined") return;
  const keys = ["access_token", "refresh_token", "user_type"];
  for (const key of keys) {
    document.cookie = `${key}=; path=/; max-age=0; SameSite=Lax`;
  }
}





async function triggerSessionLogoutBestEffort(): Promise<void> {
  if (typeof window === "undefined") return;
  if (logoutApiInFlight) return logoutApiInFlight;

  logoutApiInFlight = (async () => {
    const rawType = readCookie("user_type") ?? "";
    const userType = rawType.replace(/^"|"$/g, "").trim().toUpperCase();
    const segment =
      userType === "AGENT"
        ? API_ENDPOINT.AUTH.AGENT_LOGOUT.replace(/^\/+/, "")
        : API_ENDPOINT.AUTH.LOGOUT.replace(/^\/+/, "");

    const url = `${BASE_URL}/${segment}`;
    const accessToken = readCookie("access_token");

    try {
      await fetch(url, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        },
      });
    } catch {
      
    }
  })().finally(() => {
    logoutApiInFlight = null;
  });

  return logoutApiInFlight;
}


function notifyAuthExpired(message: string) {
  if (typeof window === "undefined") return;
  if (authRedirectInProgress) return;
  authRedirectInProgress = true;

  clearAuthCookiesClient();
  toast.error(message || "Session expired. Please login again.", {
    id: GLOBAL_AUTH_EXPIRED_TOAST_ID,
  });
  forceClearAuthSession(loginPathFromDocumentCookie());
}

if (typeof window !== "undefined") {
  window.addEventListener("pageshow", () => {
    authRedirectInProgress = false;
  });
}

export { forceClearAuthSession, loginPathFromDocumentCookie };


export function isServerAppError(err: unknown): boolean {
  return (
    err instanceof AppError &&
    err.statusCode >= 500 &&
    err.statusCode <= 599
  );
}
