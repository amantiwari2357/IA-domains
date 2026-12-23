import type { Metadata } from "next";
import ProjectsPageClient from "./ProjectsPageClient";

export const metadata: Metadata = {
  title: { absolute: "Projects | Elan Group" },
  description:
    "Explore Elan Group's exclusive residential, commercial, and hospitality projects across Gurugram and Delhi NCR.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
