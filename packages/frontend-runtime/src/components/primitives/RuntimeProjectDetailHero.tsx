"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { MapPinIcon, ShieldCheckIcon, PhoneIcon } from "../icons";

export interface RuntimeProjectDetailHeroProps {
  variant?: "editorial-hero" | "corporate-hero";
  project?: {
    title?: string;
    address?: string;
    asking_price?: string;
    configuration?: string;
    possession_status?: string;
    rera_id?: string;
    main_image?: string;
  };
}

export function RuntimeProjectDetailHero({
  variant = "editorial-hero",
  project: propProject,
}: RuntimeProjectDetailHeroProps) {
  const { domain, projects, dispatchAction } = useDomainRuntime();
  const project = propProject || (projects && projects[0]) || {
    title: `${domain.name} Sky Residences`,
    address: "Prime Golf Course Corridor, Sector 65",
    asking_price: "₹ 4.85 Cr Onwards",
    configuration: "3 & 4 BHK Ultra-Luxury",
    possession_status: "Under Construction",
    rera_id: "RC/REP/HARERA/GGM/789/521/2024",
    main_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop",
  };

  const isEditorial = variant === "editorial-hero";

  return (
    <section className="relative min-h-[500px] sm:min-h-[600px] flex items-end text-white overflow-hidden">
      {/* Background Hero Image */}
      <img
        src={project.main_image || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop"}
        alt={project.title || "Project Overview"}
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/30 pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-12 py-16 sm:py-24 space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            isEditorial ? "bg-[#c9a227] text-black" : "bg-blue-600 text-white"
          }`}>
            {project.possession_status || "Featured Development"}
          </span>
          <span className="text-white/60 text-xs flex items-center gap-1">
            <ShieldCheckIcon className="size-3.5 text-emerald-400" />
            <span>RERA: {project.rera_id || "Registered"}</span>
          </span>
        </div>

        <div className="space-y-3">
          <h1 className={`text-3xl sm:text-5xl lg:text-6xl font-light ${
            isEditorial ? "font-serif text-white" : "font-sans font-bold text-white tracking-tight"
          }`}>
            {project.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/80">
            <span className="flex items-center gap-1.5">
              <MapPinIcon className="size-4 text-[var(--theme-accent,#c9a227)]" />
              <span>{project.address}</span>
            </span>
            <span className="text-white/40">•</span>
            <span className="font-medium text-white">{project.configuration}</span>
          </div>
        </div>

        {/* Pricing & Call to Actions */}
        <div className="flex flex-wrap items-center justify-between gap-6 pt-4 border-t border-white/20">
          <div>
            <span className="text-[10px] uppercase tracking-wider text-white/60 block">Price Guide</span>
            <span className={`text-2xl sm:text-3xl font-semibold ${
              isEditorial ? "text-[var(--theme-accent,#c9a227)] font-serif" : "text-blue-400 font-sans"
            }`}>
              {project.asking_price || "Price on Request"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              onClick={() => dispatchAction({ type: "open-inquiry" })}
              className={`px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider transition ${
                isEditorial
                  ? "bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-90 shadow-xl"
                  : "bg-blue-600 hover:bg-blue-500 text-white shadow-xl"
              }`}
            >
              Request Floor Plans & Pricing
            </button>
            <a
              href={`tel:${domain.contact?.phone || "+919999900000"}`}
              className="px-5 py-3 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-white transition flex items-center gap-1.5"
            >
              <PhoneIcon className="size-3.5" />
              <span>Direct Call</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
