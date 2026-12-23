"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { fetchSearchClient, type ProjectListItem, type SearchParams } from "@/lib/api";
import { ProjectCard } from "./ProjectCard";

const PAGE_SIZE = 12;

const PROPERTY_TYPES = ["", "Residential", "Commercial", "Plot"];
const CONFIGS = ["", "1 BHK", "2 BHK", "3 BHK", "4 BHK", "5 BHK", "Studio", "Villa"];
const SORTS = [
  { value: "", label: "Newest first" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
];

type Props = {
  title?: string;
  subtitle?: string;
  initialSearch?: string;
  initialLocality?: string;
  initialType?: string;
  initialSort?: string;
};

export function ProjectsBrowser({
  title = "All Projects",
  subtitle,
  initialSearch = "",
  initialLocality = "",
  initialType = "",
  initialSort = "",
}: Props) {
  const [search, setSearch] = useState(initialSearch);
  const [propertyType, setPropertyType] = useState(initialType);
  const [configuration, setConfiguration] = useState("");
  const [sorting, setSorting] = useState(initialSort);
  const [locality, setLocality] = useState(initialLocality);
  const [items, setItems] = useState<ProjectListItem[]>([]);
  const [count, setCount] = useState(0);
  const [page, setPage] = useState(1);
  const [hasNext, setHasNext] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const params = useCallback(
    (p: number): SearchParams => ({
      search,
      property_type: propertyType,
      configuration,
      locality,
      sorting,
      page: p,
      per_page: PAGE_SIZE,
    }),
    [search, propertyType, configuration, locality, sorting],
  );

  const load = useCallback(
    async (p: number, append: boolean) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetchSearchClient(params(p));
        const data = res.data || [];
        setItems((prev) => (append ? [...prev, ...data] : data));
        setCount(res.count ?? data.length);
        setHasNext(Boolean(res.hasNextPage));
        setPage(p);
      } catch {
        setError("Could not load projects. Please check your connection and try again.");
      } finally {
        setLoading(false);
      }
    },
    [params],
  );

  useEffect(() => {
    const t = setTimeout(() => void load(1, false), search ? 400 : 0);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, propertyType, configuration, locality, sorting]);

  const localities = useMemo(() => {
    const set = new Set<string>();
    items.forEach((i) => {
      const l = i.locality || i.sector;
      if (l) set.add(l);
    });
    return [...set].sort().slice(0, 30);
  }, [items]);

  const select =
    "rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#16305c]";

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-extrabold text-[#16305c] sm:text-3xl">{title}</h1>
        {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        <p className="mt-1 text-sm font-semibold text-slate-500">{count} properties found</p>
      </div>

      <div className="mb-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-5">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && void load(1, false)}
          placeholder="Search project, builder, locality…"
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-[#16305c] sm:col-span-2 lg:col-span-2"
        />
        <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)} className={select} aria-label="Property type">
          {PROPERTY_TYPES.map((t) => <option key={t} value={t}>{t || "All types"}</option>)}
        </select>
        <select value={configuration} onChange={(e) => setConfiguration(e.target.value)} className={select} aria-label="Configuration">
          {CONFIGS.map((c) => <option key={c} value={c}>{c || "Any BHK"}</option>)}
        </select>
        <select value={sorting} onChange={(e) => setSorting(e.target.value)} className={select} aria-label="Sort">
          {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
        </select>
        {localities.length > 1 ? (
          <select value={locality} onChange={(e) => setLocality(e.target.value)} className={`${select} sm:col-span-2 lg:col-span-5 lg:max-w-xs`} aria-label="Locality">
            <option value="">All localities</option>
            {localities.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        ) : null}
      </div>

      {error ? <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      {loading && items.length === 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-72 animate-pulse rounded-2xl bg-slate-100" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <p className="text-lg font-bold text-[#16305c]">No projects match your filters</p>
          <p className="mt-1 text-sm text-slate-500">Try a different search term or clear the filters.</p>
        </div>
      ) : (
        <>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p, i) => (
              <ProjectCard key={`${p.id || p.slug}-${i}`} project={p} priority={i < 4} />
            ))}
          </div>
          {hasNext ? (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => void load(page + 1, true)}
                disabled={loading}
                className="rounded-lg border border-[#16305c] px-8 py-3 text-sm font-bold text-[#16305c] transition hover:bg-[#16305c] hover:text-white disabled:opacity-50"
              >
                {loading ? "Loading…" : `Load More (${items.length} of ${count})`}
              </button>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}
