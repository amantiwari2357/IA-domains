/**
 * Site configuration — single source of truth for branding, scope and SEO.
 * Dwarka Expressway site reuses this file shape with corridor scoping.
 */
export const site = {
  name: "GurgaonPropertie",
  legalName: "GurgaonPropertie.com",
  host: "gurgaonpropertie.com",
  url: process.env.NEXT_PUBLIC_APP_URL || "https://gurgaonpropertie.com",
  slug: process.env.NEXT_PUBLIC_DOMAIN_SLUG || "gurgaonpropertie",
  tagline: "Gurgaon's most trusted property marketplace",
  description:
    "Explore verified new-launch and resale properties across Gurugram — apartments, villas, plots and commercial spaces with RERA-verified details, real prices and locality insights.",
  phoneDisplay: "+91 80599 12000",
  phoneHref: "tel:+918059912000",
  whatsapp: "918059912000",
  email: "info@investorsavenue.co.in",
  address: "Unit No 346-347, JMD Megapolis, Sohna Rd, Sector 48, Gurugram, Haryana 122018",
  officeHours: "9:30 AM to 6:30 PM (Monday to Sunday)",
  city: "Gurugram",
  state: "Haryana",
  areaLabel: "Gurgaon",
  corridor: "", // empty = whole city; "Dwarka Expressway" for the corridor site
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "https://api.investorsavenue.co.in").replace(/\/+$/, ""),
  founded: "2026",
} as const;

export function siteUrl(path = "/"): string {
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
