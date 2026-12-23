import listingImg from "@assets/listing.webp";
import heroImg from "@assets/property-details/detail-page-hero.webp";
import detail2Img from "@assets/property-details/detail2.webp";
import detail3Img from "@assets/property-details/detail3.webp";
import coverImg from "@assets/cover-image.jpg";
import buildingImg from "@assets/building.webp";
import dlfLogo from "@assets/developer/dlf.webp";
import godrejLogo from "@assets/developer/godrej.webp";
import emaarLogo from "@assets/developer/emaar.webp";
import lodhaLogo from "@assets/developer/lodha.png";
import prestigeLogo from "@assets/developer/Prestige.png";
import type { AdminContactTableRow } from "@/types/admin-contact-table-row.type";
import type { AgentProfile } from "@/types/auth.type";
import type { IDeveloperFullInfo } from "@/types/developer.type";
import type {
  ContactInquiryListItem,
  InquiryListItem,
} from "@/types/inquiry.type";
import type { PaginatedListApiResponse } from "@/types/paginated-list.type";
import type { IPropertyFullInfo } from "@/types/property.type";
import type { TopDeveloperCard } from "@/app/(public-user)/(landing-page)/_lib/top-developers-map";

function img(src: { src: string } | string) {
  return typeof src === "string" ? src : src.src;
}

const PROPERTY_PHOTOS = [img(heroImg), img(detail2Img), img(detail3Img), img(listingImg)];

export const dummyAgentProfile: AgentProfile = {
  id: "agent-1",
  full_name: "Rahul Sharma",
  email: "rahul.sharma@m3mindia.properties",
  phone: "9876543210",
  alternate_phone: "9123456780",
  image: img(dlfLogo),
  description: "Senior listing manager for Gurugram and Delhi NCR projects.",
  user_type: "AGENT",
};

export const dummyUsers: AdminContactTableRow[] = [
  {
    id: 1,
    full_name: "Aarav Mehta",
    email: "aarav.mehta@gmail.com",
    phone: "9810012345",
    profile_image: "",
    state: "Haryana",
    city: "Gurugram",
  },
  {
    id: 2,
    full_name: "Priya Kapoor",
    email: "priya.kapoor@gmail.com",
    phone: "9820023456",
    profile_image: "",
    state: "Delhi",
    city: "New Delhi",
  },
  {
    id: 3,
    full_name: "Rohan Singh",
    email: "rohan.singh@yahoo.com",
    phone: "9830034567",
    profile_image: "",
    state: "Uttar Pradesh",
    city: "Noida",
  },
  {
    id: 4,
    full_name: "Neha Verma",
    email: "neha.verma@gmail.com",
    phone: "9840045678",
    profile_image: "",
    state: "Maharashtra",
    city: "Mumbai",
  },
  {
    id: 5,
    full_name: "Kabir Khan",
    email: "kabir.khan@outlook.com",
    phone: "9850056789",
    profile_image: "",
    state: "Karnataka",
    city: "Bengaluru",
  },
  {
    id: 6,
    full_name: "Ananya Iyer",
    email: "ananya.iyer@gmail.com",
    phone: "9860067890",
    profile_image: "",
    state: "Tamil Nadu",
    city: "Chennai",
  },
];

