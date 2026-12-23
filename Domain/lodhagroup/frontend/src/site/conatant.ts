import { DOMAIN_SLUG } from "@/site/api/env";

export const API_ENDPOINTS = {
  /** Legacy IA property feed — do not use for domain FE listings. */
  propertyLists: "/v1/public/property",
  /** Builder-scoped MasterProjects for this domain site (API_BASE_URL already ends with /api). */
  domainProjects: `/v1/public/domains/${DOMAIN_SLUG}/projects/`,
  propertyById: (id: string) => `/v1/public/property/${id}`,
  footer: "/v1/public/footer",
  footerExploreByLocation: "/v1/public/footer/explore-by-location",
  footerInvestWithUs: "/v1/public/footer/invest-with-us",
  footerReachUs: "/v1/public/footer/reach-us",
  /** Alias kept for older imports; live path is /public/pre_inquiry (IA shared). */
  prePropertyEnquiry: "/v1/public/pre_inquiry",
  landingPage: "/v1/public/landing-page",
  propertyDetailPage: (id: string) => `/v1/public/property/${id}/detail-page`,
} as const;
