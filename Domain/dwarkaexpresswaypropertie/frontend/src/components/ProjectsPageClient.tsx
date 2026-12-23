"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ProjectsBrowser } from "./ProjectsBrowser";
import { site } from "@/lib/site";

function Browser() {
  const sp = useSearchParams();
  return (
    <ProjectsBrowser
      title={`Projects in ${site.areaLabel}`}
      subtitle="Verified listings with RERA details, pricing and builder information."
      initialSearch={sp.get("q") || sp.get("search") || ""}
      initialLocality={sp.get("locality") || ""}
      initialType={sp.get("type") || ""}
      initialSort={sp.get("sort") || ""}
    />
  );
}

export function ProjectsPageClient() {
  return (
    <Suspense
      fallback={
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      }
    >
      <Browser />
    </Suspense>
  );
}