export const dummyDevelopers: IDeveloperFullInfo[] = [
  {
    id: "dev-1",
    brand_name: "DLF Limited",
    full_name: "DLF Limited",
    description: "Premium residential and commercial developments across NCR.",
    website_url: "https://www.dlf.in",
    email: "hello@dlf.in",
    phone: "9876500001",
    logo: img(dlfLogo),
    cover_image: img(coverImg),
    city: "Gurugram",
    state: "Haryana",
    country: "India",
    is_verified: true,
    best_developer: true,
    total_project: 42,
    ongoing_project: 8,
    completed_project: 34,
    slug: "dlf",
  },
  {
    id: "dev-2",
    brand_name: "Godrej Properties",
    full_name: "Godrej Properties Ltd",
    description: "Sustainable homes and mixed-use communities.",
    website_url: "https://www.godrejproperties.com",
    email: "hello@godrej.com",
    phone: "9876500002",
    logo: img(godrejLogo),
    cover_image: img(buildingImg),
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    is_verified: true,
    best_developer: true,
    total_project: 28,
    ongoing_project: 6,
    completed_project: 22,
    slug: "godrej",
  },
  {
    id: "dev-3",
    brand_name: "Emaar India",
    full_name: "Emaar India Ltd",
    description: "Landmark residential townships in Gurugram.",
    website_url: "https://www.emaarindia.com",
    email: "hello@emaar.com",
    phone: "9876500003",
    logo: img(emaarLogo),
    cover_image: img(heroImg),
    city: "Gurugram",
    state: "Haryana",
    country: "India",
    is_verified: true,
    best_developer: false,
    total_project: 15,
    ongoing_project: 4,
    completed_project: 11,
    slug: "emaar",
  },
  {
    id: "dev-4",
    brand_name: "Lodha Group",
    full_name: "Macrotech Developers Ltd",
    description: "Luxury residences in Mumbai and Pune.",
    website_url: "https://www.lodhagroup.com",
    email: "hello@lodha.com",
    phone: "9876500004",
    logo: img(lodhaLogo),
    cover_image: img(listingImg),
    city: "Mumbai",
    state: "Maharashtra",
    country: "India",
    is_verified: false,
    best_developer: false,
    total_project: 31,
    ongoing_project: 9,
    completed_project: 22,
    slug: "lodha",
  },
  {
    id: "dev-5",
    brand_name: "Prestige Group",
    full_name: "Prestige Estates Projects",
    description: "South India focused residential and office parks.",
    website_url: "https://www.prestigeconstructions.com",
    email: "hello@prestige.com",
    phone: "9876500005",
    logo: img(prestigeLogo),
    cover_image: img(detail2Img),
    city: "Bengaluru",
    state: "Karnataka",
    country: "India",
    is_verified: true,
    best_developer: true,
    total_project: 50,
    ongoing_project: 12,
    completed_project: 38,
    slug: "prestige",
  },
] as IDeveloperFullInfo[];

function makeProperty(
  id: string,
  overrides: Record<string, unknown>,
): IPropertyFullInfo {
  return {
    id,
    title: "3 BHK Luxury Apartment",
    project_name: "Camellias",
    description: "A premium 3 BHK apartment with clubhouse access and golf-course views.",
    listing_type: "Sell",
    property_type: "residential",
    property_subtype: "Apartment",
    configuration: "3 BHK",
    configurations: [
      {
        configuration: "3 BHK",
        carpet_area_options: [
          {
            carpet_area: "1850",
            price_per_sqft: "18500",
            asking_price: "34200000",
          },
        ],
      },
    ],
    asking_price: "34200000",
    price_per_sqft: "18500",
    carpet_area: "1850",
    built_up_area: "2200",
    plot_area_unit: "Sq. Ft.",
    bedrooms: "3",
    bathrooms: "3",
    locality: "Golf Course Road",
    city: "Gurugram",
    state: "Haryana",
    country: "India",
    main_image: PROPERTY_PHOTOS[0],
    property_images: PROPERTY_PHOTOS.slice(1),
    featured_property: false,
    exclusive_property: false,
    is_approved: true,
    is_rera_approved: true,
    rera_registration_no: "GGM/123/2024",
    created_at: "2026-07-11T10:00:00.000Z",
    meta_title: "3 BHK Apartment in Golf Course Road Gurugram",
    meta_description: "Buy a premium 3 BHK apartment with modern amenities in Gurugram.",
    tags: ["luxury", "ncr"],
    faqs: [
      { question: "Is this RERA registered?", answer: "Yes, the project is RERA approved." },
    ],
    amenities: ["Swimming Pool", "Gym", "Clubhouse", "Parking"],
    ...overrides,
  } as unknown as IPropertyFullInfo;
}

