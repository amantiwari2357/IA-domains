import {
  ADMIN_LIST_MAX_PER_PAGE,
  clampAdminListPerPage,
  normalizeAdminListPage,
} from "@/lib/utils";
import {
  dummyOk,
  dummyProperties,
} from "@/lib/dummy/admin-store";
import { api, AppError } from "@/lib/api";
import { API_ENDPOINT } from "@/lib/constants/URL";
import {
  toDetailPageCreateFormData,
  toDetailPageUpdateFormData,
} from "@/lib/property/to-detail-page-payload";
import {
  normalizeSimilarProjects,
  type SimilarProjectLink,
} from "@/lib/property/normalize-similar-projects";
import type { DetailPageCreateForm } from "@/schema/detail-page-create.schema";
import {
  propertyConfigurationsForPayload,
  propertyFaqsForPayload,
  propertyTagsForPayload,
} from "@/schema/properties.schema";
import {
  IPropertyFullInfo,
  PropertiesListApiResponse,
} from "@/types/property.type";

type RawPropertyListResponse = {
  statusCode?: number;
  message?: string | null;
  data?: unknown;
  results?: unknown;
  hasNextPage?: boolean;
  next?: string | null;
  previous?: string | null;
  count?: number;
};

function normalizePropertyImages(value: unknown): unknown {
  if (Array.isArray(value)) return value;
  if (typeof value === "string" && value.trim()) return [value.trim()];
  return value;
}

function normalizePropertyListItem(item: unknown): IPropertyFullInfo {
  if (!item || typeof item !== "object") return item as IPropertyFullInfo;
  const row = item as Record<string, unknown>;
  return {
    ...row,
    property_images: normalizePropertyImages(row.property_images),
  } as IPropertyFullInfo;
}

function normalizePropertiesListResponse(
  raw: RawPropertyListResponse,
): PropertiesListApiResponse {
  const rows = Array.isArray(raw.results)
    ? raw.results
    : Array.isArray(raw.data)
      ? raw.data
      : [];
  const data = rows.map(normalizePropertyListItem);
  const next = raw.next ?? null;
  const previous = raw.previous ?? null;
  const count =
    typeof raw.count === "number" && Number.isFinite(raw.count)
      ? raw.count
      : data.length;

  return {
    statusCode: raw.statusCode ?? 200,
    message: raw.message ?? null,
    data,
    results: data,
    hasNextPage: Boolean(raw.hasNextPage ?? next),
    next,
    previous,
    count,
  };
}

async function getPropertiesPage(params: {
  search?: string;
  page: number;
  per_page: number;
  sold_property?: boolean;
  ordering?: string;
}): Promise<PropertiesListApiResponse> {
  const page = normalizeAdminListPage(params.page);
  const per_page = clampAdminListPerPage(params.per_page);
  const query: Record<string, string | number | boolean> = {
    page,
    per_page,
  };
  const search = params.search?.trim();
  if (search) query.search = search;
  if (typeof params.sold_property === "boolean") {
    query.sold_property = params.sold_property;
  }
  const ordering = params.ordering?.trim();
  if (ordering) query.ordering = ordering;

  const res = await api<IPropertyFullInfo[]>(API_ENDPOINT.PROPERTY.LIST, {
    query,
  });
  return normalizePropertiesListResponse(res as RawPropertyListResponse);
}

function findPropertyIndex(id: string | number) {
  return dummyProperties.findIndex((p) => String(p.id) === String(id));
}


export const PROPERTY_FILE_FIELD_KEYS = [
  "main_image",
  "brochure",
  "floor_plan_images",
  "master_plan_images",
] as const;
export type PropertyFileFieldKey = (typeof PROPERTY_FILE_FIELD_KEYS)[number];

function amenityLabelFromUnknown(value: unknown): string {
  if (typeof value === "string") return value.trim();
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value).trim();
  }
  if (value && typeof value === "object") {
    const row = value as Record<string, unknown>;
    if (typeof row.name === "string") return row.name.trim();
    if (typeof row.label === "string") return row.label.trim();
    if (typeof row.title === "string") return row.title.trim();
  }
  return "";
}


