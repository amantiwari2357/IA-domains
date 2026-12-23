import type { Metadata } from "next";
import ProjectsPageClient from "@/site/components/projects/ProjectsPageClient";

export const metadata: Metadata = {
  title: { absolute: "Projects | M3M India" },
  description:
    "Explore M3M India's premium residential, retail, and commercial projects across Gurugram, Delhi NCR, Noida, and Panipat.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <ProjectsPageClient />;
}
