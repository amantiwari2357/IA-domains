import { API_BASE_URL, API_TOKEN, DEFAULT_API_URL } from "@/site/api/env";
import { ApiError } from "@/site/api/errors";

export type QueryParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export type RequestOptions = Omit<RequestInit, "body" | "method"> & {
  params?: QueryParams;
  body?: unknown;
  timeoutMs?: number;
  unwrap?: boolean;
};

type Envelope<T> = {
  statusCode: number;
  message: string | null;
  data: T;
};

async function request<T>(
  method: string,
  path: string,
  options: RequestOptions = {}
): Promise<T> {
  const { params, body, timeoutMs, headers, signal, unwrap = true, ...rest } =
    options;
  const url = buildUrl(path, params);
  const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

  const controller = timeoutMs ? new AbortController() : undefined;
  const timeoutId =
    controller && timeoutMs
      ? setTimeout(() => controller.abort(), timeoutMs)
      : undefined;

  const mergedSignal = mergeSignals(signal, controller?.signal);

  const requestHeaders = new Headers(headers);
  requestHeaders.set("Accept", "application/json");
  if (!requestHeaders.has("X-Domain")) {
    requestHeaders.set("X-Domain", "elangroup");
  }
  if (
    API_TOKEN &&
    !requestHeaders.has("Authorization") &&
    !path.includes("/public/")
  ) {
    requestHeaders.set("Authorization", `Bearer ${API_TOKEN}`);
  }
  const hasBody = body !== undefined && body !== null;
  if (hasBody && !isFormData && !requestHeaders.has("Content-Type")) {
    requestHeaders.set("Content-Type", "application/json");
  }
  if (isFormData) {
    requestHeaders.delete("Content-Type");
  }

  try {
    const response = await fetch(url, {
      ...rest,
      method,
      signal: mergedSignal,
      headers: requestHeaders,
      body: encodeBody(body, isFormData),
    });

    const parsed = await parseBody(response);

    if (!response.ok) {
      throw new ApiError(response.status, response.statusText, parsed);
    }

    if (response.status === 204) return undefined as T;

    if (!unwrap) {
      if (isEnvelope(parsed) && (parsed.statusCode < 200 || parsed.statusCode >= 300)) {
        throw new ApiError(parsed.statusCode, response.statusText, parsed);
      }
      return parsed as T;
    }

    return unwrapEnvelope<T>(parsed, response.statusText);
  } finally {
    if (timeoutId) clearTimeout(timeoutId);
  }
}

function unwrapEnvelope<T>(parsed: unknown, statusText: string): T {
  if (!isEnvelope(parsed)) {
    return parsed as T;
  }

  if (parsed.statusCode < 200 || parsed.statusCode >= 300) {
    throw new ApiError(parsed.statusCode, statusText, parsed);
  }

  return parsed.data as T;
}

function isEnvelope(value: unknown): value is Envelope<unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    "statusCode" in value &&
    typeof (value as Envelope<unknown>).statusCode === "number" &&
    "data" in value
  );
}

function buildUrl(path: string, params?: QueryParams) {
  const url = joinUrl(API_BASE_URL, path);

  if (!params) return url;

  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null) continue;
    search.set(key, String(value));
  }

  const query = search.toString();
  if (!query) return url;

  return url.includes("?") ? `${url}&${query}` : `${url}?${query}`;
}

function joinUrl(base: string, path: string) {
  if (/^https?:\/\//.test(path)) return path;

  let effectiveBase = base || DEFAULT_API_URL;
  if (typeof window !== "undefined" && !window.location.hostname.includes("localhost") && !window.location.hostname.includes("127.0.0.1")) {
    if (effectiveBase.includes("localhost:8000") || !effectiveBase) {
      effectiveBase = "https://api.investorsavenue.co.in";
    }
  }

  const resolvedBase = effectiveBase.replace(/\/+$/, "");
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;

  return `${resolvedBase}${normalizedPath}`;
}

function encodeBody(body: unknown, isFormData: boolean) {
  if (body === undefined || body === null) return undefined;
  if (isFormData) return body as FormData;
  if (typeof body === "string") return body;
  return JSON.stringify(body);
}

async function parseBody(response: Response) {
  const contentType = response.headers.get("content-type") ?? "";

  if (contentType.includes("application/json")) {
    return response.json();
  }

  const text = await response.text();
  return text.length ? text : null;
}

function mergeSignals(
  userSignal?: AbortSignal | null,
  timeoutSignal?: AbortSignal
) {
  if (!userSignal) return timeoutSignal;
  if (!timeoutSignal) return userSignal;
  if (typeof AbortSignal.any === "function") {
    return AbortSignal.any([userSignal, timeoutSignal]);
  }
  return timeoutSignal;
}

export const apiClient = {
  get<T>(path: string, options?: RequestOptions) {
    return request<T>("GET", path, options);
  },
  post<T>(path: string, options?: RequestOptions) {
    return request<T>("POST", path, options);
  },
  put<T>(path: string, options?: RequestOptions) {
    return request<T>("PUT", path, options);
  },
  patch<T>(path: string, options?: RequestOptions) {
    return request<T>("PATCH", path, options);
  },
  delete<T>(path: string, options?: RequestOptions) {
    return request<T>("DELETE", path, options);
  },
};
