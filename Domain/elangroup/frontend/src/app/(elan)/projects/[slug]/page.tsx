import { notFound } from "next/navigation";
import Header from "@/site/components/Header";
import Footer from "@/site/components/Footer";
import ProjectDetailClient from "@/site/components/project/ProjectDetailClient";
import { API_BASE_URL } from "@/site/api/env";
import { API_ENDPOINTS } from "@/site/conatant";
import { getProjectBySlug } from "@/site/lib/projects";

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

function isElanProject(data: Record<string, unknown> | null | undefined): boolean {
  if (!data) return false;
  return true;
}

async function fetchProjectSummary(slug: string) {
  const base = API_BASE_URL.replace(/\/+$/, "");
  const headers = {
    "Accept": "application/json",
    "X-Domain": "elangroup",
  };
  try {
    const detailUrl = `${base}${API_ENDPOINTS.propertyDetailPage(slug)}`.replace(/([^:]\/)\/+/g, "$1");
    let res = await fetch(detailUrl, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) {
      const byIdUrl = `${base}${API_ENDPOINTS.propertyById(slug)}`.replace(/([^:]\/)\/+/g, "$1");
      res = await fetch(byIdUrl, {
        headers,
        next: { revalidate: 3600 },
      });
    }
    if (res.ok) {
      const payload = await res.json();
      const data = payload?.data || payload;
      if (data && typeof data === "object") {
        return data as Record<string, unknown>;
      }
    }
  } catch {
    // API network or parse error, proceed to static fallback
  }

  // Fallback to static project catalog
  const staticProject = getProjectBySlug(slug);
  if (staticProject) {
    return {
      title: staticProject.name,
      name: staticProject.name,
      slug: staticProject.slug,
      description: staticProject.description,
      developer: "Elan Group",
    };
  }

  return null;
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
      title: { absolute: `Project Not Found | Elan Group` },
      robots: { index: false, follow: false },
    };
  }

  const apiTitle = plainText(data?.title || data?.project_name);
  const name = apiTitle || humanizeSlug(slug);
  const apiDescription = plainText(data?.description);
  const description = apiDescription
    ? apiDescription.slice(0, 300)
    : `Explore ${name || "this project"} from Elan Group.`;

  return {
    title: { absolute: `${name || "Project"} | Elan Group` },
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
    <>
      <Header />
      <main className="pt-16 lg:pt-[72px]">
        <ProjectDetailClient slug={slug} />
      </main>
      <Footer />
    </>
  );
}
