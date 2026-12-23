import type { Metadata } from "next";
import { ProjectsPageClient } from "@/components/ProjectsPageClient";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `Projects in ${site.areaLabel}`,
  description: `Browse verified new-launch and resale properties in ${site.areaLabel} — apartments, villas, plots and commercial spaces.`,
  alternates: { canonical: "/projects/" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <ProjectsPageClient />
    </div>
  );
}
