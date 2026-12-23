import { API_BASE_URL, API_VERSION, DOMAIN_SLUG } from "@/site/api/env";

export type BlogTable = {
  headers: string[];
  rows: string[][];
};

export type BlogChart = {
  type: "bar" | "line" | "pie";
  title: string;
  labels: string[];
  values: number[];
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogReview = {
  name: string;
  rating: number;
  text: string;
  date?: string;
};

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  category: string;
  author: string;
  published_at?: string;
  created_at: string;
  featured_image?: string;
  meta_title?: string;
  meta_description?: string;
  focus_keyword?: string;
  tags?: Array<{ id: number; name: string }>;
  tables?: BlogTable[];
  charts?: BlogChart[];
  faqs?: BlogFaq[];
  reviews?: BlogReview[];
  redirect_url?: string;
  seo_json?: {
    target_domain?: string;
    redirect_url?: string;
    sponsored?: boolean;
    faqs?: Array<{ question: string; answer: string }>;
    [key: string]: unknown;
  };
}

function apiOrigin(): string {
  const base = (
    process.env.INTERNAL_API_URL ||
    process.env.NEXT_PUBLIC_BLOG_API_URL ||
    API_BASE_URL ||
    "http://localhost:8000"
  ).replace(/\/+$/, "");
  return base.replace(/\/api$/i, "");
}

function formatBlog(blog: BlogPost): BlogPost {
  let image = blog.featured_image;
  if (image && image.startsWith("/")) {
    image = `${apiOrigin()}${image}`;
  }
  const faqs =
    Array.isArray(blog.faqs) && blog.faqs.length > 0
      ? blog.faqs
      : (blog.seo_json as { faqs?: BlogFaq[] } | undefined)?.faqs || [];

  return {
    ...blog,
    featured_image: image,
    tables: Array.isArray(blog.tables) ? blog.tables : [],
    charts: Array.isArray(blog.charts) ? blog.charts : [],
    faqs: Array.isArray(faqs) ? faqs : [],
    reviews: Array.isArray(blog.reviews) ? blog.reviews : [],
  };
}

