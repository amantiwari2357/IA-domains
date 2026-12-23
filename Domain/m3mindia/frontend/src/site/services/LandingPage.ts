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

function resolveMediaUrl(src: string) {
  if (!src) return "";
  let clean = src.trim();
  if (clean.includes("investorsavenue-assets-prod.s3") || clean.includes("s3.amazonaws.com")) {
    try {
      const u = new URL(clean);
      return `https://cdn.investorsavenue.co.in${u.pathname}`;
    } catch {
      return clean.replace(/https?:\/\/[^\/]+/, "https://cdn.investorsavenue.co.in");
    }
  }
  if (/^https?:\/\//i.test(clean)) return clean;
  if (clean.startsWith("//")) return `http:${clean}`;
  if (clean.startsWith("/images/")) return clean;
  const base = API_BASE_URL.replace(/\/+$/, "");
  return clean.startsWith("/") ? `${base}${clean}` : `${base}/${clean}`;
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

  const slug = asString(row.slug);

  return {
    id: id || `landing-${index}`,
    slug: slug || undefined,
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

function isM3MLandingItem(item: LandingPageItem): boolean {
  const t = (item.title || "").toLowerCase();
  const slug = (item.slug || "").toLowerCase();
  return (
    t.includes("m3m") ||
    slug.includes("m3m") ||
    t === "nagpur marina" ||
    t === "premium varanasi"
  );
}

export async function fetchLandingPage(): Promise<LandingPageItem[]> {
  const payload = await apiClient.get<LandingPageApiResponse>(
    API_ENDPOINTS.propertyLists,
    { unwrap: false, params: { per_page: 100, domain: "m3mindia" } },
  );
  return extractLandingRows(payload)
    .map(normalizeLandingItem)
    .filter((item): item is LandingPageItem => item != null && isM3MLandingItem(item));
}

export function useLandingPage() {
  return useQuery({
    queryKey: queryKeys.landingPage.all,
    queryFn: fetchLandingPage,
  });
}

export function useFeaturedLandingProperties() {
  return useQuery({
    queryKey: [...queryKeys.landingPage.all, "featured"],
    queryFn: fetchLandingPage,
    select: (rows) => rows.filter((item) => Boolean(item.is_featured)),
  });
}

export function useFlagshipLandingProperties() {
  return useQuery({
    queryKey: [...queryKeys.landingPage.all, "flagship"],
    queryFn: fetchLandingPage,
    select: (rows) => rows.filter((item) => Boolean(item.flagship)),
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
