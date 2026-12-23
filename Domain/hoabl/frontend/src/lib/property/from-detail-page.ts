import {
  detailPageCreateDefaults,
  type DetailPageCreateForm,
} from "@/schema/detail-page-create.schema";
import type { PropertyDetailPage } from "@/types/property-detail-page.type";

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function text(value: unknown): string {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

function pick(...values: unknown[]): string {
  for (const value of values) {
    const next = text(value);
    if (next) return next;
  }
  return "";
}

function idOf(value: unknown): string | undefined {
  const id = text(value);
  return id || undefined;
}

function asList<T>(value: unknown): T[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is T => Boolean(item) && typeof item === "object");
  }
  if (value && typeof value === "object") return [value as T];
  return [];
}

function firstRecord(value: unknown): Record<string, unknown> | null {
  return asList<Record<string, unknown>>(value)[0] ?? null;
}

function looksLikeDetailPage(value: unknown): value is Record<string, unknown> {
  const rec = asRecord(value);
  if (!rec) return false;
  return (
    rec.property != null ||
    rec.title != null ||
    rec.overview != null ||
    rec.growth_pillars != null ||
    rec.virtual_tour != null ||
    rec.main_image != null ||
    rec.locality != null ||
    rec.faqs != null
  );
}

export function unwrapPropertyDetailPage(raw: unknown): PropertyDetailPage | null {
  if (!raw || typeof raw !== "object") return null;
  const root = raw as Record<string, unknown>;
  const nested = root.data;
  const inner =
    asRecord(nested) && asRecord((nested as Record<string, unknown>).data)
      ? (nested as Record<string, unknown>).data
      : null;

  const candidates = [nested, inner, root];
  for (const candidate of candidates) {
    if (looksLikeDetailPage(candidate)) return candidate as PropertyDetailPage;
  }
  for (const candidate of candidates) {
    const rec = asRecord(candidate);
    if (rec?.id != null) return rec as PropertyDetailPage;
  }
  return null;
}

function imageUrl(value: unknown): string {
  if (typeof value === "string") return text(value);
  const rec = asRecord(value);
  if (!rec) return "";
  return pick(rec.image, rec.url, rec.src, rec.main_image);
}

function imageUrls(value: unknown): string[] {
  if (!Array.isArray(value)) {
    const one = imageUrl(value);
    return one ? [one] : [];
  }
  return value.map(imageUrl).filter(Boolean);
}

function amenitiesFromCms(value: unknown): DetailPageCreateForm["amenities"] {
  if (typeof value === "string" && text(value)) {
    return [{ name: text(value), title: text(value), description: "", image: null }];
  }
  if (Array.isArray(value) && value.every((item) => typeof item === "string")) {
    return value
      .map((name) => text(name))
      .filter(Boolean)
      .map((name) => ({ name, title: name, description: "", image: null }));
  }
  return asList<Record<string, unknown>>(value).map((item) => ({
    name: text(item.name),
    title: text(item.title || item.name),
    description: text(item.description || item.text),
    image: text(item.image || item.icon || item.amenity_image) || null,
  }));
}

function sectionRows(value: unknown, keys: string[]): unknown {
  if (Array.isArray(value)) return value;
  const rec = asRecord(value);
  if (!rec) return [];
  for (const key of keys) {
    if (rec[key] != null) return rec[key];
  }
  return [];
}

