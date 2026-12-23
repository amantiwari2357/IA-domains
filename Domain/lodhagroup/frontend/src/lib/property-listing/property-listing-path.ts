import { HEADER_DEFAULT_CITY } from "@/lib/constants";


export const ALL_INDIA_LISTING_SLUG = "india";
const DEFAULT_LISTING_CONFIGURATION_SLUG = "all";
const DEFAULT_LISTING_PROPERTY_TYPE_SLUG = "property";
const DEFAULT_LISTING_PROPERTY_SUBTYPE_SLUG = "property";
const LISTING_TYPE_SLUGS = ["sale"] as const;
const CONFIGURATION_SLUGS = [
  DEFAULT_LISTING_CONFIGURATION_SLUG,
  "1-bhk",
  "2-bhk",
  "3-bhk",
  "4-bhk",
] as const;
const PROPERTY_TYPE_SLUGS = [
  DEFAULT_LISTING_PROPERTY_TYPE_SLUG,
  "residential",
  "commercial",
  "land",
  "industrial",
] as const;


export function isAllIndiaListingSlug(slug: string): boolean {
  const citySlug = extractCitySlugFromListingSegment(slug);
  return citySlug === ALL_INDIA_LISTING_SLUG;
}


export function cityNameToListingSlug(cityName: string): string {
  return cityName
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function listingSlugToDisplayCity(slug: string): string {
  const s = decodeURIComponent(slug.trim()).replace(/-/g, " ").trim();
  if (!s) return HEADER_DEFAULT_CITY;
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}


export function buildRealEstateInCityPath(cityName: string): string {
  const t = cityName?.trim();
  const citySlug = t ? cityNameToListingSlug(t) : ALL_INDIA_LISTING_SLUG;
  const effectiveCitySlug = citySlug || ALL_INDIA_LISTING_SLUG;
  return `/${DEFAULT_LISTING_CONFIGURATION_SLUG}-${DEFAULT_LISTING_PROPERTY_TYPE_SLUG}-${DEFAULT_LISTING_PROPERTY_SUBTYPE_SLUG}-in-${effectiveCitySlug}`;
}

function slugToken(value: string | undefined): string {
  return (value ?? "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function slugOptions(values: readonly string[]): string[] {
  return values
    .map((value) => slugToken(value))
    .filter(Boolean)
    .sort((a, b) => b.length - a.length);
}

function buildListingSeoSegment(
  cityName: string,
  query: PropertyListingQueryParams,
): string {
  const configuration =
    slugToken(query.configuration) || DEFAULT_LISTING_CONFIGURATION_SLUG;
  const propertyType =
    slugToken(query.property_type) || DEFAULT_LISTING_PROPERTY_TYPE_SLUG;
  const propertySubtype =
    slugToken(query.property_subtype) || DEFAULT_LISTING_PROPERTY_SUBTYPE_SLUG;
  const citySlug =
    cityNameToListingSlug(cityName.trim()) || ALL_INDIA_LISTING_SLUG;
  const baseSegment = `${configuration}-${propertyType}-${propertySubtype}-in-${citySlug}`;
  return baseSegment;
}

export type ListingSeoSegmentParts = {
  configuration: string;
  propertyType: string;
  propertySubtype: string;
  citySlug: string;
  listingType?: string;
} | null;


export function parseListingSeoSegment(segment: string): ListingSeoSegmentParts {
  let s = decodeURIComponent(segment.trim()).toLowerCase();
  let listingType: string | undefined;

  const legacyListingMarker = "-for-";
  const legacyListingIndex = s.lastIndexOf(legacyListingMarker);
  if (legacyListingIndex > -1) {
    const candidate = s.slice(legacyListingIndex + legacyListingMarker.length);
    if (LISTING_TYPE_SLUGS.includes(candidate as (typeof LISTING_TYPE_SLUGS)[number])) {
      listingType = candidate;
      s = s.slice(0, legacyListingIndex);
    }
  }

  const cityMarker = "-in-";
  const cityIndex = s.lastIndexOf(cityMarker);
  if (cityIndex < 1) return null;

  const filterSlug = s.slice(0, cityIndex);
  const citySlug = s.slice(cityIndex + cityMarker.length);
  if (!filterSlug || !citySlug) return null;

  const configurationOptions = slugOptions(CONFIGURATION_SLUGS);
  const propertyTypeOptions = slugOptions(PROPERTY_TYPE_SLUGS);

  for (const configuration of configurationOptions) {
    if (filterSlug !== configuration && !filterSlug.startsWith(`${configuration}-`)) {
      continue;
    }

    const afterConfiguration =
      filterSlug === configuration ? "" : filterSlug.slice(configuration.length + 1);

    for (const propertyType of propertyTypeOptions) {
      if (
        afterConfiguration !== propertyType &&
        !afterConfiguration.startsWith(`${propertyType}-`)
      ) {
        continue;
      }

      const propertySubtype =
        afterConfiguration === propertyType
          ? DEFAULT_LISTING_PROPERTY_SUBTYPE_SLUG
          : afterConfiguration.slice(propertyType.length + 1);

      if (!propertySubtype) return null;

      return {
        configuration,
        propertyType,
        propertySubtype,
        citySlug,
        listingType,
      };
    }
  }

  return null;
}


export function extractCitySlugFromListingSegment(segment: string): string {
  const parsed = parseListingSeoSegment(segment);
  if (parsed?.citySlug) return parsed.citySlug;
  return cityNameToListingSlug(decodeURIComponent(segment.trim()).toLowerCase());
}

export type PropertyListingQueryParams = {
  search?: string;
  listing_type?: string;
  property_type?: string;
  property_subtype?: string;
  configuration?: string;
  list_by?: string;
  
  developer_name?: string;
  
  budget_min?: string;
  budget_max?: string;
  posession?: string;
};

export function buildPropertyListingHref(
  cityName: string,
  query: PropertyListingQueryParams,
): string {
  const seoSegment = buildListingSeoSegment(cityName, query);
  const path = `/${seoSegment}`;
  const sp = new URLSearchParams();
  if (query.search?.trim()) sp.set("search", query.search.trim());
  
  if (query.list_by?.trim()) sp.set("list_by", query.list_by.trim());
  if (query.budget_min?.trim()) sp.set("budget_min", query.budget_min.trim());
  if (query.budget_max?.trim()) sp.set("budget_max", query.budget_max.trim());
  if (query.posession?.trim()) sp.set("posession", query.posession.trim());

  const devName = (query.developer_name?.trim() ?? "").replace(/\s+/g, " ");
  const baseQs = sp.toString();
  const devQs = devName ? `developer_name=${encodeURIComponent(devName)}` : "";
  const qs = [baseQs, devQs].filter(Boolean).join("&");
  return qs ? `${path}?${qs}` : path;
}


export const PUBLIC_PROPERTY_LISTING_DEFAULT_PATH = buildRealEstateInCityPath(HEADER_DEFAULT_CITY);
