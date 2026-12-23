"use client";

import { useQuery } from "@tanstack/react-query";
import { API_BASE_URL, apiClient, queryKeys } from "@/site/api";
import { API_ENDPOINTS } from "@/site/conatant";
import type { LandingPageApiResponse, LandingPageItem } from "@/site/types/type";

function asString(value: unknown) {
  if (value == null) return "";
  return String(value).trim();
}

function asBool(value: unknown) {
  if (value === true || value === 1) return true;
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    return normalized === "true" || normalized === "1" || normalized === "yes";
  }
  return false;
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

function resolveMediaUrl(src: string) {
  if (!src) return "";
  const base = getPublicApiBase();
  src = src.trim().replace(/^https?:\/\/localhost:\d+/i, base);
  if (/^https?:\/\//i.test(src)) return src;
  if (src.startsWith("//")) return `https:${src}`;
  return src.startsWith("/") ? `${base}${src}` : `${base}/${src}`;
}

function extractLandingRows(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== "object") return [];
  const row = payload as Record<string, unknown>;
  if (Array.isArray(row.data)) return row.data;
  if (Array.isArray(row.results)) return row.results;
  return [];
}

function normalizeLandingItem(raw: unknown, index: number): LandingPageItem | null {
  if (!raw || typeof raw !== "object") return null;
  const row = raw as Record<string, unknown>;
  const id = asString(row.id || row.property_id || row.slug);
  const title = asString(row.title || row.name);
  if (!id && !title) return null;

  return {
    id: id || `landing-${index}`,
    main_image: resolveMediaUrl(
      asString(row.main_image || row.image || row.cover_image),
    ),
    title: title || "Untitled project",
    description: asString(row.description || row.tagline),
    locality: asString(row.locality),
    address: asString(row.address || row.city),
    price_per_sqft: asString(row.price_per_sqft || row.price) || "on_request",
    flagship: row.flagship == null ? null : asBool(row.flagship),
    is_landing_page: asBool(row.is_landing_page),
    is_featured: asBool(row.is_featured || row.featured_property),
    sold_property: asBool(row.sold_property),
  };
}

export async function fetchLandingPage(): Promise<LandingPageItem[]> {
  const payload = await apiClient.get<LandingPageApiResponse>(
    API_ENDPOINTS.landingPage,
    { unwrap: false },
  );
  return extractLandingRows(payload)
    .map(normalizeLandingItem)
    .filter((item): item is LandingPageItem => item != null);
}

export function useLandingPage() {
  return useQuery({
    queryKey: queryKeys.landingPage.all,
    queryFn: fetchLandingPage,
  });
}

export function useFeaturedLandingProperties() {
  return useLandingPage();
}

export function useFlagshipLandingProperties() {
  return useQuery({
    queryKey: queryKeys.landingPage.all,
    queryFn: fetchLandingPage,
    select: (rows) => {
      const flagship = rows.filter(
        (item) => item.flagship === true || !item.is_featured,
      );
      return flagship.length > 0 ? flagship : rows;
    },
  });
}

export function landingPrice(price: string | null | undefined) {
  const value = (price ?? "").trim().toLowerCase();
  if (!value || value === "on_request" || value === "on request") {
    return "On Request";
  }
  return price!.trim();
}

export function landingLocation(item: LandingPageItem) {
  const parts = [item.locality, item.address]
    .map((part) => part?.trim())
    .filter(Boolean);
  return [...new Set(parts)].join(", ");
}
