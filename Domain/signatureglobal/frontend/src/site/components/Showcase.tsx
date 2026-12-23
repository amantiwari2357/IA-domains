"use client";

import Image from "next/image";
import Link from "next/link";
import { triggerEnquiryModal } from "@/site/components/EnquiryModal";

import { useState, useEffect } from "react";
import { DOMAIN_SLUG } from "@/site/api/env";

function isFeatured(p: any): boolean {
  if (!p) return false;
  return (
    p.is_featured === true ||
    p.is_featured === "true" ||
    p.is_featured === 1 ||
    p.featured === true ||
    p.featured === "true" ||
    p.featured === 1 ||
    p.featured_property === true ||
    p.featured_property === "true" ||
    p.featured_property === 1
  );
}

export default function Showcase({
  initialProjects,
}: {
  initialProjects?: any[];
}) {
  const [projectsList, setProjectsList] = useState<any[]>(() => {
    if (!Array.isArray(initialProjects) || initialProjects.length === 0) return [];
    return initialProjects.filter(isFeatured);
  });

  useEffect(() => {
    if (Array.isArray(initialProjects) && initialProjects.length > 0) {
      const featured = initialProjects.filter(isFeatured);
      setProjectsList(featured);
      return;
    }
    const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000")
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");
    fetch(`${base}/api/v1/public/domains/${DOMAIN_SLUG}/`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const rawList = Array.isArray(data?.results)
          ? data.results
          : Array.isArray(data)
          ? data
          : [];
        const featuredIds = Array.isArray(data?.featured_project_ids)
          ? new Set(data.featured_project_ids.map(Number))
          : null;
        const featured = rawList.filter(
          (p: any) => isFeatured(p) || (featuredIds && featuredIds.has(Number(p.id))),
        );
        setProjectsList(featured);
      })
      .catch(() => {});
  }, [initialProjects]);

  const formatLoc = (p: any) => {
    const parts = [p.sector_name || p.sector, p.locality, p.city_name || p.city].filter(Boolean);
    if (parts.length > 0) {
      const unique = parts.filter((v, i, a) => a.indexOf(v) === i);
      return unique.join(", ");
    }
    return p.location || "Gurugram";
  };

  const formatPrice = (p: any) => {
    let raw = p.price_range || p.asking_price || "";
    if (typeof raw === "string" && raw.trim()) {
      let str = raw.trim();
      if (/on[_ ]request/i.test(str)) return "Price On Request";
      str = str.replace(/^\?+\s*/, "₹ ").replace(/\s*\?\s*/g, " ₹ ");
      if (!str.includes("₹")) str = `₹ ${str}`;
      return str;
    }
    return "Price On Request";
  };

  const cards = projectsList;

  if (cards.length === 0) {
    return null;
  }

  return (
    <section className="relative bg-[#3d9647] text-white pt-8 sm:pt-10 lg:pt-12 pb-3 sm:pb-4 lg:pb-5 overflow-hidden select-none luxury-container">
      {/* Decorative concentric background line art */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="720" cy="400" r="280" stroke="white" strokeWidth="1.5" />
          <circle cx="720" cy="400" r="420" stroke="white" strokeWidth="1.2" />
          <circle cx="720" cy="400" r="580" stroke="white" strokeWidth="1" />
          <circle cx="720" cy="400" r="740" stroke="white" strokeWidth="0.8" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Heading */}
        <div className="text-center mb-8 sm:mb-10 lg:mb-12 px-4">
          <h2
            className="text-2xl sm:text-4xl lg:text-5xl font-serif font-normal tracking-tight text-white"
            style={{
              fontFamily: "var(--font-austin), var(--font-playfair), Georgia, serif",
              margin: 0,
            }}
          >
            The Signature Collection
          </h2>
        </div>

        {/* Grid: 3 cards per row on desktop, horizontal scrollable on mobile */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex overflow-x-auto pb-4 gap-4 sm:gap-7 snap-x snap-mandatory sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible scrollbar-none -mr-4 pr-4 sm:mr-0 sm:pr-0">
            {cards.map((p, i) => {
              return (
                <div
                  key={p.id || p.slug || i}
                  className="w-[78vw] xs:w-[75vw] sm:w-auto max-w-[320px] sm:max-w-none snap-start shrink-0 sm:shrink flex flex-col group"
                >
                  <Link
                    href={`/${p.slug}`}
                    className="relative block overflow-hidden rounded-2xl shadow-lg border border-white/10 w-full aspect-[16/10] min-h-[200px] sm:min-h-[280px]"
                  >
                    <Image
                      src={p.main_image || p.banner_image || "/images/placeholder.jpg"}
                      alt={p.title || p.name || "Project"}
                      fill
                      unoptimized
                      className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                  </Link>

                  {/* Luxury Caption Below Image */}
                  <div className="mt-2.5 bg-black/20 backdrop-blur-md border border-white/20 rounded-xl px-3.5 py-2.5 sm:px-4 sm:py-3 text-white transition-all duration-300 hover:border-[#acd58c]/50 hover:bg-black/30 shadow-md">
                    {/* Project Title */}
                    <Link href={`/${p.slug}`} className="block group/title">
                      <h3
                        className="text-sm sm:text-base font-bold uppercase tracking-tight text-white group-hover/title:text-[#acd58c] transition-colors duration-200 line-clamp-1"
                        style={{ fontFamily: "var(--font-TerminaDemi, inherit)" }}
                      >
                        {p.title || p.name}
                      </h3>
                    </Link>

                    {/* Info Specs Row: Location */}
                    <div className="mt-1.5 flex items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-white/90 min-w-0">
                        <svg className="w-3.5 h-3.5 text-[#acd58c] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="font-medium text-[11px] sm:text-xs truncate">{formatLoc(p)}</span>
                      </div>
                    </div>

                    {/* Info Specs Row: Price + RERA on left (BHK removed) */}
                    <div className="mt-2 pt-2 border-t border-white/10 flex items-center justify-between gap-2">
                      <div className="flex flex-col min-w-0 pr-1">
                        <div className="font-bold text-white text-xs sm:text-sm shrink-0 whitespace-nowrap">
                          {formatPrice(p) || "Price on Request"}
                        </div>
                        {(p.rera_registration_no || p.rera_number || p.rera_no || p.rera) && (
                          <div
                            className="text-[9px] sm:text-[10px] text-white/80 font-medium truncate max-w-[150px] sm:max-w-[220px]"
                            title={`RERA: ${p.rera_registration_no || p.rera_number || p.rera_no || p.rera}`}
                          >
                            RERA: {p.rera_registration_no || p.rera_number || p.rera_no || p.rera}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
