"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchSearchClient, fetchFeaturedProjects, type ProjectListItem } from "@/lib/api";
import { site } from "@/lib/site";
import { ProjectCard } from "./ProjectCard";
import { EnquiryForm } from "./EnquiryForm";

function useProjects(params: Parameters<typeof fetchSearchClient>[0], enabled = true) {
  const [items, setItems] = useState<ProjectListItem[]>([]);
  const [loading, setLoading] = useState(enabled);
  useEffect(() => {
    if (!enabled) return;
    let alive = true;
    setLoading(true);
    fetchSearchClient(params)
      .then((r) => alive && setItems((r.data || []).slice(0, 8)))
      .catch(() => alive && setItems([]))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return { items, loading };
}

export function HomeClient() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [locality, setLocality] = useState("");

  const featured = useProjects({ per_page: 8 });
  const trending = useProjects({ sorting: "trending", per_page: 8 });
  const commercial = useProjects({ property_type: "Commercial", per_page: 8 });
  const luxury = useProjects({ search: "villa", per_page: 8 });
  const [featuredApi, setFeaturedApi] = useState<ProjectListItem[]>([]);

  useEffect(() => {
    void fetchFeaturedProjects().then(setFeaturedApi).catch(() => {});
  }, []);

  const heroProjects = featuredApi.length ? featuredApi.slice(0, 4) : featured.items.slice(0, 4);

  const localities = new Map<string, number>();
  [...featured.items, ...trending.items].forEach((p) => {
    const l = p.locality || p.sector;
    if (l) localities.set(l, (localities.get(l) || 0) + 1);
  });
  const topLocalities = [...localities.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8);

  const builders = new Map<string, { name: string; count: number }>();
  [...featured.items, ...trending.items, ...commercial.items].forEach((p) => {
    const name = p.developer_brand_name || p.developer_name;
    if (name) builders.set(name, { name, count: (builders.get(name)?.count || 0) + 1 });
  });
  const topBuilders = [...builders.values()].sort((a, b) => b.count - a.count).slice(0, 8);

  function goSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    if (locality) params.set("locality", locality);
    router.push(`/projects/?${params.toString()}`);
  }

  const faqs = [
    {
      q: `What types of properties are listed on ${site.name}?`,
      a: `We list verified new-launch and resale apartments, villas, independent floors, commercial spaces and plots across ${site.areaLabel}, with RERA details, pricing and builder information.`,
    },
    {
      q: "Is the information free to use?",
      a: "Yes — browsing projects, comparing prices and connecting with builders is completely free. We earn when you choose to buy or rent through our platform.",
    },
    {
      q: "How do I verify a project before booking?",
      a: "Always check the RERA registration number on the Haryana RERA portal, visit the site personally, and verify the price sheet and possession timeline with the builder directly.",
    },
    {
      q: `How can I get help finding a property in ${site.areaLabel}?`,
      a: `Call or WhatsApp us at ${site.phoneDisplay} or drop your requirement on the Contact page — our local experts will shortlist matching options for you.`,
    },
  ];

  return (
    <>
      {/* Hero — 99acres style blue overlay */}
      <section className="relative overflow-hidden bg-[#005cb9] text-white">
        <div className="absolute inset-0 opacity-10" style={{ background: "radial-gradient(60rem 30rem at 80% -10%, #ffcc00 0%, transparent 60%), radial-gradient(40rem 30rem at -10% 110%, #16305c 0%, transparent 60%)" }} />
        <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#ffcc00]">{site.areaLabel} Property Experts</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-black leading-tight sm:text-5xl">
            Find your perfect property in <span className="text-[#ffcc00]">{site.areaLabel}</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-white/90 sm:text-lg">{site.description}</p>

          {/* Search bar overlay */}
          <form onSubmit={goSearch} className="mt-8 rounded-2xl bg-white p-2 text-slate-900 shadow-xl sm:flex">
            <div className="flex flex-1 gap-2 border-b border-slate-200 pb-2 sm:border-b-0 sm:pb-0 sm:border-r">
              <span className="flex items-center gap-2 px-3 py-2 text-sm font-bold text-[#005cb9]">
                {site.areaLabel}
              </span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search City, Locality or Project..."
                className="flex-1 rounded-lg border border-slate-200 px-4 py-2 text-sm outline-none focus:border-[#005cb9]"
              />
            </div>
            <div className="mt-2 flex gap-2 sm:mt-0 sm:w-auto">
              <select
                value={locality}
                onChange={(e) => setLocality(e.target.value)}
                className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm outline-none focus:border-[#005cb9] sm:w-40"
              >
                <option value="">All localities</option>
                {topLocalities.map(([l]) => <option key={l} value={l}>{l}</option>)}
              </select>
              <button type="submit" className="rounded-lg bg-[#ff0000] px-6 py-2.5 text-sm font-bold text-white transition hover:bg-[#cc0000]">
                Search
              </button>
            </div>
          </form>

          {heroProjects.length ? (
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {heroProjects.map((p, i) => (
                <Link
                  key={p.slug || i}
                  href={`/projects/${encodeURIComponent(p.slug || "")}/`}
                  className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur transition hover:bg-white/10"
                >
                  <div className="h-32 overflow-hidden bg-slate-800">
                    {p.main_image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.main_image} alt={p.project_name || ""} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                    ) : null}
                  </div>
                  <div className="p-3">
                    <p className="truncate text-sm font-bold">{p.project_name || p.title}</p>
                    <p className="mt-0.5 truncate text-xs text-slate-400">{[p.locality || p.sector, p.corridor].filter(Boolean).join(" · ")}</p>
                    <p className="mt-1 text-xs font-bold text-[#4ade80]">{p.price_range || p.asking_price || "View details"}</p>
                  </div>
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Featured */}
      <Section
        eyebrow="Featured"
        title={`Handpicked launches in ${site.areaLabel}`}
        href="/projects/"
        loading={featured.loading}
        items={featured.items}
      />

      {/* Trending */}
      <Section
        eyebrow="Trending"
        title="Most searched this week"
        href="/projects/?sort=trending"
        loading={trending.loading}
        items={trending.items}
        alt
      />

      {/* Luxury / Villa */}
      <Section
        eyebrow="Luxury"
        title="Villas & premium residences"
        href="/projects/?q=villa"
        loading={luxury.loading}
        items={luxury.items.filter((p) => /villa|farm|estate|premium/i.test(`${p.project_name} ${p.property_subtype} ${p.tags?.join(" ") || ""}`))}
      />

      {/* Commercial */}
      <Section
        eyebrow="Commercial"
        title="Offices, retail & investment-grade assets"
        href="/projects/?type=Commercial"
        loading={commercial.loading}
        items={commercial.items}
        alt
      />

      {/* Localities + Builders */}
      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-14 sm:px-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-extrabold text-[#16305c]">Top localities in {site.areaLabel}</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {topLocalities.length ? topLocalities.map(([l, c]) => (
              <Link key={l} href={`/projects/?locality=${encodeURIComponent(l)}`} className="rounded-full border border-slate-200 px-4 py-1.5 text-sm font-semibold text-slate-600 transition hover:border-[#16305c] hover:text-[#16305c]">
                {l} <span className="text-slate-400">({c})</span>
              </Link>
            )) : <p className="text-sm text-slate-400">Loading…</p>}
          </div>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-extrabold text-[#16305c]">Top builders</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {topBuilders.length ? topBuilders.map((b) => (
              <Link key={b.name} href={`/projects/?q=${encodeURIComponent(b.name)}`} className="rounded-full bg-slate-100 px-4 py-1.5 text-sm font-semibold text-slate-700 transition hover:bg-[#16305c] hover:text-white">
                {b.name}
              </Link>
            )) : <p className="text-sm text-slate-400">Loading…</p>}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6">
        <div className="grid overflow-hidden rounded-3xl bg-[#16305c] text-white lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <p className="text-sm font-bold uppercase tracking-widest text-[#4ade80]">Free consultation</p>
            <h2 className="mt-2 text-2xl font-black sm:text-3xl">Not sure where to start?</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Tell us your budget, preferred location and configuration — our {site.areaLabel} experts
              will shortlist verified options and call you back.
            </p>
            <p className="mt-6 text-sm text-slate-300">
              Or call <a className="font-bold text-[#4ade80]" href={site.phoneHref}>{site.phoneDisplay}</a> · WhatsApp {site.phoneDisplay}
            </p>
          </div>
          <div className="bg-white p-8 text-slate-900 sm:p-12">
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6">
        <h2 className="text-center text-2xl font-extrabold text-[#16305c]">Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-slate-200 bg-white px-5 py-4">
              <summary className="cursor-pointer list-none text-sm font-bold text-[#16305c]">
                {f.q}
                <span className="float-right text-slate-400 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

function Section({
  eyebrow,
  title,
  href,
  items,
  loading,
  alt = false,
}: {
  eyebrow: string;
  title: string;
  href: string;
  items: ProjectListItem[];
  loading: boolean;
  alt?: boolean;
}) {
  return (
    <section className={alt ? "bg-slate-50 py-14" : "py-14"}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#249f62]">{eyebrow}</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#16305c] sm:text-3xl">{title}</h2>
          </div>
          <Link href={href} className="shrink-0 text-sm font-bold text-[#16305c] hover:underline">
            View all →
          </Link>
        </div>
        {loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-slate-200" />)}
          </div>
        ) : items.length ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {items.slice(0, 8).map((p, i) => <ProjectCard key={p.slug || i} project={p} priority={i < 4} />)}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center text-sm text-slate-500">
            No listings available right now — check back soon.
          </p>
        )}
      </div>
    </section>
  );
}
