import type { Metadata } from "next";
import {
  DomainRuntimeProvider,
  PageRenderer,
  ThemeALuxuryEditorial,
  ThemeBModernCorporate,
} from "@investoravenue/frontend-runtime";
import { fetchPublishedTheme, fetchDomainProjects } from "@/site/lib/domain-theme";

export const metadata: Metadata = {
  title: "Phase 1 Universal Theme Runtime Proof of Concept | Lodha Group",
  description: "Live architecture switching demonstration between Theme A (Luxury Editorial) and Theme B (Modern Corporate).",
};

export default async function ThemePocPage({
  searchParams,
}: {
  searchParams: Promise<{ theme?: string }>;
}) {
  const params = await searchParams;
  const themeParam = params?.theme?.toLowerCase();

  const activeTheme =
    themeParam === "corporate" || themeParam === "theme-b" || themeParam === "modern-corporate"
      ? ThemeBModernCorporate
      : ThemeALuxuryEditorial;

  const isThemeB = activeTheme.manifest.themeId === "modern-corporate";

  // Real backend domain theme and projects from Django / PostgreSQL
  const domainTheme = await fetchPublishedTheme();
  const projectsData = await fetchDomainProjects();
  const projects = Array.isArray(projectsData?.results) ? projectsData.results : [];

  return (
    <div className="relative min-h-screen">
      {/* Top Architecture Switcher Bar */}
      <div className="sticky top-0 z-50 w-full bg-[#03060d]/95 backdrop-blur-md border-b border-white/15 px-4 sm:px-8 py-3 text-white flex flex-wrap items-center justify-between gap-4 text-xs font-sans shadow-2xl">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/40 text-amber-300 font-bold uppercase text-[10px]">
            Phase 1 Proof of Concept
          </span>
          <span className="text-white/60 hidden sm:inline">|</span>
          <span className="font-medium text-white/90">
            Domain: <strong className="text-white">{domainTheme.name}</strong> ({domainTheme.slug})
          </span>
          <span className="text-white/40 hidden md:inline">•</span>
          <span className="text-white/60 hidden md:inline">
            Live Projects Bound: <strong className="text-white">{projects.length}</strong>
          </span>
        </div>

        {/* Interactive Architecture Buttons */}
        <div className="flex items-center gap-2">
          <span className="text-white/50 text-[11px] hidden sm:inline">Active Architecture:</span>

          <a
            href="/theme-poc?theme=luxury-editorial"
            className={`px-3.5 py-1.5 rounded-full font-medium transition text-xs flex items-center gap-1.5 ${
              !isThemeB
                ? "bg-[#c9a227] text-black font-semibold shadow-lg ring-2 ring-[#c9a227]/50"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            <span>✨ Theme A: Luxury Editorial</span>
          </a>

          <a
            href="/theme-poc?theme=modern-corporate"
            className={`px-3.5 py-1.5 rounded-full font-medium transition text-xs flex items-center gap-1.5 ${
              isThemeB
                ? "bg-blue-600 text-white font-semibold shadow-lg ring-2 ring-blue-500/50"
                : "bg-white/10 hover:bg-white/20 text-white"
            }`}
          >
            <span>🏢 Theme B: Modern Corporate</span>
          </a>

          <a
            href="/"
            className="px-3 py-1.5 rounded-full font-medium transition text-xs bg-white/5 hover:bg-white/10 text-white/70 hover:text-white border border-white/10"
            title="View existing production layout"
          >
            Legacy Fallback ↗
          </a>
        </div>
      </div>

      {/* Render Architecture via Universal Frontend Runtime */}
      <DomainRuntimeProvider
        domain={domainTheme as any}
        projects={projects}
        activeTheme={activeTheme}
      >
        <PageRenderer theme={activeTheme} templateName="home" />
      </DomainRuntimeProvider>
    </div>
  );
}
