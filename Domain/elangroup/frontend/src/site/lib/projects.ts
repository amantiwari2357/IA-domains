import { getProjectImages } from "@/site/lib/project-images";

export type ProjectCategory = "Residential" | "Retail" | "Commercial" | "Master Development";

export interface AmenityCard {
  title: string;
  description: string;
  image?: string;
}

export interface PillarCard {
  title: string;
  description: string;
  image: string;
}

export interface PlotOption {
  sizeSqFt: string;
  sizeSqM: string;
  price: string;
}

export interface ProjectDetailContent {
  overviewTitle: string;
  overviewBody: string;
  overviewImage: string;
  virtualTourTitle: string;
  virtualTourBody: string;
  virtualTourImage: string;
  amenityCards: AmenityCard[];
  pillarsTitle: string;
  pillarsSubtitle: string;
  pillars: PillarCard[];
  investmentTitle: string;
  investmentCards: { title: string; description: string; image: string }[];
  buyerKnow: string;
  designedFor: string;
  plots: PlotOption[];
  areaLabel?: string;
  heroShowcaseImage?: string;
  callTitle?: string;
  callSubtitle?: string;
  callBenefits?: string[];
  ownershipTitle?: string;
  ownershipCta?: string;
  ownershipSteps?: {
    step: string;
    title: string;
    description: string;
    duration?: string;
  }[];
  brandedLandTitle?: string;
  brandedLandItems?: { title: string; description: string; image: string }[];
  faqTitle?: string;
  faqIntro?: string;
  faqs?: { question: string; answer: string }[];
  configurations?: UnitConfiguration[];
  masterPlanImage?: string;
}

export type UnitConfiguration = {
  configuration: string;
  image2d?: string;
  image3d?: string;
  carpetAreaOptions: {
    carpetArea?: string;
    superArea?: string;
    askingPrice?: string;
    price?: string;
    floorPlan2d?: string;
    floorPlan3d?: string;
  }[];
};

export interface Project {
  id?: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  location: string;
  city: string;
  mapCoords: { lat: number; lng: number };
  mapEmbedUrl?: string;
  tagline: string;
  description: string;
  image: string;
  logo?: string;
  size?: string;
  price?: string;
  pricePerSqft?: string;
  featured?: boolean;
  status: "Ongoing" | "Delivered";
  posessionLabel?: string;
  amenities: string[];
  highlights: string[];
  detail: ProjectDetailContent;
}

type RawProject = Omit<Project, "detail" | "image" | "logo"> & {
  /** optional override plots */
  plots?: PlotOption[];
};

export const PILLAR_COPY = [
  {
    title: "Connectivity",
    description:
      "Strategic location with seamless access to major highways, airports, and metro corridors.",
  },
  {
    title: "Infrastructure",
    description:
      "World-class infrastructure development driving long-term value appreciation.",
  },
  {
    title: "Lifestyle",
    description: "Premium amenities and curated experiences for modern living.",
  },
  {
    title: "Investment",
    description:
      "Strong rental yields and capital appreciation in high-growth corridors.",
  },
  {
    title: "Brand",
    description: "Elan Group's trusted legacy of delivering iconic developments.",
  },
  {
    title: "Policy",
    description: "RERA-approved projects with complete legal transparency.",
  },
] as const;

/** Project-specific detail copy — layout stays identical across pages */
const detailCopy: Record<
  string,
  Partial<
    Pick<
      ProjectDetailContent,
      | "overviewTitle"
      | "overviewBody"
      | "virtualTourTitle"
      | "virtualTourBody"
      | "pillarsTitle"
      | "pillarsSubtitle"
      | "investmentTitle"
      | "buyerKnow"
      | "designedFor"
    >
  >
> = {};

