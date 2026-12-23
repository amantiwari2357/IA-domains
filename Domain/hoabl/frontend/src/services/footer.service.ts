import { api, AppError, type ApiResponse } from "@/lib/api";
import { API_ENDPOINT } from "@/lib/constants/URL";
import type {
  CreateExploreByLocationPayload,
  CreateInvestWithUsPayload,
  CreateReachUsPayload,
  ExploreByLocationItem,
  FooterListApiResponse,
  InvestWithUsItem,
  ReachUsItem,
} from "@/types/footer.type";

function asRecord(value: unknown): Record<string, unknown> | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  return value as Record<string, unknown>;
}

function unwrapRows<T>(
  raw: unknown,
  normalize: (value: unknown) => T | null,
): T[] {
  if (Array.isArray(raw)) {
    return raw.map(normalize).filter((item): item is T => item !== null);
  }
  const row = asRecord(raw);
  if (!row) return [];
  const nested = row.data ?? row.results ?? row.items;
  if (Array.isArray(nested)) {
    return nested.map(normalize).filter((item): item is T => item !== null);
  }
  return [];
}

function parseOrder(value: unknown): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function normalizeExploreItem(value: unknown): ExploreByLocationItem | null {
  const row = asRecord(value);
  if (!row) return null;
  const id = String(row.id ?? "").trim();
  if (!id) return null;
  return {
    id,
    title: String(row.title ?? "").trim(),
    city: String(row.city ?? "").trim(),
    property_type: String(row.property_type ?? "").trim(),
    link_url: String(row.link_url ?? "").trim(),
    order: parseOrder(row.order),
    is_active: row.is_active !== false,
    created_at:
      typeof row.created_at === "string" ? row.created_at : undefined,
    updated_at:
      typeof row.updated_at === "string" ? row.updated_at : undefined,
  };
}

function normalizeInvestItem(value: unknown): InvestWithUsItem | null {
  const row = asRecord(value);
  if (!row) return null;
  const id = String(row.id ?? "").trim();
  if (!id) return null;
  const property = asRecord(row.property);
  const propertyId = String(
    row.property_id ?? property?.id ?? "",
  ).trim();
  const propertyTitle = String(
    row.property_title ?? property?.title ?? "",
  ).trim();
  return {
    id,
    title: String(row.title ?? "").trim(),
    slug: String(row.slug ?? "").trim(),
    link_url: String(row.link_url ?? "").trim(),
    property_id: propertyId,
    property_title: propertyTitle,
    order: parseOrder(row.order),
    created_at:
      typeof row.created_at === "string" ? row.created_at : undefined,
    updated_at:
      typeof row.updated_at === "string" ? row.updated_at : undefined,
  };
}

function normalizeReachItem(value: unknown): ReachUsItem | null {
  const row = asRecord(value);
  if (!row) return null;
  const id = String(row.id ?? "").trim();
  if (!id) return null;
  return {
    id,
    title: String(row.title ?? "").trim(),
    address: String(row.address ?? "").trim(),
    order: parseOrder(row.order),
    is_active: row.is_active !== false,
    created_at:
      typeof row.created_at === "string" ? row.created_at : undefined,
    updated_at:
      typeof row.updated_at === "string" ? row.updated_at : undefined,
  };
}

async function getFooterList<T>(
  path: string,
  normalize: (value: unknown) => T | null,
): Promise<FooterListApiResponse<T>> {
  try {
    const res = await api<T[]>(path);
    const data = unwrapRows(res.data ?? res, normalize);
    const body = asRecord(res);
    const countRaw = Number(body?.count);
    return {
      statusCode: res.statusCode ?? 200,
      message: res.message ?? null,
      data,
      count: Number.isFinite(countRaw) ? countRaw : data.length,
    };
  } catch (err) {
    if (
      err instanceof AppError &&
      (err.statusCode === 404 || err.statusCode === 405)
    ) {
      return { statusCode: 200, message: null, data: [], count: 0 };
    }
    throw err;
  }
}

export const footerService = {
  getExploreByLocation: () =>
    getFooterList(API_ENDPOINT.FOOTER.EXPLORE_BY_LOCATION, normalizeExploreItem),

  createExploreByLocation: async (
    payload: CreateExploreByLocationPayload,
  ): Promise<ApiResponse<ExploreByLocationItem>> => {
    return api<ExploreByLocationItem>(API_ENDPOINT.FOOTER.EXPLORE_BY_LOCATION, {
      method: "POST",
      body: payload,
    });
  },

  deleteExploreByLocation: async (itemId: string) => {
    return api(API_ENDPOINT.FOOTER.exploreByLocationById(itemId), {
      method: "DELETE",
    });
  },

  updateExploreByLocation: async (
    itemId: string,
    payload: CreateExploreByLocationPayload,
  ): Promise<ApiResponse<ExploreByLocationItem>> => {
    return api<ExploreByLocationItem>(
      API_ENDPOINT.FOOTER.exploreByLocationById(itemId),
      { method: "PATCH", body: payload },
    );
  },

  getInvestWithUs: () =>
    getFooterList(API_ENDPOINT.FOOTER.INVEST_WITH_US, normalizeInvestItem),

  createInvestWithUs: async (
    payload: CreateInvestWithUsPayload,
  ): Promise<ApiResponse<InvestWithUsItem>> => {
    return api<InvestWithUsItem>(API_ENDPOINT.FOOTER.INVEST_WITH_US, {
      method: "POST",
      body: payload,
    });
  },

  updateInvestWithUs: async (
    itemId: string,
    payload: CreateInvestWithUsPayload,
  ): Promise<ApiResponse<InvestWithUsItem>> => {
    return api<InvestWithUsItem>(API_ENDPOINT.FOOTER.investWithUsById(itemId), {
      method: "PATCH",
      body: payload,
    });
  },

  deleteInvestWithUs: async (itemId: string) => {
    return api(API_ENDPOINT.FOOTER.investWithUsById(itemId), {
      method: "DELETE",
    });
  },

  getReachUs: () =>
    getFooterList(API_ENDPOINT.FOOTER.REACH_US, normalizeReachItem),

  createReachUs: async (
    payload: CreateReachUsPayload,
  ): Promise<ApiResponse<ReachUsItem>> => {
    return api<ReachUsItem>(API_ENDPOINT.FOOTER.REACH_US, {
      method: "POST",
      body: payload,
    });
  },

  updateReachUs: async (
    itemId: string,
    payload: CreateReachUsPayload,
  ): Promise<ApiResponse<ReachUsItem>> => {
    return api<ReachUsItem>(API_ENDPOINT.FOOTER.reachUsById(itemId), {
      method: "PATCH",
      body: payload,
    });
  },

  deleteReachUs: async (itemId: string) => {
    return api(API_ENDPOINT.FOOTER.reachUsById(itemId), {
      method: "DELETE",
    });
  },
};