export function normalizeAmenitiesForForm(value: unknown): string[] {
  if (value === undefined || value === null || value === "") return [];
  if (Array.isArray(value)) {
    return value
      .map(amenityLabelFromUnknown)
      .filter(Boolean);
  }
  if (typeof value === "string") {
    const t = value.trim();
    if (!t) return [];
    if (t.startsWith("[") || t.startsWith("{")) {
      try {
        const parsed = JSON.parse(t) as unknown;
        if (Array.isArray(parsed)) {
          return parsed.map(amenityLabelFromUnknown).filter(Boolean);
        }
      } catch {
        
      }
    }
    return t.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

const FORM_DATA_JSON_KEYS = new Set([
  "amenities",
  "configurations",
  "faqs",
  "property_images_data",
  "recent_updates",
  "tags",
]);

function appendJsonFormField(
  formData: FormData,
  key: string,
  value: unknown,
): void {
  formData.append(key, JSON.stringify(value ?? []));
}

function appendConfigurationImages(
  formData: FormData,
  configurations: unknown,
): void {
  if (!Array.isArray(configurations)) return;
  configurations.forEach((item, index) => {
    if (!item || typeof item !== "object") return;
    const row = item as Record<string, unknown>;
    const image2d = row.image_2d;
    const image3d = row.image_3d;
    if (image2d instanceof File || image2d instanceof Blob) {
      formData.append(`configurations_${index}_image_2d`, image2d);
    }
    if (image3d instanceof File || image3d instanceof Blob) {
      formData.append(`configurations_${index}_image_3d`, image3d);
    }
  });
}

const toFormData = (property: IPropertyFullInfo) => {
  const formData = new FormData();
  const entries = { ...(property as Record<string, unknown>) };

  const metaTitleRaw = entries.meta_title;
  const metaDescRaw = entries.meta_description;
  delete entries.meta_title;
  delete entries.meta_description;

  const amenitiesList = normalizeAmenitiesForForm(entries.amenities);
  delete entries.amenities;
  
  appendJsonFormField(formData, "amenities", amenitiesList);

  const faqsList = propertyFaqsForPayload(entries.faqs);
  delete entries.faqs;
  appendJsonFormField(formData, "faqs", faqsList);

  const configurationsList = propertyConfigurationsForPayload(entries.configurations);
  appendConfigurationImages(formData, entries.configurations);
  delete entries.configurations;
  appendJsonFormField(formData, "configurations", configurationsList);

  const tagsList = propertyTagsForPayload(entries.tags);
  delete entries.tags;
  appendJsonFormField(formData, "tags", tagsList);

  const updatesList = Array.isArray(entries.recent_updates) ? entries.recent_updates : [];
  delete entries.recent_updates;
  appendJsonFormField(formData, "recent_updates", updatesList);

  const fileUploadKeys = new Set([
    "main_image",
    "brochure",
    "floor_plan_images",
    "master_plan_images",
    "property_images",
  ]);

  Object.entries(entries).forEach(([key, value]) => {
    if (FORM_DATA_JSON_KEYS.has(key)) {
      return;
    }

    if (value === undefined || value === null) {
      return;
    }
    
    if (value === "" && key !== "developer") {
      return;
    }

    
    
    if (fileUploadKeys.has(key)) {
      if (value instanceof File || value instanceof Blob) {
        formData.append(key, value);
        return;
      }

      if (Array.isArray(value)) {
        const files = value.filter((v) => v instanceof File || v instanceof Blob);
        files.forEach((f) => formData.append(key, f as any));
        return;
      }

      return;
    }

    
    
    if (key === "property_images_data") {
      if (Array.isArray(value)) {
        if (value.length) appendJsonFormField(formData, key, value);
        return;
      }
      
      if (typeof value === "string" && value.trim()) {
        try {
          appendJsonFormField(formData, key, JSON.parse(value));
        } catch {
          appendJsonFormField(formData, key, []);
        }
      }
      return;
    }

    if (value instanceof File || value instanceof Blob) {
      formData.append(key, value);
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v !== undefined && v !== null && v !== "") {
          if (v instanceof File || v instanceof Blob) {
            formData.append(key, v);
            return;
          }
          formData.append(key, String(v));
        }
      });
      return;
    }

    formData.append(key, String(value));
  });

  if (metaTitleRaw !== undefined) {
    const s =
      metaTitleRaw == null ? "" : String(metaTitleRaw).trim();
    formData.append("meta_title", s);
  }
  if (metaDescRaw !== undefined) {
    formData.append(
      "meta_description",
      metaDescRaw == null ? "" : String(metaDescRaw),
    );
  }

  return formData;
};


export function coercePropertyFlag(value: unknown): boolean {
  return (
    value === true ||
    value === 1 ||
    value === "1" ||
    String(value).toLowerCase() === "true"
  );
}

export function getListingFeaturedOn(listing: Record<string, unknown>): boolean {
  const raw = listing.is_featured ?? listing.featured_property;
  return coercePropertyFlag(raw);
}

export function getListingExclusiveOn(listing: Record<string, unknown>): boolean {
  const raw =
    listing.exclusive_property !== undefined && listing.exclusive_property !== null
      ? listing.exclusive_property
      : listing.is_exclusive;
  return coercePropertyFlag(raw);
}

export function getListingApprovedOn(listing: Record<string, unknown>): boolean {
  return coercePropertyFlag(listing.is_approved);
}

export function getListingLandingPageOn(listing: Record<string, unknown>): boolean {
  return coercePropertyFlag(listing.is_landing_page);
}

export function getListingSoldOn(listing: Record<string, unknown>): boolean {
  const raw =
    listing.sold_property ??
    listing.is_sold ??
    listing.sold;
  return coercePropertyFlag(raw);
}

export type PropertyFlagsPayload = {
  is_landing_page?: boolean;
  is_featured?: boolean;
  sold_property?: boolean;
};

