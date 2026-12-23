"use client";

import { useEffect, useMemo, useState } from "react";
import Header from "@/site/components/Header";
import Footer from "@/site/components/Footer";
import ProjectsListingCard from "@/site/components/project/ProjectsListingCard";
import { usePropertyLists } from "@/site/services/PropertyLists";

type StatusFilter = "Ongoing" | "Delivered";

const PAGE_SIZE = 6;

function useDebouncedValue(value: string, delayMs = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

export default function ProjectsPageClient() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("Ongoing");
  const debouncedSearch = useDebouncedValue(search);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, statusFilter]);

  const { data, isLoading, isError, isFetching, refetch } = usePropertyLists({
    sold_property: statusFilter === "Delivered",
    search: debouncedSearch.trim() || undefined,
    page,
    page_size: PAGE_SIZE,
  });

  const projects = data?.data ?? [];
  const ongoingCount = data?.ongoing_count ?? 0;
  const deliveredCount = data?.delivered_count ?? 0;
  const totalCount = data?.count ?? projects.length;
  const hasNextPage = Boolean(data?.hasNextPage);
  const hasPrevious = Boolean(data?.previous) || page > 1;

  // Prefer API pagination; fall back to client slicing when API returns everything.
  const apiPaginated =
    hasNextPage || hasPrevious || (totalCount > projects.length && projects.length > 0);

  const totalPages = apiPaginated
    ? Math.max(1, Math.ceil(totalCount / PAGE_SIZE))
    : Math.max(1, Math.ceil(projects.length / PAGE_SIZE));

  const currentPage = Math.min(page, totalPages);

  const pageItems = useMemo(() => {
    if (apiPaginated) return projects;
    const start = (currentPage - 1) * PAGE_SIZE;
    return projects.slice(start, start + PAGE_SIZE);
  }, [apiPaginated, projects, currentPage]);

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
  const showingTo = apiPaginated
    ? (currentPage - 1) * PAGE_SIZE + pageItems.length
    : Math.min(currentPage * PAGE_SIZE, projects.length);
  const showingTotal = apiPaginated ? totalCount : projects.length;

  return (
    <>
      <Header />
      <main className="pt-16 lg:pt-[72px] bg-[#0a0310] min-h-screen">
        <section className="py-12 lg:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10 lg:mb-12">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium mb-3">
                Explore our Landmarks
              </h1>
              <p className="text-white/45 text-sm sm:text-base max-w-xl leading-relaxed">
                Find premium land investments designed for growth and stability.
              </p>
            </div>

            <div className="relative mb-6 max-w-3xl">
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search project or location"
                className="w-full bg-[#15121a] border border-white/10 rounded-full py-3.5 pl-5 pr-12 text-white text-sm placeholder:text-white/35 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/30 transition-colors"
                aria-label="Search projects"
              />
              <svg
                className="absolute right-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>

            <div className="flex flex-wrap gap-3 mb-10">
              <button
                type="button"
                onClick={() => setStatusFilter("Ongoing")}
                className={`px-5 py-2 text-xs font-bold tracking-[0.12em] uppercase rounded-full transition-all duration-300 ${
                  statusFilter === "Ongoing"
                    ? "bg-gold text-burgundy-dark shadow-lg shadow-gold/30"
                    : "bg-white text-burgundy-dark hover:bg-white/90"
                }`}
              >
                Ongoing ({ongoingCount})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter("Delivered")}
                className={`px-5 py-2 text-xs font-bold tracking-[0.12em] uppercase rounded-full transition-all duration-300 ${
                  statusFilter === "Delivered"
                    ? "bg-gold text-burgundy-dark shadow-lg shadow-gold/30"
                    : "bg-white text-burgundy-dark hover:bg-white/90"
                }`}
              >
                Delivered ({deliveredCount})
              </button>
            </div>

            {isLoading && !data ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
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
                  className="text-gold-light text-sm hover:text-gold transition-colors"
                >
                  Retry
                </button>
              </div>
            ) : pageItems.length > 0 ? (
              <>
                <div
                  className={`grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 ${
                    isFetching ? "opacity-70" : ""
                  }`}
                >
                  {pageItems.map((project) => (
                    <ProjectsListingCard key={project.slug} project={project} />
                  ))}
                </div>

                <div className="mt-12 flex flex-col items-center gap-4">
                  <p className="text-white/40 text-xs">
                    Showing {showingFrom}–{showingTo} of {showingTotal} projects
                  </p>

                  {totalPages > 1 ? (
                    <nav
                      className="flex flex-wrap items-center justify-center gap-2"
                      aria-label="Projects pagination"
                    >
                      <button
                        type="button"
                        disabled={currentPage <= 1 || isFetching}
                        onClick={() => goToPage(currentPage - 1)}
                        className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-white/15 text-white/80 hover:border-gold/50 hover:text-gold-light disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        Previous
                      </button>

                      {pageNumbers.map((pageNumber, index) => {
                        const prev = pageNumbers[index - 1];
                        const showEllipsis =
                          prev !== undefined && pageNumber - prev > 1;

                        return (
                          <span key={pageNumber} className="flex items-center gap-2">
                            {showEllipsis ? (
                              <span className="text-white/35 text-xs px-1">…</span>
                            ) : null}
                            <button
                              type="button"
                              disabled={isFetching}
                              onClick={() => goToPage(pageNumber)}
                              aria-current={
                                currentPage === pageNumber ? "page" : undefined
                              }
                              className={`min-w-9 h-9 px-3 text-xs font-semibold rounded-full transition-colors ${
                                currentPage === pageNumber
                                  ? "bg-gold text-burgundy-dark"
                                  : "border border-white/15 text-white/70 hover:border-gold/50 hover:text-gold-light"
                              }`}
                            >
                              {pageNumber}
                            </button>
                          </span>
                        );
                      })}

                      <button
                        type="button"
                        disabled={
                          currentPage >= totalPages ||
                          isFetching ||
                          (apiPaginated && !hasNextPage && currentPage >= totalPages)
                        }
                        onClick={() => goToPage(currentPage + 1)}
                        className="px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-white/15 text-white/80 hover:border-gold/50 hover:text-gold-light disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                      >
                        Next
                      </button>
                    </nav>
                  ) : null}
                </div>
              </>
            ) : (
              <div className="text-center py-20 rounded-2xl border border-white/[0.06] bg-[#15121a]">
                <p className="text-white/50 text-sm mb-4">
                  {search
                    ? `No projects match "${search}"`
                    : `No ${statusFilter.toLowerCase()} projects found`}
                </p>
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    className="text-gold-light text-sm hover:text-gold transition-colors"
                  >
                    Clear search
                  </button>
                )}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