export const FALLBACK_BLOGS: BlogPost[] = [
  {
    id: 901,
    title: "Signature Global De-Luxe DXP: Redefining Ultra-Luxury High-Rise Living on Dwarka Expressway",
    slug: "signature-global-de-luxe-dxp-dwarka-expressway-luxury-living",
    excerpt:
      "Discover how Signature Global De-Luxe DXP in Sector 37D is setting a new benchmark for ultra-luxury residential towers with double-height lobbies, private elevators, and panoramic skyline vistas.",
    content: `
      <p class="lead text-lg text-gray-700 leading-relaxed mb-6">Signature Global De-Luxe DXP represents an epochal leap in luxury high-rise engineering along the burgeoning Dwarka Expressway corridor in Sector 37D, Gurugram. Designed for discerning homeowners, this landmark development fuses biophilic architecture with state-of-the-art residential technology.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Strategic Dwarka Expressway Connectivity</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Dwarka Expressway (NH-248BB) is Gurugram's fastest-growing luxury residential corridor, offering seamless 15-minute signal-free access to IGI Airport Terminal 3, Cyber City, and the newly established Yashobhoomi Convention Centre. De-Luxe DXP stands proudly at Sector 37D with 8-lane expressway accessibility and direct CPR linkages.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">World-Class Clubhouse & Lifestyle Amenities</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Boasting an ultra-luxury 80,000 sq.ft. multi-level clubhouse, temperature-controlled Olympic-length swimming pool, sky lounges, Turkish hammam spa, and 7-tier digital security, De-Luxe DXP sets the gold standard for high-rise residential living in NCR.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Sustainable & IGBC Gold Certified Engineering</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Every tower incorporates high-performance low-E double-glazed facade systems, rainwater harvesting cisterns, solar-powered common illumination, and EV fast-charging bays across all basement parking tiers.</p>
    `,
    category: "Dwarka Expressway",
    author: "Signature Global Research Desk",
    published_at: "2026-10-18T10:00:00Z",
    created_at: "2026-10-18T10:00:00Z",
    featured_image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-de-luxe-dxp-sector-37d/main/signature%20global%20delux%20dxp%20exterior%20view2-243cb884.webp",
    meta_title: "Signature Global De-Luxe DXP | Ultra-Luxury Residences Sector 37D",
    meta_description:
      "Explore Signature Global De-Luxe DXP high-rise apartments in Sector 37D Gurugram with floor plans, luxury amenities, and pricing.",
  },
  {
    id: 902,
    title: "Why Dwarka Expressway & SPR Are Gurugram's Top Luxury Investment Corridors",
    slug: "dwarka-expressway-spr-gurugram-luxury-investment-corridors",
    excerpt:
      "An in-depth analysis of Gurugram's infrastructure boom: rapid metro connectivity, proximity to IGI Airport, and the rise of corporate headquarters along SPR and CPR.",
    content: `
      <p class="lead text-lg text-gray-700 leading-relaxed mb-6">Gurugram's real estate trajectory has witnessed unprecedented appreciation over the past 36 months, with Southern Peripheral Road (SPR) and Dwarka Expressway taking center stage as the primary engines of capital growth.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">The Convergence of Macro Infrastructure</h2>
      <p class="text-gray-700 leading-relaxed mb-6">With the operational inauguration of the 29-km Dwarka Expressway and direct cloverleaf junctions connecting NH-48 and SPR, transit times between South Delhi, Gurgaon CBD, and the international airport have reduced dramatically. Corporate headquarters and Fortune 500 tech parks are actively expanding along the corridor.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Capital Appreciation & Rental Yield Dynamics</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Micro-markets in Sectors 37D, 71, 79, and 84 have experienced over 25-35% annual capital appreciation, fueled by end-user demand for branded luxury gated communities offering comprehensive lifestyle ecosystems.</p>
    `,
    category: "Market Trends",
    author: "Market Intelligence Team",
    published_at: "2026-10-12T10:00:00Z",
    created_at: "2026-10-12T10:00:00Z",
    featured_image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-city-79b-gurugram/main/signature%20global%20city%2079b%20gurugram%20exterior%20view1-15582236.webp",
    meta_title: "Why Dwarka Expressway & SPR Are Gurugram's Top Luxury Investment Corridors",
    meta_description:
      "Real estate investment guide on Dwarka Expressway and SPR Gurugram: capital growth, infrastructure, and rental yields.",
  },
  {
    id: 903,
    title: "Leading the Green Revolution: EDGE & IGBC Gold Certified Homes by Signature Global",
    slug: "sustainable-green-homes-edge-igbc-certified-signature-global",
    excerpt:
      "How Signature Global is pioneering sustainable architecture with energy-saving building envelopes, rainwater harvesting, solar integration, and low-carbon materials.",
    content: `
      <p class="lead text-lg text-gray-700 leading-relaxed mb-6">As climate consciousness shapes the future of modern architecture, Signature Global leads Northern India with the highest density of EDGE and IGBC Gold-certified residential developments.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Energy Efficiency & Carbon Reduction</h2>
      <p class="text-gray-700 leading-relaxed mb-6">By utilizing high solar-reflective index (SRI) roof coatings, optimized window-to-wall ratios (WWR), and energy-saving variable refrigerant flow (VRF) HVAC provisions, residents benefit from up to 28% reduction in monthly utility bills while minimizing ecological footprint.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Zero-Discharge Water Management</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Advanced on-site sewage treatment plants (STP) coupled with micro-drip landscape irrigation and rainwater replenishment wells ensure complete water circularity across residential campuses.</p>
    `,
    category: "Sustainability",
    author: "Green Architecture Council",
    published_at: "2026-10-05T10:00:00Z",
    created_at: "2026-10-05T10:00:00Z",
    featured_image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-sarvam-sector-37d-gurugram/main/signature%20global%20savram%20master%20plan6-b614f484.webp",
    meta_title: "EDGE & IGBC Gold Certified Green Homes | Signature Global",
    meta_description:
      "Learn how Signature Global builds sustainable, IGBC Gold certified luxury homes with low carbon footprint and green technologies.",
  },
  {
    id: 904,
    title: "Signature Global Titanium SPR: Skyline Architecture Meets Biophilic Luxury in Sector 71",
    slug: "signature-global-titanium-spr-sector-71-luxury-residences",
    excerpt:
      "An architectural review of Signature Global Titanium SPR — soaring sky-decks, 4.5 BHK luxury suites, and 7-tier security nestled in Gurugram's southern business hub.",
    content: `
      <p class="lead text-lg text-gray-700 leading-relaxed mb-6">Signature Global Titanium SPR is an architectural tour-de-force towering over Sector 71, Gurugram. Designed by internationally acclaimed master planners, the complex introduces soaring 40-storey residential monoliths surrounded by lush private biophilic gardens.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Iconic Skyline Presence in Sector 71</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Positioned along Southern Peripheral Road with unhindered views of the Aravalli biodiversity range, Titanium SPR commands unparalleled presence, offering bespoke 3.5 BHK and 4.5 BHK sky mansions with cantilevered balconies.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Seven-Tier Smart Security & Concierge</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Equipped with AI-powered license plate recognition, biometric facial access for elevators, RFID visitor management, and 24/7 dedicated resident concierge, peace of mind is engineered into every square foot.</p>
    `,
    category: "New Launch",
    author: "Architectural Editorial Desk",
    published_at: "2026-09-29T10:00:00Z",
    created_at: "2026-09-29T10:00:00Z",
    featured_image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-titanium-spr-sector-71/main/signature%20global%20titanium%20spr%20master%20plan5-f9ba51e0.webp",
    meta_title: "Signature Global Titanium SPR Sector 71 Gurugram Luxury High-Rise",
    meta_description:
      "Explore Signature Global Titanium SPR in Sector 71 Gurugram: sky-decks, floor layouts, luxury amenities, and price list.",
  },
  {
    id: 905,
    title: "The Complete NRI Guide to Investing in Signature Global Luxury Properties in Gurugram",
    slug: "nri-investment-guide-gurugram-luxury-real-estate-signature-global",
    excerpt:
      "A comprehensive advisory for non-resident Indian investors: repatriation guidelines, currency hedge benefits, rental yields, and high-growth micro-markets along Dwarka Expressway.",
    content: `
      <p class="lead text-lg text-gray-700 leading-relaxed mb-6">With the Indian rupee currency dynamics and Gurugram's institutional infrastructure surge, non-resident Indian (NRI) capital flows into luxury real estate have hit historic highs. This handbook answers essential legal, tax, and repatriation queries for overseas investors.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">RERA Transparency & FEMA Guidelines</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Under the Foreign Exchange Management Act (FEMA), NRIs and OCIs can acquire unlimited residential properties in India using NRE/NRO banking channels. All Signature Global developments are strictly RERA registered with clear titles, transparent construction milestones, and dedicated escrow accounts.</p>
      <h2 class="text-2xl font-bold text-gray-900 mt-8 mb-4">Dedicated NRI Concierge & End-to-End Property Management</h2>
      <p class="text-gray-700 leading-relaxed mb-6">Signature Global's dedicated NRI Desk provides global consultation, virtual 3D site walk-throughs, Power of Attorney (PoA) assistance, tenancy management, and capital repatriation support across UAE, USA, UK, Singapore, and Canada.</p>
    `,
    category: "NRI Desk",
    author: "Global NRI Advisory Desk",
    published_at: "2026-09-22T10:00:00Z",
    created_at: "2026-09-22T10:00:00Z",
    featured_image:
      "https://cdn.investorsavenue.co.in/projects/signature-global-tonino-lamborghini-residences/main/signature%20global%20tonino%20lamborghini%20exterior%20view1-4e78f993.webp",
    meta_title: "NRI Investment Guide: Gurugram Luxury Real Estate | Signature Global",
    meta_description:
      "Official guide for NRIs investing in Signature Global luxury properties in Gurugram: FEMA, repatriation, tax benefits, and yields.",
  },
];

