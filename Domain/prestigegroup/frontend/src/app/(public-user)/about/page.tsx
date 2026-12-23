import type { Metadata } from "next";
import AboutPageClient from "@/site/components/about/AboutPageClient";
import { fetchPublishedTheme, fetchDomainProjects } from "@/site/lib/domain-theme";
import {
  DomainRuntimeProvider,
  PageRenderer,
  getCatalogThemeById,
} from "@investoravenue/frontend-runtime";

export async function generateMetadata(): Promise<Metadata> {
  const theme = await fetchPublishedTheme();
  return {
    title: { absolute: `About Us | ${theme.name}` },
    description: `Discover ${theme.name} — iconic luxury real estate developer shaping residences, retail, and commercial landmarks.`,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage({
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
        <PageRenderer theme={activeArchitecture} templateName="about" />
      </DomainRuntimeProvider>
    );
  }

  return (
    <main className="pt-16 lg:pt-[72px]">
      <AboutPageClient />
    </main>
  );
}
