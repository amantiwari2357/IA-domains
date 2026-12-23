import { AppError } from "@/lib/api";

export type SubmitFormResult =
  | { ok: true }
  | {
      ok: false
      statusCode?: number
      message: string
      fields?: Record<string, string>
    }

export async function submitForm<T>(
  data: T,
  mutateAsync: (data: T) => Promise<unknown>
): Promise<SubmitFormResult> {
  try {
    await mutateAsync(data)
    return { ok: true }
  } catch (error: unknown) {
    const err = error as AppError

    if (!err || typeof err.statusCode !== "number") {
      return {
        ok: false,
        message: "Something went wrong. Please try again.",
      }
    }

    return {
      ok: false,
      statusCode: err.statusCode,
      message: err.message || "Request failed",
      fields: err.fields,
    }
  }
}