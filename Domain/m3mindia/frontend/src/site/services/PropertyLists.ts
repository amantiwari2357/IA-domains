"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { API_BASE_URL, apiClient, queryKeys } from "@/site/api";
import { API_ENDPOINTS } from "@/site/conatant";
import type {
  PropertyDetailApiResponse,
  PropertyDetailPageApiResponse,
  PropertyListApiResponse,
  PropertyListItem,
} from "@/site/types/type";
import {
  PILLAR_COPY,
  getProjectBySlug,
  projects as staticProjects,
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

function resolveMediaUrl(raw: string) {
  let src = (raw || "").trim();
  if (!src) return "";
  if (src.includes("https://") || src.includes("http://")) {
    const lastIdx = Math.max(src.lastIndexOf("https://"), src.lastIndexOf("http://"));
    if (lastIdx > 0) src = src.slice(lastIdx);
  }
  if (src.includes("key=") || src.includes("key%3D")) {
    try {
      const match = src.match(/key(?:=|%3D)([^&"']+)/i);
      if (match) {
        const decodedKey = decodeURIComponent(match[1]).replace(/^\/+/, "");
        return `https://cdn.investorsavenue.co.in/${encodeURI(decodedKey)}`;
      }
    } catch {}
  }
  if (src.includes("investorsavenue-assets-prod.s3") || src.includes("s3.amazonaws.com")) {
    try {
      const u = new URL(src);
      return `https://cdn.investorsavenue.co.in${u.pathname}`;
    } catch {
      return src.replace(/https?:\/\/[^\/]+/, "https://cdn.investorsavenue.co.in");
    }
  }
  if (/^https?:\/\//i.test(src)) {
    if (src.includes("localhost:8000/media/")) {
      return src.replace("http://localhost:8000/media/", "https://cdn.investorsavenue.co.in/media/");
    }
    return src;
  }
  if (src.startsWith("/media/")) {
    return `https://cdn.investorsavenue.co.in${src}`;
  }
  if (src.startsWith("/images/")) {
    return src;
  }
  if (!API_BASE_URL) return src;
  const path = src.startsWith("/") ? src : `/${src}`;
  return `${API_BASE_URL}${path}`;
}

function firstImage(row: ApiRow) {
  const main = asString(row.main_image);
  if (main) {
    const resolved = resolveMediaUrl(main);
    if (resolved) return resolved;
  }

  const images = row.property_images;
  if (Array.isArray(images) && images.length > 0) {
    const first = images[0];
    if (typeof first === "string") {
      const resolved = resolveMediaUrl(first);
      if (resolved) return resolved;
    }
    if (first && typeof first === "object") {
      const url = asString((first as ApiRow).image ?? (first as ApiRow).url);
      if (url) {
        const resolved = resolveMediaUrl(url);
        if (resolved) return resolved;
      }
    }
  }

  const staticP = staticProjects.find((p) => p.slug === asString(row.slug));
  if (staticP?.image) return staticP.image;

  return "/images/projects/m3m-the-cullinan/cover.webp";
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

function resolveProjectPrice(askingPrice: unknown, pricePerSqft: unknown): string {
  if (!isBlankOrOnRequest(askingPrice)) {
    return formatPrice(askingPrice);
  }
  if (!isBlankOrOnRequest(pricePerSqft)) {
    const formatted = formatPrice(pricePerSqft);
    if (formatted !== "Enquire for pricing") {
      return `${formatted} / sq.ft.`;
    }
  }
  return "Enquire for pricing";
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
  const possession = asString(row.posession || row.possession).toLowerCase();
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

function getM3MVerticalVisual(propertyType: unknown, subtype: unknown) {
  const t = asString(propertyType).toLowerCase();
  const st = asString(subtype).toLowerCase();
  if (st.includes("retail") || st.includes("sco") || t.includes("retail") || t.includes("commercial")) {
    return "/images/m3m/verticals/retail.webp";
  }
  if (st.includes("office") || t.includes("office")) {
    return "/images/m3m/verticals/office.webp";
  }
  if (st.includes("apartment") || st.includes("service")) {
    return "/images/m3m/verticals/service-apartments.webp";
  }
  if (st.includes("leasing") || t.includes("leasing") || st.includes("plot")) {
    return "/images/m3m/verticals/leasing.webp";
  }
  return "/images/m3m/verticals/residential.webp";
}

export function mapProperty(row: ApiRow): Project {
  const name =
    asString(row.project_name || row.title || row.name) || "Untitled project";
  const slug = asString(row.slug) || slugify(name) || asString(row.id);
  const id = asString(row.id);
  const city =
    asString(row.city) || asString(row.locality) || asString(row.address);
  const location = locationLine(row) || city;
  const description = asString(row.description || row.meta_description);
  const tagline =
    asString(row.tagline) ||
    description ||
    asString(row.property_subtype || row.property_type) ||
    "Premium project";
  const image = firstImage(row);
  const pool = imagePool(row);
  const fallbackImage = image || "/images/m3m/assets/m3m-logo.png";
  const price = resolveProjectPrice(row.asking_price, row.price_per_sqft);
  const size =
    formatArea(row.built_up_area || row.plot_area || row.carpet_area) ||
    asString(row.configuration);
  const amenities = amenityNames(row);

  return {
    id: id || undefined,
    slug,
    name,
    category: mapCategory(
      asString(row.property_type),
      asString(row.property_subtype)
    ),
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
    posession: asString(row.posession || row.possession),
    posessionLabel: asString(row.posession || row.possession) || undefined,
    property_type: asString(row.property_type).toLowerCase(),
    property_subtype: asString(row.property_subtype).toLowerCase(),
    configuration: asString(row.configuration) || undefined,
    sold_property: Boolean(row.sold_property === true || row.sold_property === "true" || row.sold_property === 1),
    amenities,
    highlights: [location, asString(row.property_type), city].filter(Boolean),
    detail: {
      overviewTitle: `${city} — ${name}`,
      overviewBody: description || tagline,
      overviewImage: pool.length > 2 ? pool[2] : undefined,
      virtualTourTitle: "Walk Through the Project",
      virtualTourBody: `Explore ${name} and its surroundings in ${location}.`,
      virtualTourImage: pool.length > 1 ? pool[1] : getM3MVerticalVisual(row.property_type, row.property_subtype),
      amenityCards: [],
      pillarsTitle: "",
      pillarsSubtitle: "",
      pillars: [],
      investmentTitle: "",
      investmentCards: [],
      buyerKnow:
        asString(row.meta_description) ||
        `Before exploring ${name}, buyers should review RERA status, inventory, and current pricing.`,
      designedFor: `${name} is designed for buyers and investors seeking long-term value in ${city}.`,
      plots: plotsFromRow(row, price, size),
      areaLabel: size || undefined,
      heroShowcaseImage: fallbackImage,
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
  const amenityCards: AmenityCard[] = amenitySource
    .map((item): AmenityCard | null => {
      if (!item || typeof item !== "object") return null;
      const record = item as ApiRow;
      const title = asString(record.name || record.title);
      if (!title) return null;
      const img = asString(record.image || record.icon);
      return {
        title,
        description: asString(record.description) || `Experience ${title.toLowerCase()} at ${base.name}.`,
        image: img ? resolveMediaUrl(img) : undefined,
      };
    })
    .filter((item): item is AmenityCard => item !== null && Boolean(item.title));

  const pillarRows = Array.isArray(growth?.pillars) ? (growth.pillars as ApiRow[]) : [];
  const pillars = pillarRows
    .filter((item) => item.is_active !== false)
    .slice()
    .sort((a, b) => Number(a.order ?? 0) - Number(b.order ?? 0))
    .map((item) => ({
      title: asString(item.label || item.title),
      description: asString(item.description),
      image: asString(item.image) ? resolveMediaUrl(asString(item.image)) : "",
    }))
    .filter((item) => item.title);

  const highlightRows = Array.isArray(fortune?.highlights)
    ? (fortune.highlights as ApiRow[])
    : [];
  const investmentCards = highlightRows
    .map((item) => ({
      title: asString(item.title),
      description: asString(item.description),
      image: asString(item.image) ? resolveMediaUrl(asString(item.image)) : "",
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

  const overviewImg = asString(overview?.overview_image);
  const virtualTourImg = asString(virtualTour?.virtual_image);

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
      overviewImage: overviewImg
        ? resolveMediaUrl(overviewImg)
        : base.detail.overviewImage,
      virtualTourTitle:
        asString(virtualTour?.virtual_title) || base.detail.virtualTourTitle,
      virtualTourBody:
        asString(virtualTour?.virtual_description) ||
        base.detail.virtualTourBody,
      virtualTourImage: virtualTourImg
        ? resolveMediaUrl(virtualTourImg)
        : base.detail.virtualTourImage,
      amenityCards,
      pillarsTitle: asString(growth?.title) || (pillars.length ? `${base.city} Growth Story` : ""),
      pillarsSubtitle: asString(growth?.subtitle) || (pillars.length ? "Six Pillars. One Vision." : ""),
      pillars,
      investmentTitle:
        asString(fortune?.title) || (investmentCards.length ? "Faith Fuels Fortune" : ""),
      investmentCards,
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

function isM3MRow(row: ApiRow): boolean {
  if (!row || typeof row !== "object") return false;
  const t = asString(row.title || row.name || row.project_name).toLowerCase();
  const slug = asString(row.slug).toLowerCase();
  const dev =
    typeof row.developer === "object" && row.developer !== null
      ? asString((row.developer as ApiRow).brand_name).toLowerCase()
      : asString(row.developer || row.developer_name).toLowerCase();

  return (
    t.includes("m3m") ||
    slug.includes("m3m") ||
    dev.includes("m3m") ||
    t === "nagpur marina" ||
    t === "premium varanasi"
  );
}

export async function fetchPropertyLists(
  filters?: PropertyListFilters
): Promise<PropertyListResult> {
  try {
    const payload = await apiClient.get<PropertyListApiResponse>(
      API_ENDPOINTS.propertyLists,
      {
        unwrap: false,
        params: {
          sold_property: filters?.sold_property,
          search: filters?.search?.trim() || undefined,
          ordering: filters?.ordering,
          page: filters?.page,
          page_size: filters?.page_size ?? 100,
          per_page: filters?.page_size ?? 100,
          domain: "m3mindia",
        },
      }
    );

    const rows = Array.isArray(payload?.data) ? payload.data : [];
    const filteredRows = rows.filter((r) => isM3MRow(r as ApiRow));

    return {
      statusCode: payload.statusCode ?? 200,
      hasNextPage: Boolean(payload.hasNextPage),
      next: payload.next ?? null,
      previous: payload.previous ?? null,
      count: payload.count ?? filteredRows.length,
      message: payload.message ?? null,
      data: filteredRows.map((row) => mapProperty(row as ApiRow)),
      ongoing_count: payload.ongoing_count ?? 0,
      delivered_count: payload.delivered_count ?? 0,
    };
  } catch {
    return fallbackPropertyLists(filters);
  }
}

function fallbackPropertyLists(
  filters?: PropertyListFilters
): PropertyListResult {
  let rows = [...staticProjects];

  if (filters?.sold_property === true) {
    rows = rows.filter((p) => p.status === "Delivered");
  } else if (filters?.sold_property === false) {
    rows = rows.filter((p) => p.status === "Ongoing");
  }

  const q = filters?.search?.trim().toLowerCase();
  if (q) {
    rows = rows.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.city.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }

  const page = Math.max(1, filters?.page ?? 1);
  const pageSize = Math.max(1, filters?.page_size ?? (rows.length || 6));
  const start = (page - 1) * pageSize;
  const pageRows = rows.slice(start, start + pageSize);
  const ongoing = staticProjects.filter((p) => p.status === "Ongoing").length;
  const delivered = staticProjects.filter((p) => p.status === "Delivered").length;

  return {
    statusCode: 200,
    hasNextPage: start + pageSize < rows.length,
    next: null,
    previous: null,
    count: rows.length,
    message: null,
    data: pageRows,
    ongoing_count: ongoing,
    delivered_count: delivered,
  };
}

export async function fetchPropertyBySlug(slug: string) {
  try {
    const payload = await apiClient.get<PropertyDetailPageApiResponse>(
      API_ENDPOINTS.propertyDetailPage(slug),
      { unwrap: false }
    );
    const row = payload.data;
    if (row && typeof row === "object" && !Array.isArray(row)) {
      if (!isM3MRow(row as ApiRow)) return null;
      return mapPropertyDetail(row as ApiRow);
    }
  } catch {
    // Fall back to list/get-by-id when detail-page is unavailable.
  }

  try {
    const payload = await apiClient.get<PropertyDetailApiResponse>(
      API_ENDPOINTS.propertyById(slug),
      { unwrap: false }
    );
    const row = payload.data;
    if (row && typeof row === "object" && !Array.isArray(row)) {
      if (!isM3MRow(row as ApiRow)) return null;
      return mapProperty(row as ApiRow);
    }
  } catch {
    // Fall back to the public list when get-by-id is unavailable.
  }

  try {
    const result = await fetchPropertyLists();
    const fromList = result.data.find(
      (property) => property.slug === slug || property.id === slug
    );
    if (fromList) return fromList;
  } catch {
    // ignore
  }

  const staticMatch = getProjectBySlug(slug);
  if (staticMatch && isM3MRow(staticMatch as unknown as ApiRow)) {
    return staticMatch;
  }
  return null;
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
