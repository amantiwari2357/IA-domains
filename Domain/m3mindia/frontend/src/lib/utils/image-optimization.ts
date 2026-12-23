
export function shouldBypassImageOptimization(src: string): boolean {
  if (!src.startsWith("http")) return false;
  return (
    /^https?:\/\/localhost(?::|$|\/)/.test(src) ||
    /^https?:\/\/127\./.test(src) ||
    /^https?:\/\/(192\.168\.|10\.|172\.(1[6-9]|2\d|3[0-1])\.)/.test(src)
  );
}
