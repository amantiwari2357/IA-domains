"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useMemo, useState, useEffect } from "react";
import { DOMAIN_SLUG } from "@/site/api/env";
import { triggerEnquiryModal } from "@/site/components/EnquiryModal";
import ProjectsFilterBar from "./ProjectsFilterBar";
import FeaturedProjectBanner from "./FeaturedProjectBanner";

interface ProjectItem {
  id: string;
  name: string;
  developer: string;
  city: string;
  locality: string;
  sector?: string;
  rera?: string;
  address?: string;
  priceRange?: string;
  corridor?: string;
  typology: string;
  possession: string;
  projectType: string;
  image: string;
  isFeatured?: boolean;
  isAd?: boolean;
}

function getProjectPriceRange(p: any): string {
  if (!p) return "Price on Request";

  // 1. Direct price_range string from Workspace
  if (p.price_range != null && String(p.price_range).trim()) {
    let pr = String(p.price_range).trim();
    if (/on[_ ]request/i.test(pr)) return "Price on Request";
    pr = pr.replace(/^\?+\s*/, "₹ ").replace(/\s*\?\s*/g, " ₹ ");
    if (!pr.includes("₹") && !pr.toLowerCase().includes("rs")) {
      pr = `₹ ${pr}`;
    }
    return pr;
  }

  // 2. price_range_min / price_range_max
  if (p.price_range_min || p.price_range_max) {
    const min = p.price_range_min ? (String(p.price_range_min).includes("₹") ? p.price_range_min : `₹ ${p.price_range_min}`) : "";
    const max = p.price_range_max ? (String(p.price_range_max).includes("₹") ? p.price_range_max : `₹ ${p.price_range_max}`) : "";
    if (min && max) return `${min} - ${max}`;
    if (min) return `${min} Onwards`;
    if (max) return `Up to ${max}`;
  }

  // 3. pricing object or string from Workspace
  if (p.pricing != null) {
    if (typeof p.pricing === "string" && p.pricing.trim()) {
      let pr = p.pricing.trim();
      if (!pr.includes("₹") && !pr.toLowerCase().includes("rs")) pr = `₹ ${pr}`;
      return pr;
    }
    if (typeof p.pricing === "object") {
      const obj = Array.isArray(p.pricing) ? p.pricing[0] : p.pricing;
      if (obj) {
        const val = obj.price_range || obj.range || obj.display || obj.asking_price || obj.price;
        if (val != null && String(val).trim()) {
          let pr = String(val).trim();
          if (!pr.includes("₹") && !pr.toLowerCase().includes("rs")) pr = `₹ ${pr}`;
          return pr;
        }
      }
    }
  }

  // 4. asking_price / starting_price / price
  const candidate = p.starting_price || p.asking_price || p.price;
  if (candidate != null && String(candidate).trim()) {
    let str = String(candidate).trim();
    if (/on[_ ]request/i.test(str)) return "Price on Request";
    const num = Number(str.replace(/[,₹]/g, "").trim());
    if (!isNaN(num) && num > 0) {
      if (num >= 10000000) {
        str = `${(num / 10000000).toFixed(2)} Cr`;
      } else if (num >= 100000) {
        str = `${(num / 100000).toFixed(2)} Lac`;
      }
    }
    if (!str.includes("₹") && !str.toLowerCase().includes("rs")) str = `₹ ${str}`;
    return str;
  }

  return "Price on Request";
}

