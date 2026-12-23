export class ApiError extends Error {
  readonly status: number;
  readonly statusText: string;
  readonly data: unknown;

  constructor(status: number, statusText: string, data: unknown) {
    super(resolveMessage(status, statusText, data));
    this.name = "ApiError";
    this.status = status;
    this.statusText = statusText;
    this.data = data;
  }
}

function resolveMessage(status: number, statusText: string, data: unknown) {
  if (typeof data === "object" && data !== null && "message" in data) {
    const message = (data as { message: unknown }).message;
    if (typeof message === "string" && message.trim()) return message;
  }

  if (typeof data === "string" && data.trim()) return data;

  return statusText || `Request failed with status ${status}`;
}
