const envUrl = (process.env.NEXT_PUBLIC_APP_URL || "").trim().replace(/\/+$/, "");
const siteUrl =
  process.env.NODE_ENV === "production" ||
  !envUrl ||
  envUrl.includes("localhost") ||
  envUrl.includes("127.0.0.1")
    ? "https://m3mbillionaireblock.com"
    : envUrl;

const AppInfo = {
  name: "M3M Billionaire’s Block",
  company: "M3M India",
  domain: "m3mbillionaireblock.com",
  description:
    "M3M Billionaire’s Block at SCDA Sector 111, Dwarka Expressway — a branded-residences district with collections including Elie Saab and Jacob & Co. Explore and enquire.",
  keywords: [
    "M3M Billionaire Block",
    "Billionaire's Block Sector 111",
    "M3M Elie Saab",
    "M3M Jacob & Co",
    "SCDA Dwarka Expressway",
    "branded residences Gurugram",
  ],
  author: "Investors Avenue",
  mainUrl: siteUrl,
  image: `${siteUrl}/og.jpg`,
  phone: process.env.NEXT_PUBLIC_PHONE || "+91 98765 43210",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "enquire@investorsavenue.co.in",
  address: "Sector 111, SCDA, Dwarka Expressway, Gurugram, Haryana",
  city: "Gurugram",
  state: "Haryana",
  country: "India",
  domainSlug: process.env.NEXT_PUBLIC_DOMAIN_SLUG || "m3mbillionaireblock",
};

export default AppInfo;
