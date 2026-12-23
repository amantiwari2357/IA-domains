export type PropertyDetailOverviewItem = {
  id?: string | null;
  overview_image?: string | null;
  overview_title?: string | null;
  overview_description?: string | null;
};

export type PropertyDetailVirtualTourItem = {
  id?: string | null;
  virtual_image?: string | null;
  virtual_title?: string | null;
  virtual_description?: string | null;
};

export type PropertyDetailGrowthPillar = {
  id?: string | null;
  label?: string | null;
  description?: string | null;
  image?: string | null;
  order?: number;
  is_active?: boolean;
};

export type PropertyDetailHighlight = {
  id?: string | null;
  title?: string | null;
  description?: string | null;
  image?: string | null;
  order?: number;
  is_active?: boolean;
};

export type PropertyDetailCallBenefit = {
  id?: string | null;
  text?: string | null;
  order?: number;
  is_active?: boolean;
};

export type PropertyDetailOwnershipStep = {
  id?: string | null;
  step_number?: string | null;
  title?: string | null;
  description?: string | null;
  duration?: string | null;
  order?: number;
  is_active?: boolean;
};

export type PropertyDetailBrandedFeature = {
  id?: string | null;
  title?: string | null;
  description?: string | null;
  icon?: string | null;
  image?: string | null;
  order?: number;
  is_active?: boolean;
};

export type PropertyDetailFaqItem = {
  id?: string | null;
  question?: string | null;
  answer?: string | null;
};

export type PropertyDetailPage = {
  id: string;
  logo?: string | null;
  main_image?: string | null;
  title?: string | null;
  description?: string | null;
  locality?: string | null;
  address?: string | null;
  city?: string | null;
  state?: string | null;
  pincode?: string | null;
  listing_type?: string | null;
  property_type?: string | null;
  floor_no?: string | null;
  total_floors?: string | null;
  plot_area?: string | null;
  plot_area_unit?: string | null;
  price_per_sqft?: string | null;
  flagship?: string | null;
  overview?: PropertyDetailOverviewItem[] | null;
  virtual_tour?: PropertyDetailVirtualTourItem[] | null;
  amenities?: unknown;
  growth_pillars?: {
    title?: string | null;
    subtitle?: string | null;
    pillars?: PropertyDetailGrowthPillar[] | null;
  } | null;
  faith_fuels_fortune?: {
    title?: string | null;
    highlights?: PropertyDetailHighlight[] | null;
  } | null;
  book_a_call?: {
    title?: string | null;
    subtitle?: string | null;
    benefits?: PropertyDetailCallBenefit[] | null;
  } | null;
  property_ownership?: {
    title?: string | null;
    cta_text?: string | null;
    steps?: PropertyDetailOwnershipStep[] | null;
  } | null;
  branded_land?: {
    title?: string | null;
    features?: PropertyDetailBrandedFeature[] | null;
  } | null;
  faqs?: {
    title?: string | null;
    intro?: string | null;
    items?: PropertyDetailFaqItem[] | null;
  } | null;
  similar_projects?: unknown;
  google_map_url?: string | null;
  updated_at?: string | null;
};