export const dummyProperties: IPropertyFullInfo[] = [
  makeProperty("prop-1", {
    title: "3 BHK at DLF Camellias",
    project_name: "DLF Camellias",
    asking_price: "32000000",
    built_up_area: "2100",
    locality: "Golf Course Road",
    city: "Gurugram",
    featured_property: true,
    exclusive_property: true,
    is_approved: true,
    main_image: img(heroImg),
    developer: dummyDevelopers[0],
  }),
  makeProperty("prop-2", {
    title: "4 BHK Sky Villa, Godrej South Estate",
    project_name: "Godrej South Estate",
    configuration: "4 BHK",
    asking_price: "48500000",
    built_up_area: "2800",
    locality: "Okhla",
    city: "New Delhi",
    featured_property: true,
    exclusive_property: false,
    main_image: img(listingImg),
    developer: dummyDevelopers[1],
  }),
  makeProperty("prop-3", {
    title: "2 BHK in Emaar Digihomes",
    project_name: "Emaar Digihomes",
    configuration: "2 BHK",
    asking_price: "12500000",
    built_up_area: "1180",
    locality: "Sector 62",
    city: "Gurugram",
    featured_property: false,
    exclusive_property: false,
    is_approved: false,
    main_image: img(detail2Img),
    developer: dummyDevelopers[2],
  }),
  makeProperty("prop-4", {
    title: "Sea-facing 3 BHK, Lodha Park",
    project_name: "Lodha Park",
    asking_price: "67000000",
    built_up_area: "1950",
    locality: "Worli",
    city: "Mumbai",
    exclusive_property: true,
    main_image: img(buildingImg),
    developer: dummyDevelopers[3],
  }),
  makeProperty("prop-5", {
    title: "Penthouse at Prestige Lakeside Habitat",
    project_name: "Prestige Lakeside Habitat",
    configuration: "4 BHK",
    asking_price: "54000000",
    built_up_area: "3200",
    locality: "Varthur",
    city: "Bengaluru",
    featured_property: true,
    main_image: img(detail3Img),
    developer: dummyDevelopers[4],
  }),
  makeProperty("prop-6", {
    title: "Independent floor, DLF Phase 2",
    project_name: "DLF Phase 2 Floors",
    configuration: "4 BHK",
    asking_price: "28000000",
    built_up_area: "2400",
    locality: "DLF Phase 2",
    city: "Gurugram",
    is_approved: true,
    main_image: img(coverImg),
    developer: dummyDevelopers[0],
  }),
  makeProperty("prop-7", {
    title: "Studio apartment, Sector 43",
    project_name: "Avenue Residences",
    configuration: "1 BHK",
    asking_price: "8900000",
    built_up_area: "620",
    locality: "Sector 43",
    city: "Gurugram",
    featured_property: false,
    exclusive_property: false,
    is_approved: true,
    main_image: img(listingImg),
  }),
  makeProperty("prop-8", {
    title: "Commercial office, Cyber City",
    project_name: "DLF Cyber City",
    property_type: "commercial",
    property_subtype: "Office",
    configuration: "Office",
    asking_price: "95000000",
    built_up_area: "4500",
    locality: "Cyber City",
    city: "Gurugram",
    exclusive_property: true,
    main_image: img(buildingImg),
    developer: dummyDevelopers[0],
  }),
];

export const dummyPublicLeads: InquiryListItem[] = [
  {
    id: "lead-1",
    name: "Sneha Patel",
    email: "sneha.patel@gmail.com",
    phone: "9000011111",
    page_url: "/3-bhk-residential-apartment-in-gurugram",
  },
  {
    id: "lead-2",
    name: "Vikram Rao",
    email: "vikram.rao@gmail.com",
    phone: "9000022222",
    page_url: "/4-bhk-residential-apartment-in-mumbai",
  },
  {
    id: "lead-3",
    name: "Ishita Jain",
    email: "ishita.jain@gmail.com",
    phone: "9000033333",
    page_url: "/2-bhk-residential-apartment-in-noida",
  },
  {
    id: "lead-4",
    name: "Manish Gupta",
    email: "manish.gupta@gmail.com",
    phone: "9000044444",
    page_url: "/exclusive-properties/dlf-camellias",
  },
];

