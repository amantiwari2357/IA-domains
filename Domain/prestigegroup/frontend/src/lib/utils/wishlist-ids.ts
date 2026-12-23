



export function extractWishlistPropertyIdFromRow(row: unknown): string | null {
  if (!row || typeof row !== "object") return null;
  const o = row as Record<string, unknown>;
  const v = o.property_id ?? o.id;
  if (v == null || v === "") return null;
  const s = String(v).trim();
  if (!s || s === "undefined" || s === "null") return null;
  return s;
}
