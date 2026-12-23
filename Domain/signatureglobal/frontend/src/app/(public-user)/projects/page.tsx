import type { Metadata } from "next";
import ProjectsPageClient from "@/site/components/projects/ProjectsPageClient";
import { fetchPublishedTheme, fetchDomainProjects } from "@/site/lib/domain-theme";
import {
  DomainRuntimeProvider,
  PageRenderer,
  getCatalogThemeById,
} from "@investoravenue/frontend-runtime";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const theme = await fetchPublishedTheme();
  return {
    title: { absolute: `Projects | ${theme.name}` },
    description:
      "Explore premium residential, retail, and commercial projects from this developer, scoped to the domain builder catalog.",
    alternates: { canonical: "/projects" },
  };
}

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{ theme?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const theme = await fetchPublishedTheme();

  const previewArchitecture = params?.theme ? getCatalogThemeById(params.theme) : null;
  const activeArchitecture = previewArchitecture || theme.architecture;

  const projectsData = await fetchDomainProjects();
  const projects = Array.isArray(projectsData?.results) ? projectsData.results : [];

  if (activeArchitecture) {
    return (
      <DomainRuntimeProvider
        domain={theme as any}
        projects={projects}
        activeTheme={activeArchitecture}
      >
        <PageRenderer theme={activeArchitecture} templateName="projects" />
      </DomainRuntimeProvider>
    );
  }

  return (
    <main className="pt-16 lg:pt-[72px]">
      <ProjectsPageClient initialProjects={projects} />
    </main>
  );
}
