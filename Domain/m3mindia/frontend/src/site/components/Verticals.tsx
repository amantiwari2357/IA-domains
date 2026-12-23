"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { m3mImages } from "@/site/lib/m3m-images";

const verticals = [
  {
    title: "Residential",
    tagline: "Luxury Living",
    description: "Iconic apartments, ultra-luxury penthouses, and bespoke villas crafted for modern families.",
    image: m3mImages.verticals.residential,
    href: "/projects?type=residential",
    subtypes: [
      { label: "Luxury Apartments", href: "/projects?type=residential&subtype=apartments" },
      { label: "Penthouses & Sky Villas", href: "/projects?type=residential&subtype=penthouses" },
      { label: "Independent Floors", href: "/projects?type=residential&subtype=independent_floors" },
      { label: "Luxury Villas", href: "/projects?type=residential&subtype=villas" },
      { label: "Branded Residences", href: "/projects?type=residential&subtype=branded_residences" },
    ],
  },
  {
    title: "Retail & Commercial",
    tagline: "Prime Destinations",
    description: "High-street retail, experiential dining, and entertainment spaces where brands connect with millions.",
    image: m3mImages.verticals.retail,
    href: "/projects?type=commercial",
    subtypes: [
      { label: "High-Street Retail", href: "/projects?type=commercial&subtype=retail" },
      { label: "SCO Commercial Plots", href: "/projects?type=commercial&subtype=sco_plots" },
      { label: "Food Court & Dining", href: "/projects?type=commercial&subtype=food_court" },
      { label: "Multiplex & Leisure", href: "/projects?type=commercial&subtype=multiplex" },
    ],
  },
  {
    title: "Office Spaces",
    tagline: "Corporate Hubs",
    description: "World-class Grade-A corporate towers and smart commercial suites that inspire success.",
    image: m3mImages.verticals.office,
    href: "/projects?type=commercial&subtype=office_spaces",
    subtypes: [
      { label: "Grade-A Towers", href: "/projects?type=commercial&subtype=office_spaces" },
      { label: "Commercial Suites", href: "/projects?type=commercial&subtype=office_spaces" },
    ],
  },
  {
    title: "Serviced Apartments",
    tagline: "Global Hospitality",
    description: "Fully-serviced luxury apartments and suites for modern lifestyles and high rental yields.",
    image: m3mImages.verticals.serviceApartments,
    href: "/projects?type=residential&subtype=apartments",
    subtypes: [
      { label: "Luxury Suites", href: "/projects?type=residential&subtype=apartments" },
      { label: "Branded Residences", href: "/projects?type=residential&subtype=branded_residences" },
      { label: "Penthouses", href: "/projects?type=residential&subtype=penthouses" },
    ],
  },
  {
    title: "SCO Commercial Plots",
    tagline: "Shop-Cum-Office",
    description: "Freehold commercial land plots with 100% ground coverage and multi-story build flexibility.",
    image: m3mImages.verticals.leasing,
    href: "/projects?type=commercial&subtype=sco_plots",
    subtypes: [
      { label: "SCO Commercial Plots", href: "/projects?type=commercial&subtype=sco_plots" },
      { label: "High-Street Retail", href: "/projects?type=commercial&subtype=retail" },
      { label: "Commercial Office", href: "/projects?type=commercial&subtype=office_spaces" },
    ],
  },
];

