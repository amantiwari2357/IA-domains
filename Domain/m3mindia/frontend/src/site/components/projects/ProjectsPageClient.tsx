"use client";

import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProjectsListingCard from "@/site/components/project/ProjectsListingCard";
import { usePropertyLists } from "@/site/services/PropertyLists";
import {
  PRIMARY_TYPE_OPTIONS,
  PROJECT_STATUS_OPTIONS,
  PROJECT_TYPES_DATA,
  getAvailableSubtypesForType,
  matchProjectStatus,
  matchProjectSubtype,
  matchProjectType,
  normalizeUrlTypeAndSubtype,
} from "@/site/lib/project-filters";

export { PROJECT_TYPES_DATA, PRIMARY_TYPE_OPTIONS, PROJECT_STATUS_OPTIONS };

const PAGE_SIZE = 9;

function useDebouncedValue(value: string, delayMs = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);
  return debounced;
}

export default function ProjectsPageClient() {
  const searchParams = useSearchParams();

  const initialNormalized = normalizeUrlTypeAndSubtype(
    searchParams.get("type"),
    searchParams.get("subtype"),
  );
  const initialStatus = searchParams.get("status") || "all";

  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState<string>(initialNormalized.type);
  const [selectedSubtype, setSelectedSubtype] = useState<string>(
    initialNormalized.subtype,
  );
  const [selectedStatus, setSelectedStatus] = useState<string>(initialStatus);
  const [page, setPage] = useState(1);

  const debouncedSearch = useDebouncedValue(search);

  // Sync state when URL search parameters change
  useEffect(() => {
    const next = normalizeUrlTypeAndSubtype(
      searchParams.get("type"),
      searchParams.get("subtype"),
    );
    const urlStatus = searchParams.get("status") || "all";
    setSelectedType(next.type);
    setSelectedSubtype(next.subtype);
    setSelectedStatus(urlStatus);
  }, [searchParams]);

  // Reset to page 1 on filter/search change
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, selectedType, selectedSubtype, selectedStatus]);

  // Fetch full project list
  const { data, isLoading, isError, isFetching, refetch } = usePropertyLists({
    page_size: 100,
  });

  const allProjects = useMemo(() => data?.data ?? [], [data]);

  // URL synchronization helper
  const updateUrlParams = (typeKey: string, subtypeKey: string, statusKey: string) => {
    const params = new URLSearchParams();
    if (typeKey && typeKey !== "all") params.set("type", typeKey);
    if (subtypeKey && subtypeKey !== "all") params.set("subtype", subtypeKey);
    if (statusKey && statusKey !== "all") params.set("status", statusKey);
    const qs = params.toString();
    const newPath = qs ? `/projects?${qs}` : "/projects";
    window.history.replaceState(null, "", newPath);
  };

  const handleSelectType = (typeKey: string) => {
    setSelectedType(typeKey);
    setSelectedSubtype("all");
    setSelectedStatus("all");
    updateUrlParams(typeKey, "all", "all");
  };

  const handleSelectSubtype = (subtypeKey: string) => {
    setSelectedSubtype(subtypeKey);
    setSelectedStatus("all");
    updateUrlParams(selectedType, subtypeKey, "all");
  };

  const handleResetFilters = () => {
    setSearch("");
    setSelectedType("all");
    setSelectedSubtype("all");
    setSelectedStatus("all");
    updateUrlParams("all", "all", "all");
  };

  // Subtypes available for the selected primary type (only those present in projects)
  const visibleSubtypes = useMemo(() => {
    if (selectedType === "all") return [];
    return getAvailableSubtypesForType(allProjects, selectedType);
  }, [allProjects, selectedType]);

  // Projects filtered by search + primary type + subtype (used to compute dynamic status options)
  const projectsBeforeStatus = useMemo(() => {
    const q = debouncedSearch.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (q) {
        const matchesQuery =
          p.name.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.tagline.toLowerCase().includes(q) ||
          (p.property_type || "").toLowerCase().includes(q) ||
          (p.property_subtype || "").toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      if (!matchProjectType(p, selectedType)) return false;
      if (
        selectedType !== "all" &&
        !matchProjectSubtype(p, selectedType, selectedSubtype)
      ) {
        return false;
      }
      return true;
    });
  }, [allProjects, debouncedSearch, selectedType, selectedSubtype]);

  // Final filtered projects including status
  const filteredProjects = useMemo(() => {
    return projectsBeforeStatus.filter((p) =>
      matchProjectStatus(p, selectedStatus),
    );
  }, [projectsBeforeStatus, selectedStatus]);

  // Dynamic counts for Primary Project Types (Residential & Commercial only)
  const typeCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allProjects.length };
    for (const opt of PRIMARY_TYPE_OPTIONS) {
      if (opt.key === "all") continue;
      counts[opt.key] = allProjects.filter((p) =>
        matchProjectType(p, opt.key),
      ).length;
    }
    return counts;
  }, [allProjects]);

  // Pagination
  const totalCount = filteredProjects.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredProjects.slice(start, start + PAGE_SIZE);
  }, [filteredProjects, currentPage]);

  function goToPage(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const pageNumbers = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const pages = new Set<number>([1, totalPages, currentPage]);
    if (currentPage > 1) pages.add(currentPage - 1);
    if (currentPage < totalPages) pages.add(currentPage + 1);
    return [...pages].sort((a, b) => a - b);
  }, [currentPage, totalPages]);

  const showingFrom =
    pageItems.length === 0 ? 0 : (currentPage - 1) * PAGE_SIZE + 1;
  const showingTo = Math.min(currentPage * PAGE_SIZE, totalCount);

  const currentSubtypeLabel =
    visibleSubtypes.find((s) => s.key === selectedSubtype)?.label ||
    selectedSubtype;

  return (
    <main className="pt-20 lg:pt-24 bg-[#0a0310] min-h-screen text-white font-euclid">
      <section className="py-8 sm:py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Hero */}
          <div className="mb-8 sm:mb-10 lg:mb-12">
            <span className="inline-block text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#E8C547] uppercase mb-2">
              Portfolio of Distinction
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-medium mb-3 tracking-tight">
              Explore Our Landmarks
            </h1>
            <p className="text-white/50 text-sm sm:text-base max-w-2xl leading-relaxed">
              Discover M3M&apos;s visionary residential and commercial developments crafted for elite luxury and strategic capital growth.
            </p>
          </div>

          {/* Search Input */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-6">
            <div className="relative flex-1 max-w-2xl">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by project name, location, or landmark..."
                className="w-full bg-[#15121a] border border-white/10 rounded-full py-3.5 pl-12 pr-12 text-white text-sm placeholder:text-white/35 focus:outline-none focus:border-[#E8C547]/60 focus:ring-1 focus:ring-[#E8C547]/30 transition-all"
                aria-label="Search projects"
              />
              <svg
                className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#E8C547]/70 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white p-1 text-xs"
                  aria-label="Clear search"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* 1. Primary Project Types Pill Bar (Strictly Residential & Commercial) */}
          <div className={selectedType !== "all" && visibleSubtypes.length > 1 ? "mb-4" : "mb-10"}>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2.5">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold tracking-wider text-white/40">
                  Project Type
                </span>
                {selectedType !== "all" && selectedSubtype !== "all" && (
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#E8C547]/15 text-[#E8C547] text-[11px] font-semibold border border-[#E8C547]/30">
                    <span>Subtype: {currentSubtypeLabel}</span>
                    <button
                      type="button"
                      onClick={() => handleSelectSubtype("all")}
                      className="hover:text-white ml-0.5"
                      title="Clear subtype"
                    >
                      ✕
                    </button>
                  </span>
                )}
              </div>
              <span className="text-xs text-white/40">
                {filteredProjects.length} of {allProjects.length} projects
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {PRIMARY_TYPE_OPTIONS.filter(
                (opt) => opt.key === "all" || (typeCounts[opt.key] ?? 0) > 0,
              ).map((opt) => {
                const isSelected = selectedType === opt.key;
                const count = typeCounts[opt.key] ?? 0;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleSelectType(opt.key)}
                    className={`px-4 sm:px-5 py-2 sm:py-2.5 text-xs font-bold tracking-[0.06em] rounded-full transition-all duration-300 flex items-center gap-2 cursor-pointer ${
                      isSelected
                        ? "bg-gradient-to-r from-[#E8C547] to-[#dfb56c] text-[#0C0612] shadow-lg shadow-[#E8C547]/25 scale-[1.02]"
                        : "bg-[#15121a] border border-white/10 text-white/70 hover:border-[#E8C547]/40 hover:text-white hover:bg-white/5"
                    }`}
                  >
                    <span>{opt.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                        isSelected
                          ? "bg-black/20 text-[#0C0612] font-extrabold"
                          : "bg-white/10 text-white/50"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 2. Dynamic Sub-Types Row (Visible on Residential or Commercial click; shows only subtypes present in projects) */}
          {selectedType !== "all" && visibleSubtypes.length > 1 && (
            <div className="mb-10 flex flex-wrap items-center gap-2 pt-3 border-t border-white/[0.08]">
              <span className="text-[11px] uppercase tracking-wider text-white/40 mr-1">
                Sub Type:
              </span>
              {visibleSubtypes.map((sub) => {
                const isSelected = selectedSubtype === sub.key;
                return (
                  <button
                    key={sub.key}
                    type="button"
                    onClick={() => handleSelectSubtype(sub.key)}
                    className={`px-3 py-1 text-[11px] font-medium rounded-full transition-all flex items-center gap-1.5 cursor-pointer ${
                      isSelected
                        ? "bg-[#E8C547]/20 border border-[#E8C547] text-[#E8C547] font-semibold"
                        : "bg-white/5 border border-white/10 text-white/60 hover:text-white hover:border-white/20"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isSelected ? "bg-[#E8C547]" : "bg-white/40"
                      }`}
                    />
                    <span>{sub.label}</span>
                    <span className="text-[10px] opacity-60">({sub.count})</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Projects Grid / Loading / Empty States */}
          <div>
            {isLoading && !data ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-80 rounded-2xl border border-white/[0.06] bg-[#15121a] animate-pulse"
                  />
                ))}
              </div>
            ) : isError ? (
              <div className="text-center py-20 rounded-2xl border border-white/[0.06] bg-[#15121a]">
                <p className="text-white/50 text-sm mb-4">
                  Could not load projects. Please try again.
                </p>
                <button
                  type="button"
                  onClick={() => refetch()}
                  className="text-[#E8C547] text-sm hover:underline"
                >
                  Retry
                </button>
              </div>
            ) : pageItems.length > 0 ? (
              <>
                <div
                  className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity ${
                    isFetching ? "opacity-70" : ""
                  }`}
                >
                  {pageItems.map((project) => (
                    <ProjectsListingCard key={project.slug} project={project} />
                  ))}
                </div>

                {/* Pagination */}
                <div className="mt-12 flex flex-col items-center gap-4">
                  <p className="text-white/40 text-xs">
                    Showing {showingFrom}–{showingTo} of {totalCount} projects
                  </p>

                  {totalPages > 1 && (
                    <nav
                      className="flex flex-wrap items-center justify-center gap-2"
                      aria-label="Projects pagination"
                    >
                      <button
                        type="button"
                        disabled={currentPage <= 1 || isFetching}
                        onClick={() => goToPage(currentPage - 1)}
                        className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-white/15 text-white/80 hover:border-[#E8C547]/50 hover:text-[#E8C547] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        Previous
                      </button>

                      {pageNumbers.map((pageNumber, index) => {
                        const prev = pageNumbers[index - 1];
                        const showEllipsis =
                          prev !== undefined && pageNumber - prev > 1;

                        return (
                          <span key={pageNumber} className="flex items-center gap-2">
                            {showEllipsis && (
                              <span className="text-white/35 text-xs px-1">…</span>
                            )}
                            <button
                              type="button"
                              disabled={isFetching}
                              onClick={() => goToPage(pageNumber)}
                              aria-current={
                                currentPage === pageNumber ? "page" : undefined
                              }
                              className={`min-w-9 h-9 px-3 text-xs font-semibold rounded-full transition-colors ${
                                currentPage === pageNumber
                                  ? "bg-[#E8C547] text-[#0C0612] font-bold shadow-md shadow-[#E8C547]/20"
                                  : "border border-white/15 text-white/70 hover:border-[#E8C547]/50 hover:text-[#E8C547]"
                              }`}
                            >
                              {pageNumber}
                            </button>
                          </span>
                        );
                      })}

                      <button
                        type="button"
                        disabled={currentPage >= totalPages || isFetching}
                        onClick={() => goToPage(currentPage + 1)}
                        className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-white/15 text-white/80 hover:border-[#E8C547]/50 hover:text-[#E8C547] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        Next
                      </button>
                    </nav>
                  )}
                </div>
              </>
            ) : (
              <div className="text-center py-20 rounded-2xl border border-white/[0.06] bg-[#15121a]">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-[#E8C547]">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="m21 21-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                    />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-white mb-1">
                  No Matching Projects
                </h3>
                <p className="text-white/50 text-sm max-w-md mx-auto mb-6">
                  We couldn&apos;t find any properties matching your selected criteria. Try adjusting your subtype, status, or search keywords.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-2 rounded-full bg-[#E8C547] px-5 py-2.5 text-xs font-bold text-[#0C0612] hover:bg-[#f0d06a] transition-colors"
                >
                  <span>Reset All Filters</span>
                  <span aria-hidden>↺</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