export function detailPageToForm(page: PropertyDetailPage): DetailPageCreateForm {
  const row = page as PropertyDetailPage & Record<string, unknown>;
  const nested = asRecord(row.property) ?? {};
  const overview = firstRecord(row.overview);
  const virtualTour = firstRecord(row.virtual_tour);
  const growth = asRecord(row.growth_pillars) ?? {};
  const faith = asRecord(row.faith_fuels_fortune) ?? {};
  const book = asRecord(row.book_a_call) ?? {};
  const ownership = asRecord(row.property_ownership) ?? {};
  const branded = asRecord(row.branded_land) ?? {};
  const faqs = asRecord(row.faqs) ?? {};

  const field = (key: string) => pick(row[key], nested[key]);

  return {
    property: {
      title: field("title"),
      description: field("description"),
      locality: field("locality"),
      address: field("address"),
      city: field("city"),
      state: field("state"),
      pincode: field("pincode"),
      listing_type:
        field("listing_type") || detailPageCreateDefaults.property.listing_type,
      property_type:
        field("property_type") || detailPageCreateDefaults.property.property_type,
      floor_no: field("floor_no"),
      total_floors: field("total_floors"),
      plot_area: field("plot_area"),
      plot_area_unit: field("plot_area_unit"),
      price_per_sqft: field("price_per_sqft"),
      flagship: field("flagship"),
    },
    overview: {
      overview_title: text(overview?.overview_title),
      overview_description: text(overview?.overview_description),
    },
    virtual_tour: {
      virtual_title: text(virtualTour?.virtual_title),
      virtual_description: text(virtualTour?.virtual_description),
    },
    amenities: amenitiesFromCms(row.amenities ?? nested.amenities),
    media: {
      main_image: field("main_image") || null,
      property_images: imageUrls(row.property_images ?? nested.property_images),
      project_logo: pick(row.logo, nested.logo, row.project_logo) || null,
      spotlight_image: text(overview?.overview_image) || null,
      landmark_image: text(virtualTour?.virtual_image) || null,
    },
    growth_pillars: {
      title: text(growth.title),
      subtitle: text(growth.subtitle),
      pillars: asList<Record<string, unknown>>(
        sectionRows(row.growth_pillars, ["pillars"]),
      ).map((item, index) => ({
        id: idOf(item.id),
        label: text(item.label),
        description: text(item.description),
        order: Number.isFinite(Number(item.order)) ? Number(item.order) : index,
        is_active: item.is_active !== false,
        image: text(item.image) || null,
      })),
    },
    faith_fuels_fortune: {
      title: text(faith.title),
      highlights: asList<Record<string, unknown>>(
        sectionRows(row.faith_fuels_fortune, ["highlights"]),
      ).map((item, index) => ({
        id: idOf(item.id),
        title: text(item.title),
        description: text(item.description),
        order: Number.isFinite(Number(item.order)) ? Number(item.order) : index,
        is_active: item.is_active !== false,
        image: text(item.image) || null,
      })),
    },
    book_a_call: {
      title: text(book.title),
      subtitle: text(book.subtitle),
      benefits: asList<Record<string, unknown>>(
        sectionRows(row.book_a_call, ["benefits"]),
      ).map((item, index) => ({
        id: idOf(item.id),
        text: text(item.text),
        order: Number.isFinite(Number(item.order)) ? Number(item.order) : index,
        is_active: item.is_active !== false,
      })),
    },
    property_ownership: {
      title: text(ownership.title),
      cta_text: text(ownership.cta_text),
      steps: asList<Record<string, unknown>>(
        sectionRows(row.property_ownership, ["steps"]),
      ).map((item, index) => ({
        id: idOf(item.id),
        step_number: text(item.step_number),
        title: text(item.title),
        description: text(item.description),
        duration: text(item.duration),
        order: Number.isFinite(Number(item.order)) ? Number(item.order) : index,
        is_active: item.is_active !== false,
      })),
    },
    branded_land: {
      title: text(branded.title),
      features: asList<Record<string, unknown>>(
        sectionRows(row.branded_land, ["features"]),
      ).map((item, index) => ({
        id: idOf(item.id),
        title: text(item.title),
        description: text(item.description),
        order: Number.isFinite(Number(item.order)) ? Number(item.order) : index,
        is_active: item.is_active !== false,
        icon: text(item.icon) || null,
        image: text(item.image) || null,
      })),
    },
    faqs: {
      title: text(faqs.title),
      intro: text(faqs.intro),
      items: asList<Record<string, unknown>>(
        sectionRows(row.faqs, ["items", "faqs"]),
      ).map((item) => ({
        id: idOf(item.id),
        question: text(item.question),
        answer: text(item.answer),
      })),
    },
  };
}
