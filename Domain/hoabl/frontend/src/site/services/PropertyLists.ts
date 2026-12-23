"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { API_BASE_URL, apiClient, queryKeys } from "@/site/api";
import { API_ENDPOINTS } from "@/site/conatant";
import type { PropertyListApiResponse, PropertyListItem } from "@/site/types/type";
import {
  PILLAR_COPY,
  type AmenityCard,
  type PlotOption,
  type Project,
  type ProjectCategory,
} from "@/site/lib/projects";

export type PropertyListFilters = {
  sold_property?: boolean;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
};

export type { PropertyListItem, PropertyListApiResponse };

export type PropertyListResult = {
  statusCode: number;
  hasNextPage: boolean;
  next: string | null;
  previous: string | null;
  count: number;
  message: string | null;
  data: Project[];
  ongoing_count: number;
  delivered_count: number;
};

type ApiRow = Record<string, unknown>;

function asString(value: unknown) {
  if (value == null) return "";
  return String(value).trim();
}

function isBlankOrOnRequest(value: unknown) {
  const text = asString(value).toLowerCase();
  return !text || text === "on_request" || text === "on request";
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getPublicApiBase(): string {
  let base = (process.env.NEXT_PUBLIC_API_URL || API_BASE_URL || "https://api.investorsavenue.co.in").replace(/\/+$/, "");
  if (typeof window !== "undefined") {
    if (window.location.hostname !== "localhost" && window.location.hostname !== "127.0.0.1") {
      if (base.includes("localhost") || base.includes("127.0.0.1")) {
        base = "https://api.investorsavenue.co.in";
      }
    }
  } else if (process.env.NODE_ENV === "production") {
    if (base.includes("localhost") || base.includes("127.0.0.1")) {
      base = "https://api.investorsavenue.co.in";
    }
  }
  return base;
}

function resolveMediaUrl(raw: string) {
  let src = raw.trim();
  if (!src) return "";
  const base = getPublicApiBase();
  src = src.replace(/^https?:\/\/localhost:\d+/i, base);
  if (/^https?:\/\//i.test(src)) return src;
  const path = src.startsWith("/") ? src : `/${src}`;
  return `${base}${path}`;
}

function firstImage(row: ApiRow) {
  const main = asString(row.main_image);
  if (main) return resolveMediaUrl(main);

  const images = row.property_images;
  if (Array.isArray(images) && images.length > 0) {
    const first = images[0];
    if (typeof first === "string") return resolveMediaUrl(first);
    if (first && typeof first === "object") {
      const url = asString((first as ApiRow).image ?? (first as ApiRow).url);
      if (url) return resolveMediaUrl(url);
    }
  }

  return "";
}

function imagePool(row: ApiRow) {
  const pool: string[] = [];
  const cover = firstImage(row);
  if (cover) pool.push(cover);

  const images = row.property_images;
  if (Array.isArray(images)) {
    for (const item of images) {
      const url =
        typeof item === "string"
          ? resolveMediaUrl(item)
          : item && typeof item === "object"
            ? resolveMediaUrl(
                asString((item as ApiRow).image ?? (item as ApiRow).url)
              )
            : "";
      if (url && !pool.includes(url)) pool.push(url);
    }
  }

  return pool;
}

function formatPrice(value: unknown) {
  if (isBlankOrOnRequest(value)) return "Enquire for pricing";
  const numeric = Number(asString(value).replace(/,/g, ""));
  if (!Number.isFinite(numeric) || numeric <= 0) return asString(value);
  if (numeric >= 10_000_000) return `₹${(numeric / 10_000_000).toFixed(2)} Cr`;
  if (numeric >= 100_000) return `₹${(numeric / 100_000).toFixed(2)} L`;
  return `₹${numeric.toLocaleString("en-IN")}`;
}

function formatPricePerSqft(value: unknown) {
  if (isBlankOrOnRequest(value)) return "On Request";
  const formatted = formatPrice(value);
  if (formatted === "Enquire for pricing") return "On Request";
  return `${formatted} / sq.ft`;
}

function formatArea(value: unknown, unit = "sq. ft") {
  if (isBlankOrOnRequest(value)) return "";
  const numeric = Number(asString(value).replace(/,/g, ""));
  if (Number.isFinite(numeric) && numeric > 0) {
    return `${numeric.toLocaleString("en-IN")} ${unit}`;
  }
  return `${asString(value)} ${unit}`;
}

function mapCategory(type: string, subtype: string): ProjectCategory {
  const haystack = `${type} ${subtype}`.toLowerCase();
  if (haystack.includes("retail")) return "Retail";
  if (haystack.includes("land") || haystack.includes("plot")) {
    return "Master Development";
  }
  if (
    haystack.includes("commercial") ||
    haystack.includes("office") ||
    haystack.includes("shop")
  ) {
    return "Commercial";
  }
  return "Residential";
}

function mapStatus(row: ApiRow): Project["status"] {
  const sold = row.sold_property;
  if (sold === true || sold === "true" || sold === 1) return "Delivered";
  const statusName = asString(row.project_status_name || row.status).toLowerCase();
  if (
    statusName.includes("ready") ||
    statusName.includes("deliver") ||
    statusName.includes("complete")
  ) {
    return "Delivered";
  }
  const possession = asString(row.posession || row.possession || row.possession_date).toLowerCase();
  if (possession.includes("ready")) return "Delivered";
  return "Ongoing";
}

function locationLine(row: ApiRow) {
  return [
    ...new Set(
      [row.locality, row.address, row.city]
        .map(asString)
        .filter((part) => part && !isBlankOrOnRequest(part))
    ),
  ].join(", ");
}

function parseMapCoords(row: ApiRow) {
  const lat = Number(row.lat ?? row.latitude);
  const lng = Number(row.lng ?? row.longitude);
  if (Number.isFinite(lat) && Number.isFinite(lng) && lat !== 0 && lng !== 0) {
    return { lat, lng };
  }

  const mapUrl = asString(row.google_map_url);
  const match = mapUrl.match(/@(-?\d+\.?\d*),(-?\d+\.?\d*)/)
    ?? mapUrl.match(/q=(-?\d+\.?\d*),(-?\d+\.?\d*)/);
  if (match) {
    return { lat: Number(match[1]), lng: Number(match[2]) };
  }

  return { lat: 28.4595, lng: 77.0266 };
}

function amenityNames(row: ApiRow) {
  const source = row.amenities;
  if (!Array.isArray(source)) return [] as string[];
  return source
    .map((item) => {
      if (typeof item === "string") return item.trim();
      if (item && typeof item === "object") {
        return asString((item as ApiRow).name || (item as ApiRow).title);
      }
      return "";
    })
    .filter(Boolean);
}

function plotsFromRow(row: ApiRow, fallbackPrice: string, fallbackSize: string) {
  const plots: PlotOption[] = [];
  const configurations = Array.isArray(row.configurations)
    ? row.configurations
    : [];

  for (const config of configurations) {
    if (!config || typeof config !== "object") continue;
    const options = Array.isArray((config as ApiRow).carpet_area_options)
      ? ((config as ApiRow).carpet_area_options as ApiRow[])
      : [];
    for (const option of options) {
      const sqft =
        formatArea(option.super_area || option.carpet_area) ||
        asString((config as ApiRow).configuration);
      if (!sqft) continue;
      plots.push({
        sizeSqFt: sqft,
        sizeSqM: formatArea(option.carpet_area, "sq. m") || sqft,
        price: formatPrice(option.asking_price) || fallbackPrice,
      });
    }
  }

  if (plots.length > 0) return plots;

  return [
    {
      sizeSqFt: fallbackSize || "Enquire for sizes",
      sizeSqM: fallbackSize || "Enquire for sizes",
      price: fallbackPrice,
    },
  ];
}

function pick(pool: string[], index: number, fallback: string) {
  if (pool.length === 0) return fallback;
  return pool[index % pool.length]!;
}

function stripHtml(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

export function mapProperty(row: ApiRow): Project {
  const name =
    asString(row.project_name || row.title || row.name) || "Untitled project";
  // Prefer SEO slug; never use numeric id as the public project URL slug.
  const slug = asString(row.slug) || slugify(name) || asString(row.id);
  const city =
    asString(row.city_name) ||
    asString(row.city) ||
    asString(row.locality) ||
    asString(row.address);
  const sector = asString(row.sector_name);
  const location =
    locationLine(row) ||
    [sector, city].filter(Boolean).join(", ") ||
    city;
  const rawDescription = asString(
    row.about_project || row.description || row.meta_description,
  );
  const description = stripHtml(rawDescription);
  const tagline =
    asString(row.tagline) ||
    asString(row.meta_title) ||
    description.slice(0, 120) ||
    asString(row.property_subtype_name || row.property_subtype || row.project_type_name || row.property_type) ||
    "Premium project";
  const image = firstImage(row);
  const pool = imagePool(row);
  const fallbackImage = image || "";
  const price = formatPrice(
    row.asking_price ||
      row.price_range ||
      (row.pricing && typeof row.pricing === "object"
        ? Object.values(row.pricing as Record<string, unknown>).find(
            (v) => v && typeof v === "object" && (v as ApiRow).asking_price,
          ) &&
          ((Object.values(row.pricing as Record<string, unknown>).find(
            (v) => v && typeof v === "object" && (v as ApiRow).asking_price,
          ) as ApiRow).asking_price)
        : undefined) ||
      row.price_per_sqft,
  );
  const size =
    formatArea(row.built_up_area || row.plot_area || row.carpet_area) ||
    asString(row.configuration) ||
    asString(row.bhk_name);
  const amenities = amenityNames(row);
  const amenityCards: AmenityCard[] = (amenities.length
    ? amenities
    : ["Clubhouse", "Landscaped Greens", "Security", "Parking"]
  ).map((title, index) => ({
    title,
    description: `Experience ${title.toLowerCase()} at ${name}.`,
    image: pick(pool, index, fallbackImage),
  }));
  const typeName = asString(row.project_type_name || row.property_type);
  const subtypeName = asString(row.property_subtype_name || row.property_subtype);

  return {
    slug,
    name,
    category: mapCategory(typeName, subtypeName),
    location,
    city,
    mapCoords: parseMapCoords(row),
    mapEmbedUrl: asString(row.google_map_url).includes("output=embed")
      ? asString(row.google_map_url)
      : undefined,
    tagline,
    description: description || tagline,
    image: fallbackImage,
    logo: asString(row.logo) ? resolveMediaUrl(asString(row.logo)) : undefined,
    size: size || undefined,
    price,
    pricePerSqft: formatPricePerSqft(row.price_per_sqft),
    featured: Boolean(row.featured_property || row.flagship || row.is_featured),
    status: mapStatus(row),
    amenities,
    highlights: [location, typeName, city].filter(Boolean),
    detail: {
      overviewTitle: `${city} — ${name}`,
      overviewBody: description || tagline,
      overviewImage: pick(pool, 0, fallbackImage),
      virtualTourTitle: "Walk Through the Project",
      virtualTourBody: `Explore ${name} and its surroundings in ${location}.`,
      virtualTourImage: pick(pool, 1, fallbackImage),
      amenityCards,
      pillarsTitle: `${city} Growth Story`,
      pillarsSubtitle: "Six Pillars. One Vision.",
      pillars: PILLAR_COPY.map((pillar, index) => ({
        ...pillar,
        image: pick(pool, index, fallbackImage),
      })),
      investmentTitle: "Faith Fuels Fortune",
      investmentCards: [
        {
          title: "Capital Appreciation",
          description: `${city} continues to see strong growth around ${name}.`,
          image: pick(pool, 0, fallbackImage),
        },
        {
          title: "Rental Income",
          description: `${name} is positioned for rental demand in ${city}.`,
          image: pick(pool, 1, fallbackImage),
        },
      ],
      buyerKnow:
        asString(row.meta_description) ||
        `Before exploring ${name}, buyers should review RERA status, inventory, and current pricing.`,
      designedFor: `${name} is designed for buyers and investors seeking long-term value in ${city}.`,
      plots: plotsFromRow(row, price, size),
      areaLabel: size || undefined,
      heroShowcaseImage: pick(pool, 0, fallbackImage),
    },
  };
}

function firstObject(value: unknown): ApiRow | null {
  if (Array.isArray(value) && value[0] && typeof value[0] === "object") {
    return value[0] as ApiRow;
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    return value as ApiRow;
  }
  return null;
}

function mapEmbedUrl(url: string) {
  if (!url) return undefined;
  if (url.includes("output=embed")) return url;
  try {
    const parsed = new URL(url);
    const query = parsed.searchParams.get("query") || parsed.searchParams.get("q");
    if (query) {
      return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
    }
  } catch {
    return undefined;
  }
  return undefined;
}

export function mapPropertyDetail(row: ApiRow): Project {
  const base = mapProperty(row);
  const fallbackImage = base.image;
  const overview = firstObject(row.overview);
  const virtualTour = firstObject(row.virtual_tour);
  const growth = firstObject(row.growth_pillars);
  const fortune = firstObject(row.faith_fuels_fortune);
  const bookACall = firstObject(row.book_a_call);
  const ownership = firstObject(row.property_ownership);
  const branded = firstObject(row.branded_land);
  const faqsBlock = firstObject(row.faqs);

  const amenitySource = Array.isArray(row.amenities) ? row.amenities : [];
  const amenityCards = amenitySource
    .map((item) => {
      if (!item || typeof item !== "object") return null;
      const record = item as ApiRow;
      const title = asString(record.name || record.title);
      if (!title) return null;
      return {
        title,
        description: asString(record.description),
        image: asString(record.image)
          ? resolveMediaUrl(asString(record.image))
          : fallbackImage,
      };
    })
    .filter((item) => item !== null);

  const pillarRows = Array.isArray(growth?.pillars) ? (growth.pillars as ApiRow[]) : [];
  const pillars = pillarRows
    .filter((item) => item.is_active !== false)
    .slice()
    .sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0))
    .map((item) => ({
      title: asString(item.label || item.title),
      description: asString(item.description),
      image: asString(item.image)
        ? resolveMediaUrl(asString(item.image))
        : fallbackImage,
    }))
    .filter((item) => item.title);

  const highlightRows = Array.isArray(fortune?.highlights)
    ? (fortune.highlights as ApiRow[])
    : [];
  const investmentCards = highlightRows
    .map((item) => ({
      title: asString(item.title),
      description: asString(item.description),
      image: asString(item.image)
        ? resolveMediaUrl(asString(item.image))
        : fallbackImage,
    }))
    .filter((item) => item.title);

  const benefitRows = Array.isArray(bookACall?.benefits)
    ? (bookACall.benefits as ApiRow[])
    : [];
  const callBenefits = benefitRows
    .map((item) => asString(item.text || item.title))
    .filter(Boolean);

  const stepRows = Array.isArray(ownership?.steps)
    ? (ownership.steps as ApiRow[])
    : [];
  const ownershipSteps = stepRows
    .map((item) => ({
      step: asString(item.step_number || item.step),
      title: asString(item.title),
      description: asString(item.description),
      duration: asString(item.duration) || undefined,
    }))
    .filter((item) => item.title);

  const featureRows = Array.isArray(branded?.features)
    ? (branded.features as ApiRow[])
    : [];
  const brandedLandItems = featureRows
    .map((item) => ({
      title: asString(item.title),
      description: asString(item.description),
      image: asString(item.icon || item.image)
        ? resolveMediaUrl(asString(item.icon || item.image))
        : "",
    }))
    .filter((item) => item.title);

  const faqRows = Array.isArray(faqsBlock?.items)
    ? (faqsBlock.items as ApiRow[])
    : [];
  const faqs = faqRows
    .map((item) => ({
      question: asString(item.question),
      answer: asString(item.answer),
    }))
    .filter((item) => item.question);

  const plotUnit = asString(row.plot_area_unit) || "sq. ft";
  const areaLabel =
    formatArea(row.plot_area, plotUnit) ||
    [asString(row.floor_no) && `Floor ${asString(row.floor_no)}`, asString(row.total_floors) && `${asString(row.total_floors)} floors`]
      .filter(Boolean)
      .join(" · ") ||
    base.detail.areaLabel;

  return {
    ...base,
    size: areaLabel || base.size,
    mapEmbedUrl: mapEmbedUrl(asString(row.google_map_url)) ?? base.mapEmbedUrl,
    detail: {
      ...base.detail,
      overviewTitle:
        asString(overview?.overview_title) || base.detail.overviewTitle,
      overviewBody:
        asString(overview?.overview_description) || base.detail.overviewBody,
      overviewImage: asString(overview?.overview_image)
        ? resolveMediaUrl(asString(overview?.overview_image))
        : base.detail.overviewImage,
      virtualTourTitle:
        asString(virtualTour?.virtual_title) || base.detail.virtualTourTitle,
      virtualTourBody:
        asString(virtualTour?.virtual_description) ||
        base.detail.virtualTourBody,
      virtualTourImage: asString(virtualTour?.virtual_image)
        ? resolveMediaUrl(asString(virtualTour?.virtual_image))
        : base.detail.virtualTourImage,
      amenityCards: amenityCards.length ? amenityCards : base.detail.amenityCards,
      pillarsTitle: asString(growth?.title) || base.detail.pillarsTitle,
      pillarsSubtitle: asString(growth?.subtitle) || base.detail.pillarsSubtitle,
      pillars: pillars.length ? pillars : base.detail.pillars,
      investmentTitle:
        asString(fortune?.title) || base.detail.investmentTitle,
      investmentCards: investmentCards.length
        ? investmentCards
        : base.detail.investmentCards,
      buyerKnow: faqs[0]?.answer || base.detail.buyerKnow,
      designedFor:
        asString(bookACall?.subtitle) || base.detail.designedFor,
      areaLabel: areaLabel || undefined,
      heroShowcaseImage: base.image,
      callTitle: asString(bookACall?.title) || undefined,
      callSubtitle: asString(bookACall?.subtitle) || undefined,
      callBenefits: callBenefits.length ? callBenefits : undefined,
      ownershipTitle: asString(ownership?.title) || undefined,
      ownershipCta: asString(ownership?.cta_text) || undefined,
      ownershipSteps: ownershipSteps.length ? ownershipSteps : undefined,
      brandedLandTitle: asString(branded?.title) || undefined,
      brandedLandItems: brandedLandItems.length ? brandedLandItems : undefined,
      faqTitle: asString(faqsBlock?.title) || undefined,
      faqIntro: asString(faqsBlock?.intro) || undefined,
      faqs: faqs.length ? faqs : undefined,
    },
  };
}

type DomainProjectsPayload = {
  count?: number;
  results?: ApiRow[];
  featured_project_ids?: number[];
  builder_slug?: string;
};

/** Domain FE listings — builder-scoped only (never global /public/property or M3M static). */
export async function fetchPropertyLists(
  filters?: PropertyListFilters
): Promise<PropertyListResult> {
  try {
    const payload = await apiClient.get<DomainProjectsPayload>(
      API_ENDPOINTS.domainProjects,
      { unwrap: false },
    );

    const all = (Array.isArray(payload?.results) ? payload.results : []).map((row) =>
      mapProperty(row),
    );
    const ongoing = all.filter((p) => p.status === "Ongoing").length;
    const delivered = all.filter((p) => p.status === "Delivered").length;

    let mapped = all;
    if (filters?.sold_property === true) {
      mapped = mapped.filter((p) => p.status === "Delivered");
    } else if (filters?.sold_property === false) {
      mapped = mapped.filter((p) => p.status === "Ongoing");
    }

    const q = filters?.search?.trim().toLowerCase();
    if (q) {
      mapped = mapped.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q),
      );
    }

    const page = Math.max(1, filters?.page ?? 1);
    const pageSize = Math.max(1, filters?.page_size ?? 6);
    const start = (page - 1) * pageSize;
    const pageRows = mapped.slice(start, start + pageSize);

    return {
      statusCode: 200,
      hasNextPage: start + pageSize < mapped.length,
      next: null,
      previous: page > 1 ? "prev" : null,
      count: mapped.length,
      message: null,
      data: pageRows,
      ongoing_count: ongoing,
      delivered_count: delivered,
    };
  } catch {
    // Empty — never fall back to M3M static seed projects.
    return {
      statusCode: 200,
      hasNextPage: false,
      next: null,
      previous: null,
      count: 0,
      message: null,
      data: [],
      ongoing_count: 0,
      delivered_count: 0,
    };
  }
}

export async function fetchPropertyBySlug(slug: string) {
  try {
    const payload = await apiClient.get<DomainProjectsPayload>(
      API_ENDPOINTS.domainProjects,
      { unwrap: false },
    );
    const rows = Array.isArray(payload?.results) ? payload.results : [];
    const match = rows.find(
      (row) =>
        asString(row.slug) === slug ||
        asString(row.id) === slug ||
        slugify(asString(row.name)) === slug,
    );
    if (match) return mapProperty(match);
  } catch {
    // ignore
  }

  return undefined;
}

export function usePropertyLists(filters?: PropertyListFilters) {
  return useQuery({
    queryKey: queryKeys.propertyLists.list(filters),
    queryFn: () => fetchPropertyLists(filters),
    placeholderData: keepPreviousData,
  });
}

export function useProperty(slug: string) {
  return useQuery({
    queryKey: queryKeys.propertyLists.detail(slug),
    queryFn: () => fetchPropertyBySlug(slug),
    enabled: Boolean(slug),
  });
}
