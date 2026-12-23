import { isPropertyPriceUnavailable } from "@/lib/property/format-property-card-price";

export type SimilarProjectCard = {
  id: string;
  title: string;
  location: string;
  price: string;
  image: string;
  ctaText: string;
  order: number;
  isActive: boolean;
};

export type SimilarProjectLink = {
  property_id: string;
  cta_text: string;
  order: number;
  is_active: boolean;
};

export const DEFAULT_SIMILAR_PROJECT_CTA = "Retail Price";

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function text(value: unknown): string {
  return value == null ? "" : String(value).trim();
}

function firstAvailablePrice(...values: unknown[]): string {
  for (const value of values) {
    if (!isPropertyPriceUnavailable(value)) return text(value);
  }
  return "";
}

function nestedProperty(row: Record<string, unknown>): Record<string, unknown> {
  return asRecord(row.property) ?? asRecord(row.listing) ?? row;
}

function extractSimilarRows(raw: unknown): unknown[] {
  if (raw == null) return [];
  if (Array.isArray(raw)) return raw;
  const root = asRecord(raw);
  if (!root) return [];

  if (Array.isArray(root.similar_projects)) return root.similar_projects;
  if (Array.isArray(root.results)) return root.results;
  if (Array.isArray(root.data)) return root.data;

  const data = asRecord(root.data);
  if (!data) return [];
  if (Array.isArray(data.similar_projects)) return data.similar_projects;
  if (Array.isArray(data.results)) return data.results;
  return [];
}

function flagOn(value: unknown, fallback = true): boolean {
  if (value === undefined || value === null) return fallback;
  return (
    value === true ||
    value === 1 ||
    value === "1" ||
    String(value).toLowerCase() === "true"
  );
}

function imageFromRow(row: Record<string, unknown>): string {
  const images = row.property_images;
  if (typeof images === "string" && images.trim()) return images.trim();
  if (Array.isArray(images) && images.length) {
    const first = images[0];
    if (typeof first === "string") return first.trim();
    const nested = asRecord(first);
    return text(nested?.image || nested?.url);
  }
  const main = row.main_image;
  if (typeof main === "string") return main.trim();
  if (Array.isArray(main) && typeof main[0] === "string") return main[0].trim();
  return text(row.logo || row.image || row.overview_image);
}

export function normalizeSimilarProjects(raw: unknown): SimilarProjectCard[] {
  return extractSimilarRows(raw)
    .map((item, index) => {
      const row = asRecord(item);
      if (!row) return null;
      const property = nestedProperty(row);
      const id = text(property.id || row.property_id || row.id);
      if (!id) return null;
      const locality = text(property.locality || row.locality);
      const city = text(property.city || row.city);
      const address = text(property.address || row.address);
      const location = [locality, city].filter(Boolean).join(", ") || address;
      const orderRaw = Number(row.order);
      return {
        id,
        title: text(property.title || property.project_name || row.title) || "Property",
        location,
        price: firstAvailablePrice(
          property.asking_price,
          property.current_price,
          property.price,
          property.price_per_sqft,
          row.asking_price,
          row.current_price,
          row.price,
          row.price_per_sqft,
        ),
        image: imageFromRow(property) || imageFromRow(row),
        ctaText: text(row.cta_text) || DEFAULT_SIMILAR_PROJECT_CTA,
        order: Number.isFinite(orderRaw) ? orderRaw : index,
        isActive: flagOn(row.is_active, true),
      };
    })
    .filter((item): item is SimilarProjectCard => Boolean(item));
}

export function toSimilarProjectLinks(
  selectedIds: string[],
  existing: SimilarProjectCard[],
): SimilarProjectLink[] {
  const byId = new Map(existing.map((item) => [item.id, item]));
  return selectedIds.map((propertyId, index) => {
    const current = byId.get(propertyId);
    return {
      property_id: propertyId,
      cta_text: current?.ctaText || DEFAULT_SIMILAR_PROJECT_CTA,
      order: index,
      is_active: current?.isActive ?? true,
    };
  });
}
