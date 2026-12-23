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

const AppInfo: AppMeta = {
  name: "Lodha Group",
  company: "Lodha Group",
  domain: "lodhagroup.properties",
  description:
    "Lodha Group – Premium residential and commercial developments across India's leading cities.",
  keywords: ["Real Estate", "Property", "Buying", "Selling", "Renting", "Leasing", "Lodha"],
  author: "Lodha Group",
  mainUrl: "https://lodhagroup.properties",
  image: "https://lodhagroup.properties/logo.png",
  phone: "+91 80599 12000",
  email: "info@lodhagroup.properties",
  address: "Lodha Excelus, N.M. Joshi Marg, Mahalaxmi, Mumbai, Maharashtra",
  city: "Mumbai",
  state: "Maharashtra",
  pincode: "400011",
  country: "India",
  latitude: 18.987,
  longitude: 72.829,
  year: 2026,
  month: 3,
  date: 9,
  agentRera: "",
  facebookUrl: "https://www.facebook.com/",
  instagramUrl: "https://www.instagram.com/",
  twitterUrl: "https://x.com/",
  linkedinUrl: "https://www.linkedin.com/",
  youtubeUrl: "https://www.youtube.com/",
};

export default AppInfo;
