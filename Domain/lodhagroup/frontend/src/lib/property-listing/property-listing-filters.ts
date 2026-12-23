import {
  ensureListingPaginationSearchParams,
  type PropertyListingUrlState,
} from "@/lib/property-listing/property-listing-url-state";

export type PublicPropertyFiltersState = {
  listing_type: string;
  property_type: string;
  property_subtype: string;
  posession: string;
  age_of_property: string;
  amenities: string[];
  configuration: string;
  budget_min: string;
  budget_max: string;
  developer: string;
};

export const EMPTY_PUBLIC_PROPERTY_FILTERS: PublicPropertyFiltersState = {
  listing_type: "",
  property_type: "",
  property_subtype: "",
  posession: "",
  age_of_property: "",
  amenities: [],
  configuration: "",
  budget_min: "",
  budget_max: "",
  developer: "",
};

export function propertyListingUrlStateToFilterState(
  state: PropertyListingUrlState,
): PublicPropertyFiltersState {
  return {
    listing_type: state.listing_type ?? "",
    property_type: state.property_type ?? "",
    property_subtype: state.property_subtype ?? "",
    posession: state.posession ?? "",
    age_of_property: state.age_of_property ?? "",
    amenities: state.amenities?.length ? [...state.amenities] : [],
    configuration: state.configuration ?? "",
    budget_min: state.budget_min ?? "",
    budget_max: state.budget_max ?? "",
    developer: state.developer ?? "",
  };
}

export function filtersToUrlSearchParams(
  filters: PublicPropertyFiltersState,
  search?: string,
): URLSearchParams {
  const sp = new URLSearchParams();
  const q = search?.trim();
  if (q) sp.set("search", q);

  if (filters.listing_type.trim()) sp.set("listing_type", filters.listing_type.trim());
  if (filters.property_type.trim()) sp.set("property_type", filters.property_type.trim());
  if (filters.property_subtype.trim()) sp.set("property_subtype", filters.property_subtype.trim());
  if (filters.configuration.trim()) sp.set("configuration", filters.configuration.trim());
  if (filters.posession.trim()) sp.set("posession", filters.posession.trim());
  if (filters.age_of_property.trim()) sp.set("age_of_property", filters.age_of_property.trim());
  if (filters.budget_min.trim()) sp.set("budget_min", filters.budget_min.trim());
  if (filters.budget_max.trim()) sp.set("budget_max", filters.budget_max.trim());
  if (filters.developer.trim()) sp.set("developer", filters.developer.trim());

  if (filters.amenities.length > 0) {
    sp.set("amenities", filters.amenities.map((a) => a.trim()).filter(Boolean).join(","));
  }

  return sp;
}

export function filtersToUrlSearchParamsPreservingDeveloperId(
  filters: PublicPropertyFiltersState,
  search: string | undefined,
  developerIdFromUrl: string | undefined,
): URLSearchParams {
  const sp = filtersToUrlSearchParams(filters, search);
  const id = developerIdFromUrl?.trim();
  if (id) sp.set("developer_id", id);
  ensureListingPaginationSearchParams(sp);
  return sp;
}
