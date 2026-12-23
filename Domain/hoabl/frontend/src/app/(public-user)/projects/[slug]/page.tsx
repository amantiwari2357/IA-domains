import ProjectDetailClient from "@/site/components/project/ProjectDetailClient";
import { API_BASE_URL, API_VERSION, DOMAIN_SLUG } from "@/site/api/env";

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

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchProjectSummary(slug);

  const apiTitle = plainText(data?.name || data?.title);
  const name = apiTitle || humanizeSlug(slug);
  const apiDescription = plainText(data?.about_project || data?.description);
  const description = apiDescription
    ? apiDescription.slice(0, 300)
    : `Explore ${name || "this project"}.`;

  return {
    title: { absolute: `${name || "Project"}` },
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
