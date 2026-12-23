import { buildPropertyListingHref } from "./property-listing-path";

export type PublicPropertyDetailLinkInput = {
  slug?: string | null;
  id?: string | number | null;
  city?: string | null;
  listing_type?: string | null;
  property_type?: string | null;
  property_subtype?: string | null;
  configuration?: string | null;
};


export function pickSlugFromPublicRow(row: Record<string, unknown>): string {
  return typeof row.slug === "string" ? row.slug.trim() : "";
}

function buildPathForSegment(
  segment: string,
  input: PublicPropertyDetailLinkInput,
): string {
  const s = typeof input.slug === "string" ? input.slug.trim() : "";
  if (s) return `/${segment}/${encodeURIComponent(s)}`;
  const id = input.id;
  if (id != null && String(id).trim() !== "") {
    return `/property-details?id=${encodeURIComponent(String(id))}`;
  }
  return "/property-details";
}


export function buildExclusivePropertyDetailHref(
  input: PublicPropertyDetailLinkInput,
): string {
  return buildPathForSegment("exclusive-properties", input);
}


export function buildFeaturedPropertyDetailHref(
  input: PublicPropertyDetailLinkInput,
): string {
  return buildPathForSegment("featured-properties", input);
}




export function buildTrendingPropertyDetailHref(
  input: PublicPropertyDetailLinkInput,
): string {
  const s = typeof input.slug === "string" ? input.slug.trim() : "";
  return `/trending-properties/${encodeURIComponent(s)}`;
}


export function buildPublicPropertyDetailHref(
  input: PublicPropertyDetailLinkInput,
): string {
  const s = typeof input.slug === "string" ? input.slug.trim() : "";
  const city = typeof input.city === "string" ? input.city.trim() : "";
  if (s && city) {
    const listingPath = buildPropertyListingHref(city, {
      listing_type:
        typeof input.listing_type === "string" ? input.listing_type : undefined,
      property_type:
        typeof input.property_type === "string" ? input.property_type : undefined,
      property_subtype:
        typeof input.property_subtype === "string"
          ? input.property_subtype
          : undefined,
      configuration:
        typeof input.configuration === "string" ? input.configuration : undefined,
    });
    if (listingPath.trim()) {
      return `${listingPath}/${encodeURIComponent(s)}`;
    }
  }
  return buildPathForSegment("properties", input);
}

function hrefFromRow(
  row: Record<string, unknown>,
  build: (input: PublicPropertyDetailLinkInput) => string,
): string {
  const slug = pickSlugFromPublicRow(row);
  const id = row.id;
  return build({
    slug: slug || undefined,
    id: id as string | number | null | undefined,
    city: typeof row.city === "string" ? row.city : undefined,
    listing_type:
      typeof row.listing_type === "string" ? row.listing_type : undefined,
    property_type:
      typeof row.property_type === "string" ? row.property_type : undefined,
    property_subtype:
      typeof row.property_subtype === "string" ? row.property_subtype : undefined,
    configuration:
      typeof row.configuration === "string" ? row.configuration : undefined,
  });
}

export function buildExclusivePropertyDetailHrefFromRow(
  row: Record<string, unknown>,
): string {
  return hrefFromRow(row, buildExclusivePropertyDetailHref);
}

export function buildTrendingPropertyDetailHrefFromRow(
  row: Record<string, unknown>,
): string {
  return buildTrendingPropertyDetailHref({ slug: pickSlugFromPublicRow(row) });
}

type PublicPropertyCanonicalSource = {
  city?: unknown;
  listing_type?: unknown;
  property_type?: unknown;
  property_subtype?: unknown;
  configuration?: unknown;
};

function pickString(value: unknown): string | undefined {
  return typeof value === "string" && value.trim() ? value : undefined;
}

export function buildPublicPropertyCanonicalPath(
  slug: string,
  detail: PublicPropertyCanonicalSource | null | undefined,
): string {
  const s = typeof slug === "string" ? slug.trim() : "";
  if (!s || !detail) return "";
  const city = pickString(detail.city);
  if (!city) return "";
  return buildPublicPropertyDetailHref({
    slug: s,
    city,
    listing_type: pickString(detail.listing_type),
    property_type: pickString(detail.property_type),
    property_subtype: pickString(detail.property_subtype),
    configuration: pickString(detail.configuration),
  });
}


export function buildPublicDeveloperProfileHref(
  slug: string | null | undefined,
): string | null {
  const s = typeof slug === "string" ? slug.trim() : "";
  if (!s) return null;
  return `/developers/${encodeURIComponent(s)}`;
}
