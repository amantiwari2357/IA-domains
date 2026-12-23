import type { Metadata } from "next";
import NriDashboard from "@/site/components/nri/NriDashboard";
import { fetchDomainProjects } from "@/site/lib/domain-theme";

export const metadata: Metadata = {
  title: "NRI Investment Desk & Dashboard | Signature Global",
  description:
    "Dedicated NRI Investor Portal for Signature Global properties in Gurugram & Delhi NCR.",
  alternates: { canonical: "/nri-desk" },
};

export const dynamic = "force-dynamic";

export default async function NriDeskPage() {
  const projectsData = await fetchDomainProjects();
  const rawProjects = Array.isArray(projectsData?.results) ? projectsData.results : [];

  return (
    <main className="min-h-screen bg-[#f8fafc]">
      <NriDashboard initialProjects={rawProjects} />
    </main>
  );
}
