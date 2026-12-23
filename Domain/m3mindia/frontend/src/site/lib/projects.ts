import { getProjectImages } from "./project-images";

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
  property_type?: string;
  property_subtype?: string;
  configuration?: string;
  posession?: string;
  sold_property?: boolean;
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
    description: "M3M India's trusted legacy of delivering iconic developments.",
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
> = {
  "m3m-jewel": {
    overviewTitle: "MG Road — Retail that owns the spotlight",
    overviewBody:
      "M3M Jewel brings premium brand retail to Gurugram's most coveted high-street. High visibility, multi-level retail floors, and a destination mix built for footfall and lasting commercial value.",
    virtualTourTitle: "Step Into Gurugram's Retail Landmark",
    virtualTourBody:
      "Walk the frontage on MG Road, explore multi-level retail plates, and experience a commercial hub designed for brands that want presence and performance.",
    pillarsTitle: "Gurugram Retail Growth Story",
    buyerKnow:
      "M3M Jewel is positioned for retailers and investors seeking prime MG Road visibility with RERA-backed commercial clarity and strong catchment demand.",
    designedFor:
      "Ideal for premium brands, F&B operators, and investors looking for high-street retail exposure in the heart of Gurugram.",
  },
  "m3m-mansion": {
    overviewTitle: "Dwarka Expressway — Ultra-luxury, redefined",
    overviewBody:
      "M3M Mansion offers skyline residences with private elevators, concierge living, and iconic architecture along the Dwarka Expressway — crafted for those who expect more than a home.",
    virtualTourTitle: "Enter a World of Elevated Living",
    virtualTourBody:
      "From grand lobbies to infinity edges and landscaped greens, every space at M3M Mansion is curated for quiet luxury and lasting pride of ownership.",
    pillarsTitle: "Delhi NCR Luxury Growth Story",
    buyerKnow:
      "M3M Mansion combines SCDA addressing, expressway connectivity, and ultra-luxury specifications — with complete legal documentation for peace of mind.",
    designedFor:
      "Discerning end-users and legacy buyers seeking ultra-luxury residences with strong long-term appreciation on Dwarka Expressway.",
  },
  "m3m-altitude": {
    overviewTitle: "Sector 65 — Live above it all",
    overviewBody:
      "M3M Altitude delivers premium residences with panoramic views, club facilities, and a lifestyle tuned to Golf Course Road proximity — for those who aspire higher.",
    virtualTourTitle: "Rise Into Premium Living",
    virtualTourBody:
      "Explore thoughtfully planned residences, resort-style amenities, and open views that make everyday living feel elevated at M3M Altitude.",
    pillarsTitle: "Sector 65 Growth Story",
    buyerKnow:
      "Located in Sector 65, Gurugram, M3M Altitude is designed for families seeking premium specifications, strong connectivity, and a future-ready address.",
    designedFor:
      "Homebuyers and investors looking for premium 2, 3 & 4 BHK living with club amenities near Golf Course Road.",
  },
  "m3m-the-cullinan": {
    overviewTitle: "Sector 94 Noida — Opulence without compromise",
    overviewBody:
      "M3M The Cullinan is an ultra-luxury residential masterpiece — private elevators, spa & wellness, designer interiors, and sky decks that set a new benchmark in Noida.",
    virtualTourTitle: "Experience Ultra-Luxury, Floor by Floor",
    virtualTourBody:
      "Discover grand residences, fine living spaces, and amenities crafted for those who measure homes in emotion as much as square feet.",
    pillarsTitle: "Noida Prestige Growth Story",
    buyerKnow:
      "The Cullinan targets the ultra-luxury segment in Sector 94 with iconic architecture and complete documentation for a secure ownership journey.",
    designedFor:
      "Ultra-luxury buyers seeking 3, 4 & 5 BHK residences with spa, sky decks, and private elevator living in Noida.",
  },
  "m3m-golf-hills": {
    overviewTitle: "Sector 79 — Low-rise living, open horizons",
    overviewBody:
      "M3M Golf Hills offers premium low-rise residences wrapped in green — golf-facing views, open landscapes, and a calmer rhythm of life in Sector 79.",
    virtualTourTitle: "Wander Through Green Living",
    virtualTourBody:
      "Stroll landscaped avenues, low-rise blocks, and open greens that make Golf Hills feel like a retreat within the city.",
    pillarsTitle: "Sector 79 Green Growth Story",
    buyerKnow:
      "Golf Hills is suited for buyers who value low-density living, green surroundings, and a peaceful residential fabric in Gurugram.",
    designedFor:
      "Families seeking low-rise apartments with golf-facing views and open landscapes in Sector 79.",
  },
  "m3m-antalya-hills": {
    overviewTitle: "Sector 79 — Possession-ready premium living",
    overviewBody:
      "M3M Antalya Hills is a premium low-rise development now commencing possession — club facilities, landscaped gardens, and a ready lifestyle in Sector 79.",
    virtualTourTitle: "See What's Ready to Call Home",
    virtualTourBody:
      "Explore possession-ready residences, club spaces, and gardens designed for families who want to move in without waiting years.",
    pillarsTitle: "Antalya Hills Delivery Story",
    buyerKnow:
      "With possession underway, Antalya Hills is ideal for end-users seeking a ready address with club facilities and landscaped living.",
    designedFor:
      "End-users looking for 2 & 3 BHK low-rise homes with possession started in Sector 79, Gurugram.",
  },
  "m3m-crown": {
    overviewTitle: "Sector 59 — A landmark of luxury",
    overviewBody:
      "M3M Crown stands as a landmark luxury tower in Sector 59 — rooftop amenities, smart-home features, and premium clubhouse living in the heart of Gurugram.",
    virtualTourTitle: "Crown Every Moment of Living",
    virtualTourBody:
      "From smart residences to rooftop leisure and valet convenience, Crown is designed as a complete luxury address.",
    pillarsTitle: "Sector 59 Landmark Story",
    buyerKnow:
      "M3M Crown offers luxury specifications in a central Gurugram micro-market with strong demand and complete legal clarity.",
    designedFor:
      "Buyers seeking 3 & 4 BHK landmark residences with smart-home features and premium clubhouse living.",
  },
  "m3m-broadway": {
    overviewTitle: "Sector 71 — Where business meets high street",
    overviewBody:
      "M3M Broadway is an integrated retail and commercial destination — high-street retail, office plates, food court energy, and parking built for thriving business ecosystems.",
    virtualTourTitle: "Tour a Destination Built for Business",
    virtualTourBody:
      "Experience high-street frontage, flexible office spaces, and F&B zones designed for brands, enterprises, and daily footfall.",
    pillarsTitle: "Sector 71 Commercial Growth Story",
    buyerKnow:
      "Broadway suits retailers and office buyers seeking an integrated commercial hub with strong catchment in Sector 71.",
    designedFor:
      "Retail brands, office occupiers, and commercial investors looking for high footfall mixed-use space in Gurugram.",
  },
  "m3m-city-of-dreams": {
    overviewTitle: "Panipat — A masterplan for the next decade",
    overviewBody:
      "M3M City of Dreams is a large-scale master development shaping Panipat as Haryana's next growth hub — mixed-use zones, infrastructure-ready parcels, and long-term city-scale vision.",
    virtualTourTitle: "Explore a City in the Making",
    virtualTourBody:
      "See how master-planned zones, connectivity corridors, and mixed-use planning come together to create lasting urban value.",
    pillarsTitle: "Panipat Master Development Story",
    buyerKnow:
      "City of Dreams is for investors and stakeholders seeking master-planned scale, infrastructure readiness, and corridor-led appreciation in Panipat.",
    designedFor:
      "Long-horizon investors and end-users looking at mixed development opportunities in an emerging Haryana growth market.",
  },
  "m3m-brabus": {
    overviewTitle: "M3M Brabus Residences at Billionaire's Circuit",
    overviewBody:
      "India's first BRABUS branded residences rising in Sector 58, along Gurgaon's Golf Course Extension Road — a partnership between M3M India and the German engineering house known for redefining performance and design. That same precision now shapes residential architecture, translating automotive-grade discipline into how these homes are planned, finished, and lived in. Set across a low-density estate of nearly 30 acres, the project holds firm to a two-residences-per-core layout, giving every home a rare degree of privacy few Gurgaon addresses can offer. With direct access to Golf Course Road, NH-48, Rapid Metro, Cyber City, and IGI Airport, this is an address built for those who expect precision everywhere — including where they come home to.",
    virtualTourTitle: "Walk Through Design, Detail & Craft",
    virtualTourBody:
      "Experience two crafted towers, a triple-height grand entrance in authentic Italian marble, wrap-around glass balconies, and high-speed private elevators powered by German engineering — all part of an island-themed club spread across more than 2 lac sq ft.",
    pillarsTitle: "Sector 58 Luxury Growth Story",
    pillarsSubtitle: "Billionaire's Circuit. Six Pillars.",
    buyerKnow:
      "Brabus Residences — Sector 58, Gurgaon · Developer M3M India · Branded Residences · Part of 32 acres · 4/5 BHK · 5,500–7,000 sq ft · Price from ₹20.0 Cr · Possession expected by 2032. Confirm latest RERA and inventory before booking.",
    designedFor:
      "Buyers seeking India's first BRABUS branded residences with low-density privacy, island-club living, and Golf Course Extension Road connectivity.",
  },
};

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
    slug: "m3m-jewel",
    name: "M3M Jewel",
    category: "Retail",
    location: "Sector 25, MG Road, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.4744, lng: 77.0844 },
    tagline: "Premium retail destination on Gurugram's most coveted address.",
    description:
      "M3M Jewel is a landmark retail development on MG Road, Gurugram — designed for premium brands and high-footfall commercial success.",
    size: "Retail spaces",
    price: "Enquire for pricing",
    featured: true,
    status: "Ongoing",
    amenities: [
      "Prime MG Road Frontage",
      "Multi-level Retail",
      "Premium Brand Mix",
      "High Visibility",
      "Food & Beverage Zone",
      "Valet Parking",
    ],
    highlights: ["Sector 25, Gurugram", "Retail destination", "Premium commercial hub"],
  },
  {
    slug: "m3m-mansion",
    name: "M3M Mansion",
    category: "Residential",
    location: "Sector 113, SCDA, Dwarka Expressway, Delhi NCR",
    city: "Delhi NCR",
    mapCoords: { lat: 28.5975, lng: 77.0482 },
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3503.076205783221!2d77.04816781349182!3d28.597490580040102!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2s!5e0!3m2!1spl!2spl!4v1785839523946!5m2!1spl!2spl",
    tagline: "Ultra-luxury residences redefining skyline living in Delhi NCR.",
    description:
      "M3M Mansion offers ultra-luxury residences on Dwarka Expressway with world-class amenities and iconic architecture.",
    size: "3 & 4 BHK",
    price: "Enquire for pricing",
    featured: true,
    status: "Ongoing",
    amenities: [
      "Sky Lounge",
      "Infinity Pool",
      "Concierge Services",
      "Landscaped Greens",
      "Private Elevators",
      "Designer Clubhouse",
    ],
    highlights: ["Dwarka Expressway", "SCDA location", "Ultra-luxury living"],
  },
  {
    slug: "m3m-altitude",
    name: "M3M Altitude",
    category: "Residential",
    location: "Sector 65, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.4115, lng: 77.0718 },
    tagline: "Premium residences crafted for those who aspire to live above it all.",
    description:
      "M3M Altitude in Sector 65, Gurugram delivers premium residences with panoramic views and thoughtfully designed living spaces.",
    size: "2, 3 & 4 BHK",
    price: "Enquire for pricing",
    featured: true,
    status: "Ongoing",
    amenities: [
      "Clubhouse",
      "Fitness Center",
      "Swimming Pool",
      "24/7 Security",
      "Kids Play Area",
      "Jogging Track",
    ],
    highlights: ["Sector 65, Gurugram", "Premium residences", "Golf Course Road proximity"],
  },
  {
    slug: "m3m-the-cullinan",
    name: "M3M The Cullinan",
    category: "Residential",
    location: "Sector 94, Noida",
    city: "Noida",
    mapCoords: { lat: 28.5355, lng: 77.391 },
    tagline: "Ultra-luxury residences in Noida's most prestigious address.",
    description:
      "M3M The Cullinan is an ultra-luxury residential masterpiece in Sector 94, Noida — setting new benchmarks for opulent living.",
    size: "3, 4 & 5 BHK",
    price: "Enquire for pricing",
    featured: true,
    status: "Ongoing",
    amenities: [
      "Private Elevators",
      "Spa & Wellness",
      "Designer Interiors",
      "Sky Decks",
      "Fine Dining",
      "Indoor Pool",
    ],
    highlights: ["Sector 94, Noida", "Ultra-luxury segment", "Iconic architecture"],
  },
  {
    slug: "m3m-golf-hills",
    name: "M3M Golf Hills",
    category: "Residential",
    location: "Sector 79, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.3908, lng: 76.9681 },
    tagline: "Premium low-rise living surrounded by lush green landscapes.",
    description:
      "M3M Golf Hills offers premium low-rise residences in Sector 79 with expansive green surroundings and a serene lifestyle.",
    size: "Low-rise apartments",
    price: "Enquire for pricing",
    status: "Ongoing",
    amenities: ["Golf-facing Views", "Low-rise Blocks", "Open Landscapes", "Kids Play Area"],
    highlights: ["Sector 79, Gurugram", "Low-rise living", "Green surroundings"],
  },
  {
    slug: "m3m-antalya-hills",
    name: "M3M Antalya Hills",
    category: "Residential",
    location: "Sector 79, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.3925, lng: 76.9705 },
    tagline: "Premium low-rise residential development now open for possession.",
    description:
      "M3M Antalya Hills is a premium low-rise residential development in Sector 79, Gurugram — now commencing possession.",
    size: "2 & 3 BHK",
    price: "Enquire for pricing",
    status: "Delivered",
    amenities: ["Possession Started", "Club Facilities", "Landscaped Gardens", "Power Backup"],
    highlights: ["Sector 79, Gurugram", "Possession underway", "Premium low-rise"],
  },
  {
    slug: "m3m-crown",
    name: "M3M Crown",
    category: "Residential",
    location: "Sector 59, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.4212, lng: 77.0948 },
    tagline: "Landmark luxury residences in the heart of Gurugram.",
    description:
      "M3M Crown stands as a landmark luxury residential development in Sector 59, Gurugram with premium specifications.",
    size: "3 & 4 BHK",
    price: "Enquire for pricing",
    status: "Ongoing",
    amenities: ["Rooftop Amenities", "Smart Home Features", "Premium Clubhouse", "Valet Parking"],
    highlights: ["Sector 59, Gurugram", "Landmark tower", "Luxury specifications"],
  },
  {
    slug: "m3m-broadway",
    name: "M3M Broadway",
    category: "Commercial",
    location: "Sector 71, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.3965, lng: 77.0221 },
    tagline: "Integrated retail and commercial destination for modern businesses.",
    description:
      "M3M Broadway is an integrated retail and commercial destination in Sector 71, designed for thriving business ecosystems.",
    size: "Retail & Office",
    price: "Enquire for pricing",
    status: "Ongoing",
    amenities: ["High Street Retail", "Office Spaces", "Food Court", "Ample Parking"],
    highlights: ["Sector 71, Gurugram", "Retail + commercial", "High footfall zone"],
  },
  {
    slug: "m3m-city-of-dreams",
    name: "M3M City of Dreams",
    category: "Master Development",
    location: "Sector 36, Panipat",
    city: "Panipat",
    mapCoords: { lat: 29.3909, lng: 76.9635 },
    tagline: "A master development shaping Panipat as a key real estate hub.",
    description:
      "M3M City of Dreams is a large-scale master development in Panipat, establishing the city as Haryana's next real estate growth hub.",
    size: "Mixed development",
    price: "Enquire for pricing",
    status: "Ongoing",
    amenities: [
      "Master Planned Township",
      "Mixed-use Zones",
      "Infrastructure Ready",
      "Growth Corridor",
    ],
    highlights: ["Sector 36, Panipat", "Master development", "Emerging hub"],
  },
  {
    slug: "m3m-brabus",
    name: "M3M Brabus Residences",
    category: "Residential",
    location: "Sector 58, Golf Course Extension Road, Gurugram",
    city: "Gurugram",
    mapCoords: { lat: 28.4226, lng: 77.1012 },
    tagline:
      "Ikonic development by BRABUS & M3M — branded residences at Billionaire's Circuit.",
    description:
      "Branded Residences in Sector 58 Gurgaon. Part of 32 Acres Billionaire's Circuit. India's first BRABUS × M3M residences with two crafted towers, island club amenities, and ultra-spacious 4/5 BHK homes.",
    size: "4/5 BHK · 5,500–7,000 sq ft",
    price: "₹20.0 Cr onwards",
    featured: true,
    status: "Ongoing",
    plots: [
      {
        sizeSqFt: "5,500 sq. ft",
        sizeSqM: "511 sq. meters",
        price: "₹20.0 Cr onwards",
      },
      {
        sizeSqFt: "7,000 sq. ft",
        sizeSqM: "650 sq. meters",
        price: "Enquire for pricing",
      },
    ],
    amenities: [
      "Island Club (2+ Lac sq ft)",
      "Triple-Height Grand Entrance",
      "Italian Marble Grand Arrival",
      "Private High-Speed Elevators",
      "Wrap-Around Glass Balconies",
      "Close to Golf Course Road",
    ],
    highlights: [
      "Part of 32 Acres Billionaire's Circuit",
      "2 Crafted Towers · Possession ~2032",
      "Next to Golf Course Road · Rapid Metro · IGI",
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