export async function setFeaturedPropertyListing(
  propertyId: string,
  enabled: boolean,
) {
  const idx = findPropertyIndex(propertyId);
  if (idx >= 0) {
    dummyProperties[idx] = {
      ...dummyProperties[idx],
      featured_property: enabled,
    };
  }
  return dummyOk(dummyProperties[idx] ?? null);
}

export async function setExclusivePropertyListing(
  propertyId: string,
  enabled: boolean,
) {
  const idx = findPropertyIndex(propertyId);
  if (idx >= 0) {
    dummyProperties[idx] = {
      ...dummyProperties[idx],
      exclusive_property: enabled,
    };
  }
  return dummyOk(dummyProperties[idx] ?? null);
}

export async function setApprovedPropertyListing(
  propertyId: string,
  enabled: boolean,
) {
  const idx = findPropertyIndex(propertyId);
  if (idx >= 0) {
    dummyProperties[idx] = {
      ...dummyProperties[idx],
      is_approved: enabled,
    };
  }
  return dummyOk(dummyProperties[idx] ?? null);
}

export const propertyService = {
  getProperties: async (params?: {
    search?: string;
    page?: number;
    per_page?: number;
    sold_property?: boolean;
    ordering?: string;
  }) => {
    return getPropertiesPage({
      search: params?.search,
      page: params?.page ?? 1,
      per_page: params?.per_page ?? ADMIN_LIST_MAX_PER_PAGE,
      sold_property: params?.sold_property,
      ordering: params?.ordering,
    });
  },
  getPublicProperties: async () => dummyOk(dummyProperties),
  getProperty: async (id: string | number) => {
    const property = dummyProperties.find((p) => String(p.id) === String(id));
    if (!property) {
      return dummyOk(null);
    }
    return dummyOk(property);
  },
  getPropertyDetailPage: async (id: string | number) => {
    return api(API_ENDPOINT.PROPERTY.detailPageById(String(id)));
  },
  getSimilarProjects: async (id: string | number) => {
    try {
      const res = await api(API_ENDPOINT.PROPERTY.similarProjects(String(id)));
      return normalizeSimilarProjects(res);
    } catch (error) {
      if (error instanceof AppError && error.statusCode === 404) return [];
      throw error;
    }
  },
  setSimilarProjects: async (
    propertyId: string,
    similarProjects: SimilarProjectLink[],
  ) => {
    return api(API_ENDPOINT.PROPERTY.similarProjects(propertyId), {
      method: "POST",
      body: { similar_projects: similarProjects },
    });
  },
  getPropertiesForPicker: async (params?: {
    search?: string;
    page?: number;
    per_page?: number;
  }) => {
    const page = normalizeAdminListPage(params?.page);
    const requested = Number(params?.per_page);
    const per_page = Number.isFinite(requested)
      ? Math.min(Math.max(Math.floor(requested), 1), 100)
      : 50;
    const query: Record<string, string | number> = { page, per_page };
    const search = params?.search?.trim();
    if (search) query.search = search;
    const res = await api<IPropertyFullInfo[]>(API_ENDPOINT.PROPERTY.LIST, {
      query,
    });
    return normalizePropertiesListResponse(res as RawPropertyListResponse);
  },
  createProperty: async (property: DetailPageCreateForm) => {
    return api(API_ENDPOINT.PROPERTY.DETAIL_PAGE, {
      method: "POST",
      body: toDetailPageCreateFormData(property),
    });
  },
  updatePropertyDetailPage: async (
    id: string | number,
    property: DetailPageCreateForm,
  ) => {
    return api(API_ENDPOINT.PROPERTY.detailPageById(String(id)), {
      method: "PATCH",
      body: toDetailPageUpdateFormData(property),
    });
  },
  updateProperty: async (id: string | number, property: IPropertyFullInfo) => {
    const idx = findPropertyIndex(id);
    if (idx >= 0) {
      dummyProperties[idx] = { ...dummyProperties[idx], ...property, id };
    }
    return dummyOk(dummyProperties[idx] ?? property);
  },
  patchProperty: async (
    id: string | number,
    fields: Record<string, boolean | string | number>,
  ) => {
    const idx = findPropertyIndex(id);
    if (idx >= 0) {
      dummyProperties[idx] = { ...dummyProperties[idx], ...fields };
    }
    return dummyOk(dummyProperties[idx] ?? null);
  },
  setFeaturedProperty: setFeaturedPropertyListing,
  setExclusiveProperty: setExclusivePropertyListing,
  setApprovedProperty: setApprovedPropertyListing,
  setPropertyFlags: async (propertyId: string, flags: PropertyFlagsPayload) => {
    return api(API_ENDPOINT.PROPERTY.flags(propertyId), {
      method: "PATCH",
      body: flags,
    });
  },
  deleteProperty: async (id: string | number) => {
    return api(API_ENDPOINT.PROPERTY.detailPageById(String(id)), {
      method: "DELETE",
    });
  },
};