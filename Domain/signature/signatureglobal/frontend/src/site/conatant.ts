export const API_ENDPOINTS = {
  propertyLists: "/public/property",
  propertyById: (id: string) => `/public/property/${id}`,
  footer: "/public/footer",
  footerExploreByLocation: "/public/footer/explore-by-location",
  footerInvestWithUs: "/public/footer/invest-with-us",
  footerReachUs: "/public/footer/reach-us",
  /** Alias kept for older imports; live path is /public/pre_inquiry (IA shared). */
  prePropertyEnquiry: "/public/pre_inquiry",
  landingPage: "/public/landing-page",
  propertyDetailPage: (id: string) => `/public/property/${id}/detail-page`,
} as const;