function defaultPlots(project: RawProject): PlotOption[] {
  if (project.plots) return project.plots;
  if (project.category === "Residential") {
    return [
      {
        sizeSqFt: "1,248 sq. ft",
        sizeSqM: "116 sq. meters",
        price: project.price ?? "Enquire for pricing",
      },
      {
        sizeSqFt: "1,507 sq. ft",
        sizeSqM: "140 sq. meters",
        price: project.price ?? "Enquire for pricing",
      },
    ];
  }
  return [
    {
      sizeSqFt: project.size ?? "Enquire for sizes",
      sizeSqM: project.size ?? "Enquire for sizes",
      price: project.price ?? "Enquire for pricing",
    },
  ];
}

function pick(pool: string[], index: number) {
  return pool[index % pool.length]!;
}

function buildDetail(project: RawProject): ProjectDetailContent {
  const imgs = getProjectImages(project.slug);
  const copy = detailCopy[project.slug] ?? {};
  const pool = imgs.pool;
  const amenityPool = imgs.amenities.length ? imgs.amenities : pool;

  const amenityCards: AmenityCard[] = project.amenities.map((a, i) => ({
    title: a,
    description: `Experience ${a.toLowerCase()} as part of ${project.name}'s thoughtfully planned development.`,
    image: pick(amenityPool, i),
  }));

  const pillars: PillarCard[] = PILLAR_COPY.map((pillar, i) => ({
    ...pillar,
    image: pick(pool, i),
  }));

  return {
    overviewTitle: copy.overviewTitle ?? `${project.city} — Legacy for the chosen few`,
    overviewBody:
      copy.overviewBody ?? `${project.description} ${project.tagline}`,
    overviewImage: imgs.overview,
    virtualTourTitle: copy.virtualTourTitle ?? "Walk Into a World That Moves With Meaning",
    virtualTourBody:
      copy.virtualTourBody ??
      "Step through grand entrances, pause within serene landscapes, and ascend to viewing decks where skylines meet horizons.",
    virtualTourImage: imgs.virtualTour,
    amenityCards,
    pillarsTitle: copy.pillarsTitle ?? `${project.city} Growth Story`,
    pillarsSubtitle: copy.pillarsSubtitle ?? "Six Pillars. One Vision.",
    pillars,
    investmentTitle: copy.investmentTitle ?? "Faith Fuels Fortune",
    investmentCards: [
      {
        title: "Capital Appreciation",
        description: `${project.city} continues to see strong growth, with property values projected to rise in high-growth corridors around ${project.name}.`,
        image: imgs.overview,
      },
      {
        title: "Rental Income",
        description: `${project.name} is positioned for attractive rental demand powered by lifestyle and commercial catchments in ${project.city}.`,
        image: pick(pool, 1),
      },
    ],
    buyerKnow:
      copy.buyerKnow ??
      `Before exploring ${project.name}, buyers should know that all eligible units are RERA-approved with complete legal documentation. ${project.description}`,
    designedFor:
      copy.designedFor ??
      `${project.name} is designed for discerning investors and end-users seeking long-term value in ${project.city}.`,
    plots: defaultPlots(project),
    areaLabel: project.size,
    heroShowcaseImage: imgs.hero,
  };
}

