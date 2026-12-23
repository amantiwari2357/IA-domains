const envUrl = (process.env.NEXT_PUBLIC_APP_URL || "").trim().replace(/\/+$/, "");
const siteUrl =
  process.env.NODE_ENV === "production" ||
  !envUrl ||
  envUrl.includes("localhost") ||
  envUrl.includes("127.0.0.1")
    ? "https://elanjwmarriottresidence.com"
    : envUrl;

const AppInfo = {
  name: "JW Marriott Residences Gurugram",
  company: "ELAN Group",
  domain: "elanjwmarriottresidence.com",
  description:
    "ELAN Group and Marriott bring JW Marriott Hotel & Residences to Sector 106, Dwarka Expressway, Gurugram. Register your interest for 3, 4 and 5 BHK branded residences.",
  keywords: [
    "JW Marriott Residences Gurugram",
    "Elan JW Marriott",
    "Sector 106 Dwarka Expressway",
    "branded residences Gurugram",
    "Elan Group Marriott",
  ],
  author: "Investors Avenue",
  mainUrl: siteUrl,
  image: `${siteUrl}/og.jpg`,
  phone: process.env.NEXT_PUBLIC_PHONE || "+91 98765 43210",
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "enquire@investorsavenue.co.in",
  address: "Sector 106, Dwarka Expressway, Gurugram, Haryana",
  city: "Gurugram",
  state: "Haryana",
  country: "India",
  domainSlug: process.env.NEXT_PUBLIC_DOMAIN_SLUG || "elanjwmarriottresidence",
};

export default AppInfo;
