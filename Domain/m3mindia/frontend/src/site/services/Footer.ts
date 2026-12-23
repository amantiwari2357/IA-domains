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
  const investRows: InvestWithUsItem[] = (siteData.footerProjects || []).map((name) => ({
    id: name,
    title: name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  }));
  const reachRows: ReachUsItem[] = (siteData.offices || []).map((office, idx) => ({
    id: `office-${idx}`,
    title: office.title,
    address: office.address,
    order: idx,
    is_active: true,
    created_at: "",
    updated_at: "",
  }));

  return {
    id: "m3m-site-footer",
    brand_description:
      "One of the fastest growing real estate conglomerates, M3M has customer delight at the very core of its vision.",
    media_email: "media@m3mindia.com",
    copyright_text: `© ${new Date().getFullYear()} M3M India Pvt. Ltd. All Rights Reserved.`,
    logo: "",
    is_active: true,
    updated_at: new Date().toISOString(),
    investLinks: investRows
      .map((row, index) => mapInvestWithUsItem(row, index))
      .filter((item): item is FooterLocationLink => Boolean(item)),
    reachUsItems: reachRows,
  };
}

export async function fetchExploreByLocation(): Promise<FooterLocationLink[]> {
  return (siteData.footerLocations || []).map((loc, index) => ({
    id: `loc-${index}`,
    label: loc,
    href: "/projects",
  }));
}

export async function fetchInvestWithUs(): Promise<FooterLocationLink[]> {
  return (siteData.footerProjects || []).map((name, index) => ({
    id: `project-${index}`,
    label: name,
    href: "/projects",
  }));
}

export async function fetchReachUs(): Promise<ReachUsItem[]> {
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
