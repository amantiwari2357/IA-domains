import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import ProjectDetailClient from "@/site/components/project/ProjectDetailClient";
import { API_BASE_URL, API_VERSION, DOMAIN_SLUG } from "@/site/api/env";
import { fetchPublishedTheme, fetchDomainProjects } from "@/site/lib/domain-theme";
import {
  DomainRuntimeProvider,
  PageRenderer,
  getCatalogThemeById,
} from "@investoravenue/frontend-runtime";

export const dynamic = "force-dynamic";

// Reserved routes that should not be treated as project slugs if hit directly
const RESERVED_ROUTES = new Set([
  "about",
  "contact",
  "projects",
  "blog",
  "privacy-policy",
  "disclaimer",
  "terms-and-conditions",
  "nri-desk",
  "decoding-land",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
  "manifest.webmanifest",
]);

function humanizeSlug(slug: string): string {
  return slug
    .split("-")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function plainText(value: unknown): string {
  if (typeof value !== "string") return "";
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

async function fetchProjectSummary(slug: string) {
  const base = API_BASE_URL.replace(/\/+$/, "").replace(/\/api$/i, "");
  try {
    const res = await fetch(
      `${base}/api/${API_VERSION}/public/domains/${DOMAIN_SLUG}/projects/`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    const payload = await res.json();
    const rows = Array.isArray(payload?.results) ? payload.results : [];
    const match = rows.find(
      (row: Record<string, unknown>) =>
        String(row.slug || "") === slug || String(row.id || "") === slug,
    );
    return match && typeof match === "object" ? (match as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

async function fetchProjectDetail(slug: string) {
  const base = API_BASE_URL.replace(/\/+$/, "").replace(/\/api$/i, "");
  try {
    const res = await fetch(
      `${base}/api/${API_VERSION}/properties/public/property/${slug}/detail-page/`,
      { cache: "no-store" },
    );
    if (res.ok) {
      const payload = await res.json();
      if (payload?.data) return payload.data;
    }
  } catch {}
  try {
    const res2 = await fetch(
      `${base}/api/${API_VERSION}/properties/agent/property/${slug}/detail-page/`,
      { cache: "no-store" },
    );
    if (res2.ok) {
      const payload2 = await res2.json();
      if (payload2?.data) return payload2.data;
    }
  } catch {}
  return null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (RESERVED_ROUTES.has(slug)) return {};

  const detail = await fetchProjectDetail(slug);
  const data = detail || (await fetchProjectSummary(slug));

  const apiTitle = plainText(data?.name || data?.title);
  const name = apiTitle || humanizeSlug(slug);
  const apiDescription = plainText(data?.about_project || data?.description);
  const description = apiDescription
    ? apiDescription.slice(0, 300)
    : `Explore ${name || "this project"}.`;

  return {
    title: { absolute: `${name || "Project"}` },
    alternates: { canonical: `/${slug}` },
    description,
  };
}

export default async function DirectProjectDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ theme?: string }>;
}) {
  const { slug } = await params;

  if (RESERVED_ROUTES.has(slug)) {
    notFound();
  }

  // If a UUID was requested instead of a slug, redirect to canonical slug
  const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);
  if (isUuid) {
    const summary = await fetchProjectSummary(slug);
    const detail = !summary ? await fetchProjectDetail(slug) : null;
    const realSlug = summary?.slug || (detail as any)?.slug || (detail as any)?.property?.slug;
    if (realSlug && typeof realSlug === "string" && realSlug !== slug) {
      permanentRedirect(`/${realSlug}`);
    }
  }

  const sParams = searchParams ? await searchParams : {};
  const theme = await fetchPublishedTheme();

  const previewArchitecture = sParams?.theme ? getCatalogThemeById(sParams.theme) : null;
  const activeArchitecture = previewArchitecture || theme.architecture;

  if (activeArchitecture) {
    const project = await fetchProjectSummary(slug);
    const projectsData = await fetchDomainProjects();
    const allProjects = Array.isArray(projectsData?.results) ? projectsData.results : [];
    const boundProjects = project ? [project, ...allProjects.filter((p: any) => p.id !== project.id)] : allProjects;

    return (
      <DomainRuntimeProvider
        domain={theme as any}
        projects={boundProjects}
        activeTheme={activeArchitecture}
      >
        <PageRenderer theme={activeArchitecture} templateName="project-detail" />
      </DomainRuntimeProvider>
    );
  }

  const projectDetail = await fetchProjectDetail(slug);

  return (
    <div>
      <ProjectDetailClient slug={slug} initialData={projectDetail} />
    </div>
  );
}