export const dummyPrivateLeads: InquiryListItem[] = [
  {
    id: "plead-1",
    name: "Karan Malhotra",
    email: "karan.malhotra@gmail.com",
    phone: "9111100001",
    page_url: "/admin/properties/prop-1",
  },
  {
    id: "plead-2",
    name: "Divya Nair",
    email: "divya.nair@gmail.com",
    phone: "9111100002",
    page_url: "/admin/properties/prop-2",
  },
  {
    id: "plead-3",
    name: "Harsh Vardhan",
    email: "harsh.vardhan@gmail.com",
    phone: "9111100003",
    page_url: "/admin/properties/prop-4",
  },
];

export const dummyContactInquiries: ContactInquiryListItem[] = [
  {
    id: "ci-1",
    full_name: "Ritika Sharma",
    email: "ritika.sharma@gmail.com",
    phone: "9222200001",
    city: "Gurugram",
    interest: "Buy",
    message: "Looking for a 3 BHK near Golf Course Road.",
    created_at: "2026-08-21T09:30:00.000Z",
  },
  {
    id: "ci-2",
    full_name: "Amit Joshi",
    email: "amit.joshi@gmail.com",
    phone: "9222200002",
    city: "Mumbai",
    interest: "Site visit",
    message: "Want to schedule a visit this weekend.",
    created_at: "2026-08-18T14:10:00.000Z",
  },
  {
    id: "ci-3",
    full_name: "Pooja Reddy",
    email: "pooja.reddy@gmail.com",
    phone: "9222200003",
    city: "Bengaluru",
    interest: "Home loan",
    message: "Need help with loan assistance.",
    created_at: "2026-08-12T11:00:00.000Z",
  },
  {
    id: "ci-4",
    full_name: "Sagar Desai",
    email: "sagar.desai@gmail.com",
    phone: "9222200004",
    city: "Pune",
    interest: "Sell",
    message: "I want to list my property.",
    created_at: "2026-08-04T16:45:00.000Z",
  },
];

export const dummyTopDevelopers: TopDeveloperCard[] = dummyDevelopers
  .filter((d) => d.best_developer)
  .map((d) => ({
    id: String(d.id),
    slug: String((d as { slug?: string }).slug ?? d.brand_name ?? "developer"),
    brand_name: d.brand_name ?? "Developer",
    logo: typeof d.logo === "string" ? d.logo : "",
    total_properties: Number(d.total_project ?? 0),
    description: d.description,
  }));

export function dummyOk<T>(data: T) {
  return { statusCode: 200, message: "OK", data };
}

export function dummyPaginate<T>(
  items: T[],
  page: number,
  perPage: number,
): PaginatedListApiResponse<T> {
  const safePage = Math.max(1, page);
  const start = (safePage - 1) * perPage;
  const slice = items.slice(start, start + perPage);
  const hasNext = start + perPage < items.length;
  return {
    statusCode: 200,
    message: "OK",
    data: slice,
    count: items.length,
    hasNextPage: hasNext,
    next: hasNext ? "next" : null,
    previous: safePage > 1 ? "prev" : null,
  };
}

export function filterBySearch<T>(
  items: T[],
  search: string | undefined,
  fields: (item: T) => Array<string | number | null | undefined>,
): T[] {
  const q = search?.trim().toLowerCase();
  if (!q) return items;
  return items.filter((item) =>
    fields(item)
      .map((v) => String(v ?? "").toLowerCase())
      .join(" ")
      .includes(q),
  );
}
