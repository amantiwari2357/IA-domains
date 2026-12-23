import type { Metadata } from "next";
import { Suspense } from "react";
import ProjectsPageClient from "@/site/components/projects/ProjectsPageClient";

export const metadata: Metadata = {
  title: { absolute: "Projects | M3M India" },
  description:
    "Explore M3M India's premium residential, retail, and commercial projects across Gurugram, Delhi NCR, Noida, and Panipat.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0a0310] pt-24 text-center text-white/50">Loading projects...</div>}>
      <ProjectsPageClient />
    </Suspense>
  );
}
