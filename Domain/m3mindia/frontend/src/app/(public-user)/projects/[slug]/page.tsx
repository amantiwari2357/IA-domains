import { notFound } from "next/navigation";
import ProjectDetailClient from "@/site/components/project/ProjectDetailClient";
import { API_BASE_URL } from "@/site/api/env";
import { API_ENDPOINTS } from "@/site/conatant";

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

function isM3MProject(data: Record<string, unknown> | null | undefined): boolean {
  if (!data) return false;
  const t = String(data.title || data.name || "").toLowerCase();
  const slug = String(data.slug || "").toLowerCase();
  const dev =
    typeof data.developer === "object" && data.developer !== null
      ? String((data.developer as Record<string, unknown>).brand_name || "").toLowerCase()
      : String(data.developer || data.developer_name || "").toLowerCase();

  return (
    t.includes("m3m") ||
    slug.includes("m3m") ||
    dev.includes("m3m") ||
    t === "nagpur marina" ||
    t === "premium varanasi"
  );
}

async function fetchProjectSummary(slug: string) {
  const base = API_BASE_URL.replace(/\/+$/, "");
  const headers = {
    "Accept": "application/json",
    "X-Domain": "m3mindia",
  };
  try {
    let res = await fetch(`${base}${API_ENDPOINTS.propertyDetailPage(slug)}`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      res = await fetch(`${base}${API_ENDPOINTS.propertyById(slug)}`, {
        headers,
        next: { revalidate: 3600 },
      });
    }
    if (!res.ok) return null;
    const payload = await res.json();
    const data = payload?.data;
    if (!data || typeof data !== "object") return null;
    const record = data as Record<string, unknown>;
    if (!isM3MProject(record)) return null;
    return record;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchProjectSummary(slug);
  if (!data) {
    return {
      title: { absolute: `Project Not Found | M3M India` },
      robots: { index: false, follow: false },
    };
  }

  const apiTitle = plainText(data?.title);
  const name = apiTitle || humanizeSlug(slug);
  const apiDescription = plainText(data?.description);
  const description = apiDescription
    ? apiDescription.slice(0, 300)
    : `Explore ${name || "this project"} from M3M India.`;

  return {
    title: { absolute: `${name || "Project"} | M3M India` },
    alternates: { canonical: `/projects/${slug}` },
    description,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchProjectSummary(slug);

  if (!data) {
    notFound();
  }

  return (
    <main className="pt-16 lg:pt-[72px]">
      <ProjectDetailClient slug={slug} />
    </main>
  );
}
