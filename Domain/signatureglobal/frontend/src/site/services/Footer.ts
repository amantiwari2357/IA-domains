"use client";

import { useQuery } from "@tanstack/react-query";
import { apiClient, queryKeys } from "@/site/api";
import { API_ENDPOINTS } from "@/site/conatant";
import { siteData } from "@/site/lib/site-data";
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

  const propertyId = asString(row.property_id);
  const slug = asString(row.slug || (row.property as Record<string, unknown>)?.slug);
  const label = title || city;
  const href = slug
    ? `/${slug}`
    : city
      ? `/projects?search=${encodeURIComponent(city)}`
      : propertyId
        ? `/${propertyId}`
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

  const propertyId = asString(record.property_id);
  const slug = asString(record.slug || (record.property as Record<string, unknown>)?.slug);
  const customUrl = asString(record.link_url || record.url || record.href);
  const isFrontendUrl =
    customUrl.startsWith("/") ||
    (customUrl.startsWith("http") && !customUrl.includes("/public/"));

  const href = isFrontendUrl
    ? customUrl
    : slug
      ? `/${slug}`
      : propertyId
        ? `/${propertyId}`
        : "/projects";

  return {
    id: asString(record.id) || slug || `${label}-${index}`,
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

    const data = payload.data;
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

    const mapped = rows
      .map((row, index) =>
        mapExploreByLocationItem(row as unknown as Record<string, unknown>, index)
      )
      .filter((item): item is FooterLocationLink => Boolean(item));

    if (mapped.length > 0) return mapped;
  } catch {}

  return (siteData.footerLocations || []).map((loc, index) => ({
    id: `loc-${index}`,
    label: loc,
    href: "/projects",
  }));
}

export async function fetchInvestWithUs(): Promise<FooterLocationLink[]> {
  try {
    const payload = await apiClient.get<InvestWithUsResponse>(
      API_ENDPOINTS.footerInvestWithUs,
      { unwrap: false }
    );

    const rows = Array.isArray(payload.data) ? payload.data : [];

    const mapped = sortInvestWithUs(rows)
      .map((row, index) => mapInvestWithUsItem(row, index))
      .filter((item): item is FooterLocationLink => Boolean(item));

    if (mapped.length > 0) return mapped;
  } catch {}

  return (siteData.footerProjects || []).map((name, index) => ({
    id: `project-${index}`,
    label: name,
    href: "/projects",
  }));
}

export async function fetchReachUs(): Promise<ReachUsItem[]> {
  try {
    const payload = await apiClient.get<ReachUsResponse>(
      API_ENDPOINTS.footerReachUs,
      { unwrap: false }
    );

    const rows = Array.isArray(payload.data) ? payload.data : [];
    const sorted = sortReachUs(rows);
    if (sorted.length > 0) return sorted;
  } catch {}

  return (siteData.offices || []).map((office, idx) => ({
    id: `office-${idx}`,
    title: office.title,
    address: office.address,
    order: idx,
    is_active: true,
    created_at: "",
    updated_at: "",
  }));
}

export function useFooter() {
  return useQuery({
    queryKey: queryKeys.footer.all,
    queryFn: fetchFooter,
    retry: false,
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