export default function Verticals() {
  const [active, setActive] = useState(0);

  return (
    <section data-track-section="crafting_excellence_verticals" className="py-14 sm:py-20 lg:py-28 bg-[#0a0310] font-euclid text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] text-[#E8C547] uppercase block mb-2">
            Diverse Portfolio
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium tracking-tight">
            Crafting Excellence Across Verticals
          </h2>
          <p className="text-white/50 text-xs sm:text-sm mt-3 max-w-xl mx-auto">
            Explore our developments by property type and discover exclusive subtypes engineered for lifestyle and wealth creation.
          </p>
        </div>

        {/* Desktop / tablet accordion */}
        <div className="hidden md:flex h-[520px] lg:h-[580px] gap-2 lg:gap-3">
          {verticals.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={item.title}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(index);
                  }
                }}
                aria-pressed={isActive}
                className={`relative overflow-hidden rounded-2xl text-left cursor-pointer outline-none transition-[flex] duration-500 ease-out border ${
                  isActive
                    ? "flex-[3.5] border-[#E8C547]/40 shadow-2xl shadow-black/80"
                    : "flex-[0.8] border-white/10 hover:border-white/25"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-0 z-0"
                  aria-label={`Navigate to ${item.title} projects`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className={`object-cover transition-[filter,transform] duration-500 ${
                      isActive ? "grayscale-0 scale-100" : "grayscale scale-105"
                    }`}
                    sizes={isActive ? "45vw" : "15vw"}
                    priority={index === 0}
                  />
                </Link>
                <div
                  className={`absolute inset-0 transition-colors duration-500 z-10 pointer-events-none ${
                    isActive
                      ? "bg-gradient-to-t from-[#0C0612] via-[#0C0612]/60 to-black/25"
                      : "bg-black/60"
                  }`}
                />

                <div className="absolute inset-0 flex flex-col justify-between p-5 lg:p-7 z-20 pointer-events-none">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-xs lg:text-sm tracking-[0.16em] uppercase text-white font-bold flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${isActive ? "bg-[#E8C547]" : "bg-white/40"}`} />
                      <span>{item.title}</span>
                    </h3>
                    {isActive && (
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#E8C547] bg-[#E8C547]/10 px-2.5 py-0.5 rounded-full border border-[#E8C547]/20">
                        {item.tagline}
                      </span>
                    )}
                  </div>

                  <div
                    className={`transition-all duration-400 ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
                  >
                    <p className="font-sans text-xs lg:text-sm text-white/80 leading-relaxed max-w-md mb-4">
                      {item.description}
                    </p>

                    {/* Subtypes Pills Bar */}
                    <div className="mb-5 pointer-events-auto">
                      <span className="text-[10px] uppercase tracking-wider text-[#E8C547] font-semibold block mb-2">
                        Subtypes in this vertical:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {item.subtypes.map((sub) => (
                          <Link
                            key={sub.label}
                            href={sub.href}
                            onClick={(e) => e.stopPropagation()}
                            className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-[#E8C547] text-white hover:text-[#0C0612] border border-white/15 hover:border-[#E8C547] transition-all backdrop-blur-sm cursor-pointer shadow-sm"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </div>

                    <Link
                      href={item.href}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8C547] to-[#dfb56c] text-[#0C0612] hover:brightness-105 text-xs font-bold tracking-wider uppercase px-5 py-2.5 shadow-lg shadow-[#E8C547]/20 transition-all cursor-pointer pointer-events-auto"
                    >
                      <span>Explore All {item.title}</span>
                      <span aria-hidden>→</span>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile stacked cards */}
        <div className="md:hidden flex flex-col gap-3.5">
          {verticals.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={item.title}
                role="button"
                tabIndex={0}
                onClick={() => setActive(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(index);
                  }
                }}
                className={`relative overflow-hidden rounded-2xl text-left w-full cursor-pointer outline-none transition-[height] duration-400 border ${
                  isActive
                    ? "h-auto border-[#E8C547]/40 shadow-xl"
                    : "h-[92px] border-white/10"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={(e) => e.stopPropagation()}
                  className="absolute inset-0 z-0"
                  aria-label={`Navigate to ${item.title} projects`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className={`object-cover transition-[filter] duration-400 ${
                      isActive ? "grayscale-0" : "grayscale"
                    }`}
                    sizes="100vw"
                  />
                </Link>
                <div
                  className={`absolute inset-0 z-10 pointer-events-none ${
                    isActive
                      ? "bg-gradient-to-t from-[#0C0612] via-[#0C0612]/75 to-black/30"
                      : "bg-black/60"
                  }`}
                />
                <div className="relative z-20 flex flex-col justify-between p-4 min-h-[92px] pointer-events-none">
                  <div className="flex items-center justify-between">
                    <h3 className="font-sans text-xs tracking-[0.16em] uppercase text-white font-bold flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${isActive ? "bg-[#E8C547]" : "bg-white/40"}`} />
                      <span>{item.title}</span>
                    </h3>
                    <span className="text-[10px] uppercase font-bold text-[#E8C547]">
                      {isActive ? "▾" : "▸"}
                    </span>
                  </div>

                  {isActive && (
                    <div className="mt-4 pt-2 pointer-events-auto">
                      <p className="font-sans text-xs text-white/80 leading-relaxed mb-3">
                        {item.description}
                      </p>

                      <div className="mb-4">
                        <span className="text-[10px] uppercase tracking-wider text-[#E8C547] font-semibold block mb-2">
                          Select Subtype:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {item.subtypes.map((sub) => (
                            <Link
                              key={sub.label}
                              href={sub.href}
                              onClick={(e) => e.stopPropagation()}
                              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white/10 hover:bg-[#E8C547] text-white hover:text-[#0C0612] border border-white/15 transition-all cursor-pointer"
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>

                      <Link
                        href={item.href}
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-full bg-[#E8C547] text-[#0C0612] text-xs font-bold tracking-wider uppercase px-4 py-2 transition-all cursor-pointer"
                      >
                        <span>View All {item.title}</span>
                        <span aria-hidden>→</span>
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
