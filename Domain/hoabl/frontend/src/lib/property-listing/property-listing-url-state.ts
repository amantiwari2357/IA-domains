import { fields, PROPERTY_TYPES } from "@/schema/properties.schema";

export const PUBLIC_PROPERTY_LISTING_PER_PAGE = 15;


export type PropertyListingUrlState = {
  city: string;
  search?: string;
  listing_type?: string;
  property_type?: string;
  property_subtype?: string;
  
  posession?: string;
  age_of_property?: string;
  
  amenities?: string[];
  configuration?: string;
  budget_min?: string;
  budget_max?: string;
  developer?: string;
  
  developer_name?: string;
  
  developer_id?: string;
  commute_search?: string;
  sorting?: string;
  list_by?: string;
  
  page?: number;
  per_page?: number;
};

function pickSearchParam(
  sp: Record<string, string | string[] | undefined>,
  key: string,
): string | undefined {
  const v = sp[key];
  if (v === undefined) return undefined;
  if (Array.isArray(v)) {
    const parts = v.filter((s) => s !== "");
    if (parts.length === 0) return undefined;
    return parts.join(", ");
  }
  return v === "" ? undefined : v;
}

function parsePageParam(
  sp: Record<string, string | string[] | undefined>,
): number {
  const raw = pickSearchParam(sp, "page");
  if (!raw) return 1;
  const n = Number.parseInt(raw, 10);
  if (!Number.isFinite(n) || n < 1) return 1;
  return n;
}


export function ensureListingPaginationSearchParams(
  sp: URLSearchParams,
  page?: number,
): void {
  sp.delete("per_page");
  if (page != null && page > 1) sp.set("page", String(page));
  else sp.delete("page");
}

function pickAmenitiesParam(
  sp: Record<string, string | string[] | undefined>,
): string[] | undefined {
  const raw = pickSearchParam(sp, "amenities");
  if (!raw) return undefined;
  const parts = raw
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : undefined;
}

function slugToken(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function resolveFromOptions(slug: string | undefined, options: readonly string[]): string | undefined {
  if (!slug) return undefined;
  const match = options.find((opt) => slugToken(opt) === slugToken(slug));
  return match;
}

export type ListingSlugDefaults = {
  configuration?: string;
  property_type?: string;
  property_subtype?: string;
  listing_type?: string;
};

export function buildPropertyListingUrlState(
  cityDisplayName: string,
  searchParams: Record<string, string | string[] | undefined>,
  slugDefaults?: ListingSlugDefaults,
): PropertyListingUrlState {
  const listingTypeFromSlug = resolveFromOptions(
    slugDefaults?.listing_type,
    fields.listing_type.options,
  );
  const propertyTypeFromSlug = resolveFromOptions(
    slugDefaults?.property_type,
    PROPERTY_TYPES.map((p) => p.value),
  );
  const propertySubtypeFromSlug = resolveFromOptions(
    slugDefaults?.property_subtype,
    fields.property_subtype.options,
  );
  const configurationFromSlug = resolveFromOptions(
    slugDefaults?.configuration,
    fields.configuration.options,
  );

  return {
    city: cityDisplayName,
    search: pickSearchParam(searchParams, "search"),
    listing_type: pickSearchParam(searchParams, "listing_type") ?? listingTypeFromSlug,
    property_type: pickSearchParam(searchParams, "property_type") ?? propertyTypeFromSlug,
    property_subtype:
      pickSearchParam(searchParams, "property_subtype") ?? propertySubtypeFromSlug,
    posession: pickSearchParam(searchParams, "posession"),
    age_of_property: pickSearchParam(searchParams, "age_of_property"),
    amenities: pickAmenitiesParam(searchParams),
    configuration: pickSearchParam(searchParams, "configuration") ?? configurationFromSlug,
    budget_min: pickSearchParam(searchParams, "budget_min"),
    budget_max: pickSearchParam(searchParams, "budget_max"),
    developer: pickSearchParam(searchParams, "developer"),
    developer_name: pickSearchParam(searchParams, "developer_name"),
    developer_id: pickSearchParam(searchParams, "developer_id"),
    commute_search: pickSearchParam(searchParams, "commute_search"),
    sorting: pickSearchParam(searchParams, "sorting"),
    list_by: pickSearchParam(searchParams, "list_by"),
    page: parsePageParam(searchParams),
    per_page: PUBLIC_PROPERTY_LISTING_PER_PAGE,
  };
}
