const envUrl = (process.env.NEXT_PUBLIC_APP_URL || "").trim().replace(/\/+$/, "");
const siteUrl =
  process.env.NODE_ENV === "production" ||
  !envUrl ||
  envUrl.includes("localhost") ||
  envUrl.includes("127.0.0.1")
    ? "https://oberoirealitygurgaon.com"
    : envUrl;

const AppInfo = {
  name: "Three Sixty North Gurugram",
  company: "Oberoi Realty",
  domain: "oberoirealitygurgaon.com",
  description:
    "Three Sixty North Gurugram by Oberoi Realty — expansive 3BHK & Studio, 4BHK & Studio, Duplex and Penthouse residences with Club Three Sixty North and BLVD. Enquire for details.",
  keywords: [
    "Three Sixty North Gurugram",
    "Oberoi Realty Gurgaon",
    "Oberoi Three Sixty North",
    "Club Three Sixty North",
    "BLVD Oberoi",
    "luxury apartments Gurugram",
  ],
  author: "Investors Avenue",
  mainUrl: siteUrl,
  image: `${siteUrl}/og.jpg`,
  phone: process.env.NEXT_PUBLIC_PHONE || "+91 98765 43210",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "enquire@investorsavenue.co.in",
  address: "Gurugram, Haryana",
  city: "Gurugram",
  state: "Haryana",
  country: "India",
  domainSlug: process.env.NEXT_PUBLIC_DOMAIN_SLUG || "oberoirealitygurgaon",
};

export default AppInfo;
