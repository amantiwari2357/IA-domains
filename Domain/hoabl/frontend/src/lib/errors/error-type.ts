import { AppError } from "@/lib/api";

function messageFromBody(body: unknown): string | undefined {
  if (body == null) return undefined;
  if (typeof body === "string") return body;
  if (typeof body !== "object") return undefined;
  const o = body as Record<string, unknown>;
  if (typeof o.message === "string") return o.message;
  if (typeof o.detail === "string") return o.detail;
  return undefined;
}

export function normalizeError(
  statusCode: number,
  body: unknown,
  statusText?: string,
): AppError {
  const fromBody = messageFromBody(body);
  const fromStatus = statusText?.trim() || undefined;
  const resolvedMessage = fromBody ?? fromStatus;

  let fields: Record<string, string> | undefined;
  if (body && typeof body === "object") {
    const o = body as { fields?: Record<string, string>; errors?: Record<string, string> };
    fields = o.fields ?? o.errors;
  }

  const payload = body != null ? body : undefined;

  const err = (type: string, fallback: string, extra?: { fields?: Record<string, string> }) =>
    new AppError({
      statusCode,
      type,
      message: resolvedMessage ?? fallback,
      data: payload,
      fields: extra?.fields,
    });

  

  switch (statusCode) {
    case 401:
      return err("AUTH_ERROR", "Unauthorized");

    case 403:
      return err("PERMISSION_ERROR", "Forbidden");

    case 404:
      return err("NOT_FOUND", "Resource not found");

    case 409:
      return err("CONFLICT", "Conflict");

    case 422:
      return err("VALIDATION_ERROR", "Validation failed", { fields });

    case 429:
      return err("RATE_LIMIT", "Too many requests");

    case 500:
    case 502:
    case 503:
    case 504:
      return err("SERVER_ERROR", `Request failed (${statusCode})`);

    default:
      return err("SERVER_ERROR", `Request failed (${statusCode})`);
  }
}