export default function ProjectsPageClient({
  initialProjects,
}: {
  initialProjects?: any[];
}) {
  const searchParams = useSearchParams();
  const searchFromUrl = searchParams?.get("search") || "";

  const [rawProjects, setRawProjects] = useState<any[]>(
    Array.isArray(initialProjects) && initialProjects.length > 0 ? initialProjects : []
  );

  useEffect(() => {
    if (Array.isArray(initialProjects) && initialProjects.length > 0) {
      setRawProjects(initialProjects);
      return;
    }
    const base = (
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
    )
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");
    fetch(`${base}/api/v1/public/domains/${DOMAIN_SLUG}/`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.results) && data.results.length > 0) {
          setRawProjects(data.results);
        }
      })
      .catch(() => {});
  }, [initialProjects]);

  const projectsList: ProjectItem[] = useMemo(() => {
    if (!rawProjects || rawProjects.length === 0) {
      return [];
    }
    return rawProjects.map((p, idx) => {
      const sector = (p.sector_name || p.sector || "").trim();
      const rawLocality = (p.locality || p.corridor_name || p.corridor || "").trim();
      const locality = rawLocality || (sector ? sector : "Gurugram");
      const rera = (p.rera_registration_no || p.rera_number || p.rera_no || p.rera || "").trim();

      const addressParts = [
        rawLocality,
        sector,
        p.city_name || p.city || "Gurugram",
      ]
        .filter(Boolean)
        .filter((val, i, arr) => arr.indexOf(val) === i);
      const address = addressParts.join(", ") || p.address || p.location || "Gurugram";

      const typology =
        p.typology ||
        p.property_subtype_name ||
        p.property_subtype ||
        p.project_type_name ||
        "Luxury Apartments";

      const possession =
        p.possession ||
        p.possession_date ||
        p.project_status_name ||
        "Ready to Move";

      return {
        id: p.slug || String(p.id),
        name: p.name || p.title || "Signature Global Project",
        developer: p.builder_name || "Signature Global",
        city: (p.city_name || p.city || "Gurugram").trim(),
        locality: locality.trim(),
        sector: sector || undefined,
        rera: rera || undefined,
        address,
        priceRange: getProjectPriceRange(p),
        corridor: p.corridor_name || p.corridor || "",
        typology: typology.trim(),
        possession: possession.trim(),
        projectType: (p.project_type_name || p.project_type || "Residential").trim(),
        image: p.main_image || p.banner_image || p.image || "/images/signature/hero-golf.jpg",
        isFeatured: Boolean(p.is_featured || idx === 0),
        isAd: Boolean(p.is_ad || p.is_landing_page),
      };
    });
  }, [rawProjects]);

  const typeFromUrl = searchParams?.get("type") || "";
  const cityFromUrl = searchParams?.get("city") || "";
  const localityFromUrl = searchParams?.get("locality") || "";
  const sectorFromUrl = searchParams?.get("sector") || "";
  const typologyFromUrl = searchParams?.get("typology") || "";
  const possessionFromUrl = searchParams?.get("possession") || "";

  const [cityFilter, setCityFilter] = useState(cityFromUrl || "all");
  const [localityFilter, setLocalityFilter] = useState(localityFromUrl || "all");
  const [sectorFilter, setSectorFilter] = useState(sectorFromUrl || "all");
  const [typologyFilter, setTypologyFilter] = useState(typologyFromUrl || "all");
  const [possessionFilter, setPossessionFilter] = useState(possessionFromUrl || "all");

  useEffect(() => {
    if (cityFromUrl) setCityFilter(cityFromUrl);
    if (localityFromUrl) setLocalityFilter(localityFromUrl);
    if (sectorFromUrl) setSectorFilter(sectorFromUrl);
    if (typologyFromUrl) setTypologyFilter(typologyFromUrl);
    if (possessionFromUrl) setPossessionFilter(possessionFromUrl);
  }, [cityFromUrl, localityFromUrl, sectorFromUrl, typologyFromUrl, possessionFromUrl]);

  const cities = useMemo(() => {
    return Array.from(new Set(projectsList.map((p) => p.city).filter(Boolean)));
  }, [projectsList]);

  const localities = useMemo(() => {
    return Array.from(new Set(projectsList.map((p) => p.locality).filter(Boolean)));
  }, [projectsList]);

  const sectors = useMemo(() => {
    return Array.from(new Set(projectsList.map((p) => p.sector).filter(Boolean) as string[]));
  }, [projectsList]);

  const typologies = useMemo(() => {
    return Array.from(new Set(projectsList.map((p) => p.typology).filter(Boolean)));
  }, [projectsList]);

  const possessions = useMemo(() => {
    return Array.from(new Set(projectsList.map((p) => p.possession).filter(Boolean)));
  }, [projectsList]);

  const filteredProjects = useMemo(() => {
    return projectsList.filter((item) => {
      if (searchFromUrl) {
        const query = decodeURIComponent(searchFromUrl).replace(/\+/g, " ").trim().toLowerCase();
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesLoc = item.locality.toLowerCase().includes(query);
        const matchesSec = (item.sector || "").toLowerCase().includes(query);
        const matchesCity = item.city.toLowerCase().includes(query);
        const matchesCorridor = (item.corridor || "").toLowerCase().includes(query);
        const matchesTypology = item.typology.toLowerCase().includes(query);
        if (!matchesName && !matchesLoc && !matchesSec && !matchesCity && !matchesCorridor && !matchesTypology) return false;
      }
      if (typeFromUrl) {
        const t = typeFromUrl.toLowerCase();
        const matchesType = ((item as any).projectType || "").toLowerCase().includes(t);
        const matchesSub = item.typology.toLowerCase().includes(t);
        if (!matchesType && !matchesSub) return false;
      }
      if (cityFilter !== "all") {
        const c = item.city.toLowerCase();
        const f = cityFilter.toLowerCase();
        if (c !== f && !c.includes(f) && !f.includes(c)) return false;
      }
      if (localityFilter !== "all") {
        const l = item.locality.toLowerCase();
        const f = localityFilter.toLowerCase();
        if (l !== f && !l.includes(f) && !f.includes(l)) return false;
      }
      if (sectorFilter !== "all") {
        const s = (item.sector || "").toLowerCase();
        const f = sectorFilter.toLowerCase();
        if (s !== f && !s.includes(f) && !f.includes(s)) return false;
      }
      if (typologyFilter !== "all") {
        const t = item.typology.toLowerCase();
        const f = typologyFilter.toLowerCase();
        if (t !== f && !t.includes(f) && !f.includes(t)) return false;
      }
      if (possessionFilter !== "all") {
        const p = item.possession.toLowerCase();
        const f = possessionFilter.toLowerCase();
        if (p !== f && !p.includes(f) && !f.includes(p)) return false;
      }
      return true;
    });
  }, [projectsList, searchFromUrl, typeFromUrl, cityFilter, localityFilter, sectorFilter, typologyFilter, possessionFilter]);

  // ONLY the single project marked with "Ads" in Workspace (isAd) appears in this banner!
  // If no project is marked with "Ads", the banner will not show.
  const bannerProject =
    filteredProjects.find((p) => p.isAd) ||
    projectsList.find((p) => p.isAd);

  // If an ad project is active, exclude it from the grid below to avoid duplicate display
  const gridProjects = bannerProject
    ? filteredProjects.filter((p) => p.id !== bannerProject.id)
    : filteredProjects;

  function handleReset() {
    setCityFilter("all");
    setLocalityFilter("all");
    setSectorFilter("all");
    setTypologyFilter("all");
    setPossessionFilter("all");
    if (typeof window !== "undefined" && window.location.search) {
      window.history.pushState({}, "", "/projects");
    }
  }

  return (
    <div className="our-project-container bg-white min-h-screen text-gray-900 pb-20 select-none">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10 pt-6 sm:pt-8">
        {/* 1. Dynamic Filter Bar (Extracted Component) */}
        <ProjectsFilterBar
          cityFilter={cityFilter}
          setCityFilter={setCityFilter}
          localityFilter={localityFilter}
          setLocalityFilter={setLocalityFilter}
          sectorFilter={sectorFilter}
          setSectorFilter={setSectorFilter}
          typologyFilter={typologyFilter}
          setTypologyFilter={setTypologyFilter}
          possessionFilter={possessionFilter}
          setPossessionFilter={setPossessionFilter}
          cities={cities}
          localities={localities}
          sectors={sectors}
          typologies={typologies}
          possessions={possessions}
          onReset={handleReset}
        />

        {/* 2. Heading */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#23753b] tracking-tight uppercase font-sans">
            OUR PROJECTS
          </h1>
        </div>

        {/* 3. Featured / Ad Project Banner (Extracted Component) */}
        {bannerProject && <FeaturedProjectBanner project={bannerProject} />}

        {/* 4. 3-Column Project Grid */}
        {gridProjects.length === 0 ? (
          <div className="py-16 px-6 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
            <p className="text-gray-600 text-base font-semibold mb-2">No projects found matching the selected filters.</p>
            <p className="text-gray-400 text-xs mb-5">Try adjusting your filter options or click reset to view all available projects.</p>
            <button
              type="button"
              onClick={handleReset}
              className="px-6 py-2.5 rounded-lg bg-[#23753b] hover:bg-[#1b5e2f] text-white font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-6 lg:gap-8">
            {gridProjects.map((project) => (
            <Link
              key={project.id}
              href={`/${project.id}`}
              className="group rounded-md overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 bg-white cursor-pointer transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Image Box */}
              <div className="relative w-full aspect-[4/3.8] bg-gray-100 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>

              {/* Bottom Info Bar */}
              <div className="p-2.5 sm:p-5 bg-white group-hover:bg-[#23753b] transition-colors duration-300 text-left flex flex-col justify-between flex-1">
                <div>
                  <h3 className="text-xs sm:text-base font-bold text-gray-900 group-hover:text-white transition-colors duration-300 line-clamp-1 mb-1 sm:mb-1.5">
                    {project.name}
                  </h3>
                  {project.address && (
                    <p className="text-[10px] sm:text-xs text-gray-500 group-hover:text-white/90 transition-colors duration-300 flex items-center gap-1 sm:gap-1.5 line-clamp-1 mb-1.5 sm:mb-3">
                      <svg className="w-3.5 h-3.5 shrink-0 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>{project.address}</span>
                    </p>
                  )}
                </div>

                <div className="pt-2 sm:pt-2.5 border-t border-gray-100 group-hover:border-white/20 flex items-center justify-between gap-2 transition-colors mt-auto">
                  <div className="flex flex-col min-w-0 pr-1">
                    <div className="text-[11px] sm:text-sm font-extrabold text-[#1c6b34] group-hover:text-white transition-colors truncate">
                      {project.priceRange}
                    </div>
                    {project.rera && (
                      <div
                        className="text-[9px] sm:text-[10px] text-gray-500 group-hover:text-white/80 transition-colors mt-0.5 font-medium truncate max-w-[130px] sm:max-w-[200px]"
                        title={`RERA: ${project.rera}`}
                      >
                        RERA: {project.rera}
                      </div>
                    )}
                  </div>

                  {/* Desktop Action Buttons: WhatsApp + Enquire (Larger, prominent) */}
                  <div className="hidden sm:flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(
                          `https://wa.me/918059912000?text=${encodeURIComponent(
                            `Hi, I am interested in ${project.name}`
                          )}`,
                          "_blank"
                        );
                      }}
                      className="p-2 sm:p-2.5 bg-[#25D366] text-white hover:bg-[#20bd5a] rounded-lg shadow-md hover:scale-105 transition-all flex items-center justify-center cursor-pointer"
                      title="Chat on WhatsApp"
                      aria-label="WhatsApp"
                    >
                      <svg className="w-4 h-4 sm:w-4.5 sm:h-4.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.34C9.35 7.34 9.07 7.41 8.83 7.67C8.59 7.93 7.91 8.57 7.91 9.87C7.91 11.17 8.86 12.43 9 12.61C9.14 12.79 10.87 15.46 13.53 16.61C14.16 16.88 14.66 17.05 15.04 17.17C15.68 17.37 16.26 17.34 16.72 17.27C17.24 17.19 18.31 16.62 18.54 15.98C18.76 15.34 18.76 14.79 18.7 14.68C18.63 14.57 18.45 14.5 18.17 14.36C17.89 14.22 16.55 13.56 16.3 13.47C16.05 13.38 15.86 13.33 15.68 13.61C15.5 13.89 14.99 14.5 14.83 14.68C14.68 14.86 14.53 14.88 14.25 14.74C13.97 14.6 12.79 14.21 11.4 12.97C10.32 12.01 9.58 10.82 9.44 10.54C9.3 10.26 9.43 10.11 9.57 9.97C9.7 9.84 9.86 9.62 10 9.45C10.14 9.28 10.19 9.14 10.28 8.96C10.37 8.78 10.33 8.62 10.26 8.48C10.19 8.34 9.63 6.99 9.53 6.75C9.43 6.51 9.33 6.55 9.19 6.54L8.76 6.54C8.58 6.54 8.28 6.61 8.04 6.87L9.53 7.34Z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        triggerEnquiryModal({
                          propertyId: project.id,
                          propertyName: project.name,
                          title: `Enquire About ${project.name}`,
                        });
                      }}
                      className="px-3.5 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold rounded-lg bg-gray-900 text-white group-hover:bg-white group-hover:text-[#1c6b34] hover:opacity-90 transition-all shadow-md cursor-pointer"
                    >
                      Enquire
                    </button>
                  </div>

                  {/* Mobile Action Buttons: Call + WhatsApp (No Enquire button on mobile) */}
                  <div className="flex sm:hidden items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.location.href = "tel:+918059912000";
                      }}
                      className="p-1.5 bg-[#1c6b34] text-white group-hover:bg-white group-hover:text-[#1c6b34] rounded-md shadow-xs transition-colors flex items-center justify-center cursor-pointer"
                      title="Call Now"
                      aria-label="Call"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        window.open(
                          `https://wa.me/918059912000?text=${encodeURIComponent(
                            `Hi, I am interested in ${project.name}`
                          )}`,
                          "_blank"
                        );
                      }}
                      className="p-1.5 bg-[#25D366] text-white rounded-md shadow-xs flex items-center justify-center cursor-pointer"
                      title="Chat on WhatsApp"
                      aria-label="WhatsApp"
                    >
                      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2M12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.58 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 15 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67M9.53 7.34C9.35 7.34 9.07 7.41 8.83 7.67C8.59 7.93 7.91 8.57 7.91 9.87C7.91 11.17 8.86 12.43 9 12.61C9.14 12.79 10.87 15.46 13.53 16.61C14.16 16.88 14.66 17.05 15.04 17.17C15.68 17.37 16.26 17.34 16.72 17.27C17.24 17.19 18.31 16.62 18.54 15.98C18.76 15.34 18.76 14.79 18.7 14.68C18.63 14.57 18.45 14.5 18.17 14.36C17.89 14.22 16.55 13.56 16.3 13.47C16.05 13.38 15.86 13.33 15.68 13.61C15.5 13.89 14.99 14.5 14.83 14.68C14.68 14.86 14.53 14.88 14.25 14.74C13.97 14.6 12.79 14.21 11.4 12.97C10.32 12.01 9.58 10.82 9.44 10.54C9.3 10.26 9.43 10.11 9.57 9.97C9.7 9.84 9.86 9.62 10 9.45C10.14 9.28 10.19 9.14 10.28 8.96C10.37 8.78 10.33 8.62 10.26 8.48C10.19 8.34 9.63 6.99 9.53 6.75C9.43 6.51 9.33 6.55 9.19 6.54L8.76 6.54C8.58 6.54 8.28 6.61 8.04 6.87L9.53 7.34Z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          ))}
          </div>
        )}
      </div>
    </div>
  );
}
