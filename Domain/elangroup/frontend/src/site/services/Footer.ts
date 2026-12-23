"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient, queryKeys } from "@/site/api";
import { API_ENDPOINTS } from "@/site/conatant";
import type {
  ExploreByLocationResponse,
  FooterApiResponse,
  FooterData,
  FooterLocationLink,
  InvestWithUsItem,
  InvestWithUsResponse,
  ReachUsItem,
  ReachUsResponse,
} from "@/site/types/type";

export type MappedFooter = FooterData & {
  investLinks: FooterLocationLink[];
  reachUsItems: ReachUsItem[];
};

function asString(value: unknown) {
  if (value == null) return "";
  return String(value).trim();
}

function mapExploreByLocationItem(
  row: Record<string, unknown>,
  index: number
): FooterLocationLink | null {
  const city = asString(row.city || row.locality);
  const title = asString(row.title || row.name || row.label || city);
  if (!title && !city) return null;

  const slug = asString(row.slug);
  const propertyId = asString(row.property_id);
  const label = title || city;
  const href = slug
    ? `/projects/${slug}`
    : propertyId
      ? `/projects/${propertyId}`
      : city
        ? `/projects?search=${encodeURIComponent(city)}`
        : "/projects";

  return {
    id: asString(row.id) || slug || propertyId || `${label}-${index}`,
    label,
    href,
  };
}

function mapInvestWithUsItem(
  row: InvestWithUsItem | Record<string, unknown>,
  index: number
): FooterLocationLink | null {
  const record = row as Record<string, unknown>;
  const label = asString(
    record.title || record.name || record.project_name || record.label
  );
  if (!label) return null;

  const slug = asString(record.slug);
  const propertyId = asString(record.property_id);
  const customUrl = asString(record.link_url || record.url || record.href);
  const isFrontendUrl =
    customUrl.startsWith("/") ||
    (customUrl.startsWith("http") && !customUrl.includes("/public/"));

  const href = slug
    ? `/projects/${slug}`
    : propertyId
      ? `/projects/${propertyId}`
      : isFrontendUrl
        ? customUrl
        : "/projects";

  return {
    id: asString(record.id) || `${label}-${index}`,
    label,
    href,
  };
}

function sortInvestWithUs(rows: InvestWithUsItem[]) {
  return rows.slice().sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function sortReachUs(rows: ReachUsItem[]) {
  return rows
    .filter((item) => item.is_active !== false)
    .slice()
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function fetchFooter(): Promise<MappedFooter> {
  try {
    const payload = await apiClient.get<FooterApiResponse>(API_ENDPOINTS.footer, {
      unwrap: false,
    });

    const data = payload?.data;
    const investRows = Array.isArray(data?.invest_with_us)
      ? data.invest_with_us
      : [];
    const reachRows = Array.isArray(data?.reach_us) ? data.reach_us : [];

    return {
      ...data,
      investLinks: sortInvestWithUs(investRows)
        .map((row, index) => mapInvestWithUsItem(row, index))
        .filter((item): item is FooterLocationLink => Boolean(item)),
      reachUsItems: sortReachUs(reachRows),
    };
  } catch { return null as any; }
}

export async function fetchExploreByLocation(): Promise<FooterLocationLink[]> {
  try {
    const payload = await apiClient.get<ExploreByLocationResponse>(
      API_ENDPOINTS.footerExploreByLocation,
      { unwrap: false }
    );

    const rows = Array.isArray(payload.data) ? payload.data : [];

    return rows
      .map((row, index) =>
        mapExploreByLocationItem(row as unknown as Record<string, unknown>, index)
      )
      .filter((item): item is FooterLocationLink => Boolean(item));
  } catch {
    return [];
  }
}

export async function fetchInvestWithUs(): Promise<FooterLocationLink[]> {
  try {
    const payload = await apiClient.get<InvestWithUsResponse>(
      API_ENDPOINTS.footerInvestWithUs,
      { unwrap: false }
    );

    const rows = Array.isArray(payload.data) ? payload.data : [];

    return sortInvestWithUs(rows)
      .map((row, index) => mapInvestWithUsItem(row, index))
      .filter((item): item is FooterLocationLink => Boolean(item));
  } catch {
    return [];
  }
}

export async function fetchReachUs(): Promise<ReachUsItem[]> {
  try {
    const payload = await apiClient.get<ReachUsResponse>(
      API_ENDPOINTS.footerReachUs,
      { unwrap: false }
    );

    const rows = Array.isArray(payload?.data) ? payload.data : [];
    return sortReachUs(rows);
  } catch {
    return [];
  }
}

export function useFooter() {
  return useQuery({
    queryKey: queryKeys.footer.all,
    queryFn: fetchFooter,
  });
}

export function useExploreByLocation() {
  return useQuery({
    queryKey: queryKeys.footer.exploreByLocation,
    queryFn: fetchExploreByLocation,
    retry: false,
  });
}

export function useInvestWithUs() {
  return useQuery({
    queryKey: queryKeys.footer.investWithUs,
    queryFn: fetchInvestWithUs,
    retry: false,
  });
}

export function useReachUs() {
  return useQuery({
    queryKey: queryKeys.footer.reachUs,
    queryFn: fetchReachUs,
  });
}
