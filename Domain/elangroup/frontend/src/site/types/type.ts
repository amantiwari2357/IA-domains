
export type ExploreByLocationItem = {
    id?: string;
    title: string;
    city?: string;
    property_id?: string;
    property_type?: string;
    property_count?: number;
    detail_page_url?: string;
    slug?: string;
    url?: string;
  };

export type ExploreByLocationResponse = {
    statusCode: number;
    message: string | null;
    data: ExploreByLocationItem[];
  };


export type FooterLocationLink = {
    id: string;
    label: string;
    href: string;
  };

export type InvestWithUsItem = {
    id: string;
    title: string;
    name?: string;
    slug?: string;
    url?: string;
    link_url?: string;
    property_id?: string;
    detail_page_url?: string;
    order?: number;
  };

export type InvestWithUsResponse = {
    statusCode: number;
    message: string | null;
    data: InvestWithUsItem[];
  };

export type ReachUsItem = {
    id: string;
    title: string;
    address: string;
    order: number;
    is_active: boolean;
    created_at: string;
    updated_at: string;
  };

export type ReachUsResponse = {
    statusCode: number;
    message: string | null;
    data: ReachUsItem[];
  };

export type FooterData = {
    id: string;
    brand_description: string;
    media_email: string;
    copyright_text: string;
    logo: string;
    is_active: boolean;
    updated_at: string;
    invest_with_us?: InvestWithUsItem[];
    reach_us?: ReachUsItem[];
  };

  export type FooterApiResponse = {
    statusCode: number;
    message: string | null;
    data: FooterData;
  };

export type PropertyListItem = {
  id: string;
  slug?: string;
  main_image: string;
  title: string;
  description: string;
  locality: string;
  address: string;
  price_per_sqft: string;
  flagship: boolean | null;
};

export type PropertyListApiResponse = {
  statusCode: number;
  hasNextPage: boolean;
  next: string | null;
  previous: string | null;
  count: number;
  message: string | null;
  data: PropertyListItem[];
  ongoing_count: number;
  delivered_count: number;
};

export type PropertyDetailApiResponse = {
  statusCode: number;
  message: string | null;
  data: PropertyListItem;
};

export type PropertyDetailPageData = PropertyListItem & {
  logo?: string;
  listing_type?: string;
  property_type?: string;
  city?: string;
  state?: string;
  pincode?: string;
  floor_no?: string;
  total_floors?: string;
  plot_area?: string;
  plot_area_unit?: string;
  overview?: {
    overview_image?: string;
    overview_title?: string;
    overview_description?: string;
  }[];
  virtual_tour?: {
    virtual_image?: string;
    virtual_title?: string;
    virtual_description?: string;
  }[];
  amenities?: {
    title?: string | null;
    name?: string | null;
    image?: string;
    description?: string;
  }[];
  growth_pillars?: {
    title?: string;
    subtitle?: string;
    pillars?: {
      id: string;
      label: string;
      description: string;
      image: string;
      order: number;
      is_active: boolean;
    }[];
  };
  faith_fuels_fortune?: {
    title?: string;
    highlights?: {
      title: string;
      image?: string;
      description: string;
    }[];
  };
  book_a_call?: {
    title?: string;
    subtitle?: string;
    benefits?: { id: string; text: string }[];
  };
  property_ownership?: {
    title?: string;
    cta_text?: string;
    steps?: {
      id: string;
      step_number: string;
      title: string;
      description: string;
      duration?: string;
    }[];
  };
  branded_land?: {
    title?: string;
    features?: {
      id: string;
      title: string;
      description: string;
      icon?: string;
    }[];
  };
  faqs?: {
    title?: string;
    intro?: string;
    items?: { id: string; question: string; answer: string }[];
  };
  similar_projects?: PropertyListItem[] | null;
  google_map_url?: string;
  updated_at?: string;
};

export type PropertyDetailPageApiResponse = {
  statusCode: number;
  message: string | null;
  data: PropertyDetailPageData;
};

export type LandingPageItem = PropertyListItem & {
  is_landing_page: boolean;
  is_featured: boolean;
  sold_property: boolean;
};

export type LandingPageApiResponse = {
  statusCode: number;
  message: string | null;
  data: LandingPageItem[];
};
  
  
  