const rawProjects: RawProject[] = [
  {
    slug: "elan-the-mark-sector-106-gurugram",
    name: "Elan The Mark",
    category: "Commercial",
    location: "Sector 106, Dwarka Expressway, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.5132, lng: 77.0189 },
    tagline: "Ultra-luxury commercial landmark on Dwarka Expressway.",
    description:
      "Elan The Mark is a marquee commercial destination featuring world-class retail spaces, fine dining restaurants, and premium multiplex entertainment on Dwarka Expressway, Sector 106, Gurugram.",
    size: "Commercial & Retail Spaces",
    price: "₹ 1.25 Cr* Onwards",
    featured: true,
    status: "Ongoing",
    posessionLabel: "Under Construction",
    amenities: [
      "Multiplex",
      "Food Court",
      "High Street Retail",
      "Multi-level Parking",
      "24/7 Power Backup",
      "High Speed Elevators",
    ],
    highlights: [
      "Direct connectivity to Dwarka Expressway",
      "3-side open landmark development",
      "Double height retail shops",
      "Surrounded by ultra-luxury residential catchments",
    ],
  },
  {
    slug: "elan-the-presidential",
    name: "Elan The Presidential",
    category: "Residential",
    location: "Sector 106, Dwarka Expressway, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.514, lng: 77.0195 },
    tagline: "Presidential lifestyle residences designed for global elites.",
    description:
      "Elan The Presidential offers ultra-luxury 3, 4 & 5 BHK residences with bespoke architecture, private plunge pools, and uninterrupted skyline views in Sector 106, Gurugram.",
    size: "2,450 - 4,100 sq.ft.",
    price: "₹ 3.85 Cr* Onwards",
    featured: true,
    status: "Ongoing",
    posessionLabel: "Under Construction",
    amenities: [
      "Olympic Size Swimming Pool",
      "Clubhouse",
      "Private Elevators",
      "Concierge Services",
      "Spa & Wellness Center",
      "Sports Arenas",
    ],
    highlights: [
      "First residential project by Elan Group",
      "Designed by world-renowned architects UHA London",
      "Close to Delhi-Gurugram border",
      "Podium level luxury amenities",
    ],
  },
  {
    slug: "elan-epic",
    name: "Elan Epic",
    category: "Commercial",
    location: "Sector 70, Southern Peripheral Road, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.3976, lng: 77.0182 },
    tagline: "India's first luxury commercial project with a massive central water body.",
    description:
      "Elan Epic is an architectural wonder located in Sector 70, Gurugram on Southern Peripheral Road, boasting water channels, luxury retail stores, and rooftop fine dining.",
    size: "Retail & Entertainment",
    price: "₹ 95 Lacs* Onwards",
    featured: true,
    status: "Ongoing",
    posessionLabel: "Ready to Move / Delivered",
    amenities: [
      "Central Water Body",
      "Fine Dining Terraces",
      "IMAX Multiplex",
      "Valet Parking",
      "Lush Landscaping",
    ],
    highlights: [
      "Located right on Southern Peripheral Road (SPR)",
      "High footfall commercial destination",
      "Futuristic open-air mall design",
    ],
  },
  {
    slug: "elan-miracle",
    name: "Elan Miracle",
    category: "Commercial",
    location: "Sector 84, Dwarka Expressway, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.4068, lng: 76.9745 },
    tagline: "Magnificent mixed-use destination combining retail, food court, and multiplex.",
    description:
      "Elan Miracle in Sector 84 Gurugram is strategically located at the confluence of Dwarka Expressway, NH-8, and Multi-Utility Corridor, offering exceptional commercial investment opportunities.",
    size: "Retail & Food Court",
    price: "₹ 80 Lacs* Onwards",
    featured: false,
    status: "Delivered",
    posessionLabel: "Delivered",
    amenities: [
      "Large Food Court",
      "Multiplex",
      "Multi-level Basement Parking",
      "Double Height Shops",
    ],
    highlights: [
      "3-side open plot facing 150m Dwarka Expressway",
      "Thousands of operational families in vicinity",
      "Proven high rental yield destination",
    ],
  },
  {
    slug: "elan-mercado",
    name: "Elan Mercado",
    category: "Commercial",
    location: "Sector 80, NH-8, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.3752, lng: 76.9602 },
    tagline: "Spanish-style architecture high street commercial on NH-8.",
    description:
      "Elan Mercado offers Spanish-style luxury retail, serviced apartments, and fine-dining experiences strategically positioned right on National Highway 8 (NH-8) in Sector 80, Gurugram.",
    size: "Retail & Serviced Suites",
    price: "₹ 65 Lacs* Onwards",
    featured: false,
    status: "Delivered",
    posessionLabel: "Delivered",
    amenities: [
      "Infinity Pool",
      "Serviced Apartments",
      "Multi-Cuisine Restaurants",
      "High Street Retail",
    ],
    highlights: [
      "Direct access from NH-8 highway",
      "Spanish theme architectural elegance",
      "High rental return asset class",
    ],
  },
  {
    slug: "elan-town-centre",
    name: "Elan Town Centre",
    category: "Commercial",
    location: "Sector 67, Sohna Road, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.3888, lng: 77.0543 },
    tagline: "Prime high-street retail destination on Main Sohna Road.",
    description:
      "Elan Town Centre is a vibrant commercial hub in Sector 67, Gurugram featuring high-street retail, food courts, and entertainment zones with plush interiors.",
    size: "Retail & Food Outlets",
    price: "₹ 75 Lacs* Onwards",
    featured: false,
    status: "Delivered",
    posessionLabel: "Delivered",
    amenities: [
      "Food Court",
      "Silver Screen Multiplex",
      "High Street Retail",
      "24/7 Security",
    ],
    highlights: [
      "Located on Main Sohna Road",
      "Close to Golf Course Extension Road",
      "Fully operational and delivered commercial landmark",
    ],
  },
  {
    slug: "elan-paradise",
    name: "Elan Paradise",
    category: "Commercial",
    location: "Sector 50, Nirvana Country, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.4235, lng: 77.0674 },
    tagline: "The most luxurious retail paradise in Nirvana Country.",
    description:
      "Elan Paradise is a boutique luxury retail development nestled within the affluent residential neighborhood of Nirvana Country, Sector 50, Gurugram.",
    size: "Boutique Retail",
    price: "₹ 1.10 Cr* Onwards",
    featured: true,
    status: "Ongoing",
    posessionLabel: "Under Construction",
    amenities: [
      "Glass Facade Retail",
      "Central Atrium",
      "Rooftop Cafes",
      "Pedestrian Plaza",
    ],
    highlights: [
      "Affluent catchment with 50,000+ high-net-worth families",
      "Surrounded by premium schools and corporate parks",
      "Exceptional capital appreciation potential",
    ],
  },
  {
    slug: "elan-empire",
    name: "Elan Empire",
    category: "Commercial",
    location: "Sector 66, Golf Course Extension Road, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.4021, lng: 77.0691 },
    tagline: "Commercial royalty on prime Golf Course Extension Road.",
    description:
      "Elan Empire is an iconic commercial project on Golf Course Extension Road offering premium retail shops, food and beverage anchors, and interactive spaces in Sector 66, Gurugram.",
    size: "Retail & Anchor Stores",
    price: "₹ 1.40 Cr* Onwards",
    featured: true,
    status: "Ongoing",
    posessionLabel: "Under Construction",
    amenities: [
      "Double Height Retail",
      "Open-air Dining Terraces",
      "State-of-the-Art Multiplex",
      "Smart Building Management",
    ],
    highlights: [
      "Prime Golf Course Extension Road location",
      "Direct connectivity to Rapid Metro and Cyber City",
      "Surrounded by premium gated communities",
    ],
  },
];

export const projects: Project[] = rawProjects.map((p) => {
  const imgs = getProjectImages(p.slug);
  return {
    ...p,
    image: imgs.cover,
    logo: imgs.logo,
    mapEmbedUrl:
      p.mapEmbedUrl ??
      `https://www.google.com/maps?q=${p.mapCoords.lat},${p.mapCoords.lng}&z=15&hl=en&output=embed`,
    detail: buildDetail(p),
  };
});

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getRelatedProjects(slug: string, limit = 3): Project[] {
  const current = getProjectBySlug(slug);
  if (!current) return projects.slice(0, limit);
  return projects
    .filter((p) => p.slug !== slug && p.category === current.category)
    .slice(0, limit);
}

export const projectCategories: ProjectCategory[] = [
  "Residential",
  "Retail",
  "Commercial",
  "Master Development",
];
