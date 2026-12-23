const envApiUrl = process.env.NEXT_PUBLIC_API_URL;
export const BASE_URL = (
  (typeof window !== "undefined" && !window.location.hostname.includes("localhost") && !window.location.hostname.includes("127.0.0.1"))
    ? "https://api.investorsavenue.co.in"
    : (envApiUrl && !envApiUrl.includes("localhost:8000") ? envApiUrl : "https://api.investorsavenue.co.in")
).replace(/\/+$/, "");

export const API_ENDPOINT = {
  AUTH: {
    LOGIN: "user/login",
    GOOGLE_LOGIN: "user/google-login",
    REGISTER: "user/signup",
    FORGOT_PASSWORD: "auth/forgot-password",
    VERIFY_OTP: "user/verify-otp",
    SET_PASSWORD: "user/set-password",
    RESET_PASSWORD: "auth/reset-password",
    VERIFY_TOKEN: "auth/verify-token",
    LOGOUT: "user/logout",
    USER_WISHLIST: "user/wishlist",
    USER_PROFILE: "user/profile",
    USER_CHANGE_PASSWORD: "user/change-password",

    AGENT_LOGIN: "agent/auth/agent-login",
    AGENT_LOGOUT: "agent/logout",
    AGENT_CHANGE_PASSWORD: "agent/change-password",
    AGENT_PROFILE: "agent/profile/profile",
    AGENT_RESET_PASSWORD: "agent/auth/agent-reset-password/",
    PROFILE: "profile/",
  },
  INQUIRY: {
    PRE_LOGIN: "agent/inquiry/pre_login",
    POST_LOGIN: "agent/inquiry/post_login",
    USER: "user/inquiry",
    CONTACT_INQUIRIES: "agent/contact-inquiries",
    PRE_PROPERTY_ENQUIRY: "public/pre-property-enquiry",
  },
  DEVELOPER: {
    BASE: "agent/developer/",
    byId: (id: string) => `agent/developer/${id}/`,
    bestDeveloper: (id: string) => `agent/developer/${id}/best-developer`,
  },
  FOOTER: {
    EXPLORE_BY_LOCATION: "agent/footer/explore-by-location",
    exploreByLocationById: (itemId: string) =>
      `agent/footer/explore-by-location/${itemId}`,
    INVEST_WITH_US: "agent/footer/invest-with-us",
    investWithUsById: (itemId: string) =>
      `agent/footer/invest-with-us/${itemId}`,
    REACH_US: "agent/footer/reach-us",
    reachUsById: (itemId: string) => `agent/footer/reach-us/${itemId}`,
  },
  PROPERTY: {
    BASE: "agent/property/",
    LIST: "agent/property",
    byId: (id: string) => `agent/property/${id}`,
    featuredProperty: (propertyId: string) =>
      `agent/property/${propertyId}/featured-property`,
    exclusiveProperty: (propertyId: string) =>
      `agent/property/${propertyId}/exclusive-property`,
    approvedProperty: (propertyId: string) =>
      `agent/property/${propertyId}/approved-property`,
    propertyGalleryImage: (propertyImageId: string) =>
      `agent/property/${propertyImageId}/property_image`,
    listingFileFields: (propertyId: string) =>
      `agent/property/${propertyId}/images`,
    DETAIL_PAGE: "agent/property/detail-page",
    detailPageById: (propertyId: string) =>
      `agent/property/${propertyId}/detail-page`,
    similarProjects: (propertyId: string) =>
      `agent/property/${propertyId}/similar-projects`,
    flags: (propertyId: string) => `agent/property/${propertyId}/flags`,
  },
  LOCATION: {
    NEARBY_AMENITIES: (propertyId: string, placeCategory: string) => `agent/property/${propertyId}/nearby/${placeCategory}/`,
    NEARBY_ADDRESS: (propertyId: string) => `agent/property/${propertyId}/nearby-by-address/`,
    PLACE_AUTOCOMPLETE: "agent/place-autocomplete/",
    PLACE_DETAILS: "agent/place-details/",
  },
  PUBLIC: {
    EXCLUSIVE_PROPERTIES: "public/exclusive-property",
    TRENDING_PROPERTIES: "public/trending-properties",
    TOP_CITIES: "public/top-property-by-city",
    TOP_LOCALITIES: "public/top-localities",
    CITIES: "public/cities",
    FEATURED_PROJECTS: "public/featured-property",
    BEST_DEVELOPERS: "public/best-developers",
    DEVELOPERS: "public/developers",
    PUBLIC_PROPERTIES: "public/properties",
    SEARCH_SUGGESTIONS: "public/search-suggestions",
    COMMUTE_SUGGESTIONS: "public/commute-suggestions",
    SEARCH: "public/search",
    DEVELOPER_DETAIL: (slug: string) => `public/developer/${encodeURIComponent(slug)}`,
    PROPERTY_DETAIL: (slug: string) => `public/property/${encodeURIComponent(slug)}`,
    PROPERTY_BASED_FAQ: (slug: string) =>
      `public/property-based-faq/${encodeURIComponent(slug)}`,
    PRE_INQUIRY: "public/pre_inquiry",
  },
} as const;