export async function getDomainBlogs(domain = DOMAIN_SLUG || "signatureglobal"): Promise<BlogPost[]> {
  const targetDomain = domain.toLowerCase();
  const urlsToTry = [
    `${apiOrigin()}/api/${API_VERSION}/blogs/?status=published&page_size=100&domain=${encodeURIComponent(targetDomain)}`,
    `http://localhost:8000/api/v1/blogs/?status=published&page_size=100&domain=${encodeURIComponent(targetDomain)}`,
  ];

  for (const url of urlsToTry) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: {
          Accept: "application/json",
          Origin: "http://localhost:3012",
        },
      });

      if (!res.ok) continue;

      const data = await res.json();
      const rawResults: BlogPost[] = Array.isArray(data.results)
        ? data.results
        : Array.isArray(data)
        ? data
        : [];

      if (rawResults.length > 0) {
        return rawResults.map(formatBlog);
      }
    } catch {
      // Continue to next URL attempt
    }
  }

  return FALLBACK_BLOGS;
}

export async function getBlogBySlug(
  slug: string,
  domain = DOMAIN_SLUG || "signatureglobal"
): Promise<BlogPost | null> {
  const targetDomain = domain.toLowerCase();
  const urlsToTry = [
    `${apiOrigin()}/api/${API_VERSION}/blogs/?slug=${encodeURIComponent(slug)}&domain=${encodeURIComponent(targetDomain)}`,
    `http://localhost:8000/api/v1/blogs/?slug=${encodeURIComponent(slug)}&domain=${encodeURIComponent(targetDomain)}`,
  ];

  for (const url of urlsToTry) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: {
          Accept: "application/json",
          Origin: "http://localhost:3012",
        },
      });

      if (!res.ok) continue;

      const data = await res.json();
      const item = data.results?.[0];
      if (!item) continue;

      // If full content is needed, fetch detail endpoint
      if (item.id) {
        try {
          const detailUrl = `${apiOrigin()}/api/${API_VERSION}/blogs/${item.id}/?domain=${encodeURIComponent(targetDomain)}`;
          const detailRes = await fetch(detailUrl, {
            cache: "no-store",
            headers: {
              Accept: "application/json",
              Origin: "http://localhost:3012",
            },
          });
          if (detailRes.ok) {
            const detailData = await detailRes.json();
            return formatBlog(detailData);
          }
        } catch {
          // Fallback to item
        }
      }

      return formatBlog(item);
    } catch {
      // Continue to next URL attempt
    }
  }

  const fallback = FALLBACK_BLOGS.find((b) => b.slug.toLowerCase() === slug.toLowerCase());
  return fallback ? formatBlog(fallback) : null;
}
