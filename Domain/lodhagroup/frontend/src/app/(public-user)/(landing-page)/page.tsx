import type { Metadata } from "next";
import LandingSections from "@/site/components/LandingSections";
import { fetchPublishedTheme, fetchDomainProjects } from "@/site/lib/domain-theme";
import {
  DomainRuntimeProvider,
  PageRenderer,
  getCatalogThemeById,
} from "@investoravenue/frontend-runtime";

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

  // Preview override via query string or live published database architecture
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

  return <LandingSections />;
}
