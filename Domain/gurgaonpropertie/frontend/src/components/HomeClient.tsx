"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { fetchSearchClient, fetchFeaturedProjects, type ProjectListItem } from "@/lib/api";
import { site } from "@/lib/site";
import { ProjectCard } from "./ProjectCard";
import { EnquiryForm } from "./EnquiryForm";
import { Search, MapPin, Mic, X, ChevronDown, Home, Building2, Star, Briefcase, HomeIcon, LandPlot, TreePine } from "lucide-react";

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
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { label: "Cities", icon: MapPin },
    { label: "Apartments", icon: Building2 },
    { label: "Branded", icon: Star },
    { label: "Luxury", icon: HomeIcon },
    { label: "Commercial", icon: Briefcase },
    { label: "Rental", icon: Home },
    { label: "Villas", icon: HomeIcon },
    { label: "Plots / Land", icon: LandPlot },
    { label: "Farmhouses", icon: TreePine },
  ];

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
      {/* Hero — 99acres style with orange gradient */}
      <section className="relative bg-gradient-to-r from-orange-500 to-orange-600 overflow-hidden" aria-label={`${site.areaLabel} Properties`}>
        <img
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=1920&q=80"
          alt={`${site.areaLabel} Properties`}
          className="w-full aspect-[1353/314] object-cover min-h-[220px] md:min-h-[390px] opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600/90 via-orange-500/70 to-transparent"></div>
        <div className="absolute inset-0 flex items-center px-8 md:px-16">
          <div className="text-white max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-black mb-2 tracking-tight">
              {site.name}
            </h1>
            <p className="text-lg md:text-2xl font-light mb-4 opacity-95">
              Premium Properties in {site.areaLabel}
            </p>
            <div className="flex items-center gap-3 text-sm md:text-base font-medium opacity-90">
              <span>Verified Listings</span>
              <span className="text-orange-200">·</span>
              <span>Trusted Builders</span>
              <span className="text-orange-200">·</span>
              <span>Best Prices</span>
            </div>
          </div>
          <div className="ml-auto text-white text-right hidden md:block">
            <p className="text-sm font-medium opacity-80">JOINT VENTURE PARTNER</p>
            <p className="text-lg font-bold">Investors Avenue</p>
          </div>
        </div>
      </section>

      {/* Search Panel - 99acres style */}
      <div className="w-full max-w-[900px] mx-auto -mt-[80px] relative px-4 z-10">
        <section className="bg-white rounded-[20px] border border-gray-200 shadow-[0_30px_60px_rgba(0,0,0,0.12)] overflow-hidden" aria-label="Find properties">
          {/* Tabs - 99acres style with blue underline */}
          <div className="flex items-center justify-between p-0 gap-2 overflow-x-auto whitespace-nowrap border-b border-gray-200 px-6 py-4 scrollbar-hide">
            {tabs.map((tab, i) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.label}
                  onClick={() => setActiveTab(i)}
                  className={`flex items-center gap-2 px-4 py-2 text-[13px] font-semibold transition-all relative ${
                    activeTab === i
                      ? 'text-gray-900'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  <Icon size={16} />
                  {tab.label}
                  {activeTab === i && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></span>
                  )}
                </button>
              );
            })}
          </div>
          <form onSubmit={goSearch} className="p-4 flex gap-3 flex-col sm:flex-row">
            <div className="flex flex-1 gap-3 items-center p-3 bg-gray-50 rounded-xl border-2 border-transparent focus-within:border-blue-600 transition-all">
              <MapPin className="text-gray-400" size={20} />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search City, Locality or Project…"
                className="flex-1 bg-transparent outline-none text-sm text-gray-900 placeholder-gray-500"
              />
              {q && (
                <button
                  type="button"
                  onClick={() => setQ("")}
                  className="text-gray-400 hover:text-gray-600 transition"
                >
                  <X size={18} />
                </button>
              )}
              <button type="button" className="text-gray-400 hover:text-blue-600 transition">
                <Mic size={20} />
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white rounded-full w-10 h-10 flex items-center justify-center hover:bg-blue-700 transition shadow-md"
              >
                <Search size={20} />
              </button>
            </div>
            <div className="flex items-center gap-3 px-4 py-3 bg-gray-50 rounded-xl border border-gray-200">
              <MapPin className="text-blue-600" size={18} />
              <span className="text-sm font-semibold text-gray-900">{site.areaLabel}</span>
              <ChevronDown className="text-gray-400" size={16} />
            </div>
            <button
              type="button"
              className="flex items-center gap-2 px-5 py-3 bg-white rounded-xl border border-gray-200 hover:border-blue-600 hover:text-blue-600 transition font-semibold text-sm whitespace-nowrap text-gray-700"
            >
              <MapPin size={18} />
              <span>Map View</span>
            </button>
          </form>
        </section>
      </div>

      {/* Featured Banner - Enhanced */}
      <div className="mt-6 px-4">
        <div className="max-w-[1440px] mx-auto rounded-2xl overflow-hidden shadow-lg relative group cursor-pointer">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80"
            alt="Featured Projects"
            className="w-full h-[100px] md:h-[120px] object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#06347e]/80 to-transparent flex items-center px-6 md:px-10">
            <div className="text-white">
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-[#d71318] text-[10px] font-bold px-2 py-1 rounded-full">FEATURED</span>
                <span className="text-xs font-medium opacity-90">Limited Time Offer</span>
              </div>
              <h3 className="text-lg md:text-2xl font-black">
                Premium Projects in {site.areaLabel}
              </h3>
              <p className="text-xs md:text-sm font-medium opacity-90 mt-1">
                Get exclusive deals on top-rated properties
              </p>
            </div>
            <button className="ml-auto bg-white text-[#06347e] px-5 py-2 rounded-full font-bold text-sm hover:bg-gray-100 transition shadow-md">
              Explore Now →
            </button>
          </div>
        </div>
      </div>

      {/* Recommended */}
      <section id="recommended" className="recommended section-container py-14">
        <div className="section-heading max-w-[1440px] mx-auto px-4">
          <h1 className="text-[38px] font-extrabold tracking-[-1px] text-gray-800">
            <span className="text-gray-600">{site.name.toUpperCase()}</span> RECOMMENDED
          </h1>
          <div className="red-line h-1 w-16 bg-[#d71318] mt-2"></div>
          <p className="mt-2 text-gray-600">Discover premium properties handpicked for luxury living and exceptional investment returns</p>
        </div>
        <div className="recommended-grid max-w-[1440px] mx-auto px-4 mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.loading ? (
            Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded bg-gray-200" />)
          ) : (
            featured.items.slice(0, 8).map((p, i) => (
              <article key={p.slug || i} className="recommended-card">
                <div className="property-photo h-[260px] overflow-hidden rounded-t-lg">
                  {p.main_image ? (
                    <img src={p.main_image} alt={p.project_name || ""} className="w-full h-full object-cover" />
                  ) : null}
                </div>
                <div className="p-4 border border-t-0 border-gray-200 rounded-b-lg">
                  <p className="text-sm font-bold text-[#06347e]">{p.project_name || p.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{[p.locality || p.sector, p.corridor].filter(Boolean).join(" · ")}</p>
                  <p className="text-lg font-bold text-[#d71318] mt-2">{p.price_range || p.asking_price || "View details"}</p>
                </div>
              </article>
            ))
          )}
        </div>
      </section>

      {/* Trending */}
      <section id="trending" className="trending section-container py-14">
        <div className="trending-main max-w-[1440px] mx-auto px-4">
          <div className="trending-heading flex items-end justify-between mb-8">
            <h2 className="text-[28px] font-extrabold text-gray-800">TRENDING PROJECTS IN {site.areaLabel.toUpperCase()}</h2>
            <a href="/projects/" className="text-gray-800 font-bold hover:underline">View All</a>
          </div>
          <div className="trending-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {trending.loading ? (
              Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded bg-gray-200" />)
            ) : (
              trending.items.slice(0, 8).map((p, i) => (
                <article key={p.slug || i} className="trending-card">
                  <div className="trend-photo h-[220px] overflow-hidden rounded-t-lg">
                    {p.main_image ? (
                      <img src={p.main_image} alt={p.project_name || ""} className="w-full h-full object-cover" />
                    ) : null}
                  </div>
                  <div className="trend-content p-4 border border-t-0 border-gray-200 rounded-b-lg">
                    <p className="text-sm font-bold text-[#06347e]">{p.project_name || p.title}</p>
                    <p className="text-xs text-gray-500 mt-1">{[p.locality || p.sector, p.corridor].filter(Boolean).join(" · ")}</p>
                    <p className="text-lg font-bold text-[#d71318] mt-2">{p.price_range || p.asking_price || "View details"}</p>
                  </div>
                </article>
              ))
            )}
          </div>
        </div>
      </section>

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
