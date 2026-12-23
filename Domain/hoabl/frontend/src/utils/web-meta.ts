type AppMeta = {
  name: string;
  company: string;
  domain: string;
  description: string;
  keywords: string[];
  author: string;
  mainUrl: string;
  image: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  country: string;
  latitude: number;
  longitude: number;
  year: number;
  month: number;
  date: number;
  agentRera: string;
  facebookUrl: string;
  instagramUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
};

const envAppUrl = (
  process.env.NEXT_PUBLIC_APP_URL ||
  process.env.NEXT_PUBLIC_SITE_URL ||
  ""
).trim().replace(/\/+$/, "");

// Production canonical must ALWAYS be https://hoablproperties.in, never localhost!
const siteUrl =
  process.env.NODE_ENV === "production" || !envAppUrl || envAppUrl.includes("localhost") || envAppUrl.includes("127.0.0.1")
    ? "https://hoablproperties.in"
    : envAppUrl;

const AppInfo: AppMeta = {
  name: "The Ridge Mashobra",
  company: "The House of Abhinandan Lodha",
  domain: "hoablproperties.in",
  description:
    "Explore 3 and 4 BHK luxury villas in Mashobra, Shimla by The House of Abhinandan Lodha.",
  keywords: [
    "The Ridge",
    "The Ridge Mashobra",
    "Mashobra",
    "Shimla",
    "HOABL",
    "Himalayan Villas",
    "Luxury Villas",
  ],
  author: "The House of Abhinandan Lodha",
  mainUrl: siteUrl,
  image: `${siteUrl}/logo.png`,
  phone: "+91 80599 12000",
  email: "enquire@hoabl.in",
  address: "Mashobra, Shimla, Himachal Pradesh",
  city: "Shimla",
  state: "Himachal Pradesh",
  pincode: "171007",
  country: "India",
  latitude: 31.126,
  longitude: 77.228,
  year: 2026,
  month: 10,
  date: 9,
  agentRera: "P52800047713",
  facebookUrl: "",
  instagramUrl: "",
  twitterUrl: "",
  linkedinUrl: "",
  youtubeUrl: "",
};

export default AppInfo;
