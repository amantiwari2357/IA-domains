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

async function fetchProjectSummary(slug: string) {
  const base = API_BASE_URL.replace(/\/+$/, "");
  try {
    const res = await fetch(`${base}${API_ENDPOINTS.propertyDetailPage(slug)}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const payload = await res.json();
    const data = payload?.data;
    if (!data || typeof data !== "object") return null;
    return data as Record<string, unknown>;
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

  return (
    <main className="pt-16 lg:pt-[72px]">
      <ProjectDetailClient slug={slug} />
    </main>
  );
}
