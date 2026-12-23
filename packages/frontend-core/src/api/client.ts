import { ApiError } from "./errors.js";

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

export function createApiClient(config: {
  baseUrl: string;
  domainSlug?: string;
  authToken?: string;
}) {
  const resolvedBase = (config.baseUrl || "http://localhost:8000/api").replace(/\/+$/, "");

  function joinUrl(base: string, path: string): string {
    if (/^https?:\/\//.test(path)) return path;
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    return `${base}${normalizedPath}`;
  }

  function buildUrl(path: string, params?: QueryParams): string {
    const url = joinUrl(resolvedBase, path);
    if (!params) return url;
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null) {
        search.set(key, String(value));
      }
    }
    const query = search.toString();
    return query ? (url.includes("?") ? `${url}&${query}` : `${url}?${query}`) : url;
  }

  async function request<T>(
    method: string,
    path: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { params, body, timeoutMs, headers, signal, unwrap = true, ...rest } = options;
    const url = buildUrl(path, params);
    const isFormData = typeof FormData !== "undefined" && body instanceof FormData;

    const controller = timeoutMs ? new AbortController() : undefined;
    const timeoutId = controller && timeoutMs ? setTimeout(() => controller.abort(), timeoutMs) : undefined;

    const requestHeaders = new Headers(headers);
    requestHeaders.set("Accept", "application/json");
    if (config.domainSlug && !requestHeaders.has("X-Domain")) {
      requestHeaders.set("X-Domain", config.domainSlug);
    }
    if (config.authToken && !requestHeaders.has("Authorization") && !path.includes("/public/")) {
      requestHeaders.set("Authorization", `Bearer ${config.authToken}`);
    }
    if (body !== undefined && body !== null && !isFormData && !requestHeaders.has("Content-Type")) {
      requestHeaders.set("Content-Type", "application/json");
    }

    try {
      const response = await fetch(url, {
        ...rest,
        method,
        signal: controller?.signal || signal,
        headers: requestHeaders,
        body: body === undefined || body === null ? undefined : (isFormData || typeof body === "string" ? (body as any) : JSON.stringify(body)),
      });

      const contentType = response.headers.get("content-type") ?? "";
      const parsed = contentType.includes("application/json") ? await response.json() : await response.text();

      if (!response.ok) {
        throw new ApiError(response.status, response.statusText, parsed);
      }
      if (response.status === 204) return undefined as T;

      if (!unwrap) {
        if (parsed && typeof parsed === "object" && "statusCode" in parsed && (parsed.statusCode < 200 || parsed.statusCode >= 300)) {
          throw new ApiError(parsed.statusCode, response.statusText, parsed);
        }
        return parsed as T;
      }

      if (parsed && typeof parsed === "object" && "statusCode" in parsed && "data" in parsed) {
        const envelope = parsed as Envelope<T>;
        if (envelope.statusCode < 200 || envelope.statusCode >= 300) {
          throw new ApiError(envelope.statusCode, response.statusText, parsed);
        }
        return envelope.data;
      }
      return parsed as T;
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
    }
  }

  return {
    get: <T>(path: string, options?: RequestOptions) => request<T>("GET", path, options),
    post: <T>(path: string, options?: RequestOptions) => request<T>("POST", path, options),
    put: <T>(path: string, options?: RequestOptions) => request<T>("PUT", path, options),
    patch: <T>(path: string, options?: RequestOptions) => request<T>("PATCH", path, options),
    delete: <T>(path: string, options?: RequestOptions) => request<T>("DELETE", path, options),
  };
}
