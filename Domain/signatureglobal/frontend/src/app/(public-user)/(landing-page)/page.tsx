import type { Metadata } from "next";
import LandingSections from "@/site/components/LandingSections";
import {
  fetchPublishedTheme,
  fetchDomainProjects,
  fetchPublishedContent,
} from "@/site/lib/domain-theme";
import {
  DomainRuntimeProvider,
  PageRenderer,
  getCatalogThemeById,
} from "@investoravenue/frontend-runtime";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const theme = await fetchPublishedTheme();
  return {
    title: { absolute: theme.meta.title || theme.name },
    description: theme.meta.description || undefined,
    alternates: { canonical: "/" },
  };
}

export default async function Home({
  searchParams,
}: {
  searchParams?: Promise<{ theme?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const theme = await fetchPublishedTheme();

  const previewArchitecture = params?.theme ? getCatalogThemeById(params.theme) : null;
  const activeArchitecture = previewArchitecture || theme.architecture;

  if (activeArchitecture) {
    const projectsData = await fetchDomainProjects();
    const projects = Array.isArray(projectsData?.results) ? projectsData.results : [];

    return (
      <DomainRuntimeProvider
        domain={theme as any}
        projects={projects}
        activeTheme={activeArchitecture}
      >
        <PageRenderer theme={activeArchitecture} templateName="home" />
      </DomainRuntimeProvider>
    );
  }

  const [heroContentList, addressContentList, projectsData] = await Promise.all([
    fetchPublishedContent("hero").catch(() => []),
    fetchPublishedContent("signature-address").catch(() => []),
    fetchDomainProjects().catch(() => ({ results: [] })),
  ]);
  const heroContent = heroContentList.find((c) => c.key === "hero")?.body;
  const addressContent = addressContentList.find((c) => c.key === "signature-address")?.body;
  const rawProjects = Array.isArray(projectsData?.results) ? projectsData.results : [];
  const featuredIds = Array.isArray((projectsData as any)?.featured_project_ids)
    ? new Set((projectsData as any).featured_project_ids.map(Number))
    : null;
  const projects = rawProjects.filter(
    (p: any) =>
      p.is_featured === true ||
      p.is_featured === "true" ||
      p.is_featured === 1 ||
      p.featured === true ||
      p.featured === "true" ||
      p.featured === 1 ||
      p.featured_property === true ||
      p.featured_property === "true" ||
      p.featured_property === 1 ||
      (featuredIds && p.id != null && featuredIds.has(Number(p.id))),
  );

  return <LandingSections heroData={heroContent} addressData={addressContent} projects={projects} />;
}
