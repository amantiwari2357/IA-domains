export class ApiError extends Error {
  public statusCode: number;
  public statusText: string;
  public data?: unknown;

  constructor(statusCode: number, statusText: string, data?: unknown) {
    super(`API Error ${statusCode} (${statusText})`);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.statusText = statusText;
    this.data = data;
  }
}
