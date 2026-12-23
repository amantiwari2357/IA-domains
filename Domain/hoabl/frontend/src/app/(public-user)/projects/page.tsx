import type { Metadata } from "next";
import ProjectsPageClient from "@/site/components/projects/ProjectsPageClient";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore premium residential, retail, and commercial projects from this developer, scoped to the domain builder catalog.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <main className="pt-16 lg:pt-[72px]">
      <ProjectsPageClient />
    </main>
  );
}
