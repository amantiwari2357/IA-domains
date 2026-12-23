export type ExploreByLocationItem = {
  id: string;
  title: string;
  city: string;
  property_type: string;
  link_url: string;
  order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
};

export type CreateExploreByLocationPayload = {
  title: string;
  city: string;
  property_type: string;
  link_url: string;
  order: number;
  is_active: boolean;
};

export type FooterListApiResponse<T> = {
  statusCode: number;
  message: string | null;
  data: T[];
  count: number;
};

export type ExploreByLocationListApiResponse =
  FooterListApiResponse<ExploreByLocationItem>;

export type InvestWithUsItem = {
  id: string;
  title: string;
  slug: string;
  link_url: string;
  property_id: string;
  property_title: string;
  order: number;
  created_at?: string;
  updated_at?: string;
};

export type CreateInvestWithUsPayload = {
  title: string;
  slug: string;
  link_url: string;
  property_id: string;
  order: number;
};

export type ReachUsItem = {
  id: string;
  title: string;
  address: string;
  order: number;
  is_active: boolean;
  created_at?: string;
  updated_at?: string;
};

export type CreateReachUsPayload = {
  title: string;
  address: string;
  order: number;
  is_active: boolean;
};

export type UpdateThemeColorsPayload = {
  theme_primary_color: string;
  theme_accent_color: string;
  theme_dark_color: string;
};
