import { amountConvertor } from "@/utils/priceConvertor";

export const RETAIL_PRICE_LABEL = "Retail Price";

const UNAVAILABLE_LABELS = new Set([
  "",
  "on_request",
  "on request",
  "n/a",
  "na",
  "null",
  "undefined",
  "none",
  "price on request",
  "enquire for pricing",
  "retail price",
]);

function parsePriceNumber(value: string): number | null {
  const cleaned = value.replace(/[,₹]/g, "").trim();
  if (!cleaned) return null;
  const numeric = Number(cleaned);
  if (!Number.isFinite(numeric)) return null;
  return numeric;
}

export function isPropertyPriceUnavailable(value: unknown): boolean {
  if (value === undefined || value === null) return true;
  const text = String(value).trim();
  if (!text) return true;
  if (UNAVAILABLE_LABELS.has(text.toLowerCase())) return true;
  const numeric = parsePriceNumber(text);
  if (numeric != null && numeric <= 0) return true;
  return false;
}

export function formatPropertyCardPrice(...candidates: unknown[]): string {
  for (const value of candidates) {
    if (isPropertyPriceUnavailable(value)) continue;
    const text = String(value).trim();
    const numeric = parsePriceNumber(text);
    if (numeric != null) {
      return `₹ ${amountConvertor(numeric)}`;
    }
    return text.startsWith("₹") ? text : `₹ ${text}`;
  }
  return RETAIL_PRICE_LABEL;
}

export function formatPropertyCardPriceFromListing(
  listing: Record<string, unknown> | null | undefined,
): string {
  if (!listing) return RETAIL_PRICE_LABEL;
  const total = formatPropertyCardPrice(
    listing.asking_price,
    listing.current_price,
    listing.price,
  );
  if (total !== RETAIL_PRICE_LABEL) return total;

  const perSqft = formatPropertyCardPrice(listing.price_per_sqft);
  if (perSqft === RETAIL_PRICE_LABEL) return RETAIL_PRICE_LABEL;
  return `${perSqft} / sq.ft.`;
}
