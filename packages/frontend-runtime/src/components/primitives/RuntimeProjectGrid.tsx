"use client";

import React, { useState } from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { RuntimeProjectCard } from "./RuntimeProjectCard";

export interface RuntimeProjectGridProps {
  layout?: "asymmetric-editorial" | "corporate-grid" | "standard-grid";
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  limit?: number;
}

export function RuntimeProjectGrid({
  layout = "asymmetric-editorial",
  title,
  subtitle,
  eyebrow,
  limit = 6,
}: RuntimeProjectGridProps) {
  const { domain, projects } = useDomainRuntime();
  const [filter, setFilter] = useState("all");

  const displayProjects = (projects && projects.length ? projects : [
    {
      id: 1,
      title: `${domain.name} Crown Residences`,
      address: "Prime Avenue, Sector 65",
      asking_price: "4.85 Cr Onwards",
      configuration: "3 & 4 BHK Luxury",
      main_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop",
      property_type: "residential",
    },
    {
      id: 2,
      title: `${domain.name} Sky Suites`,
      address: "Golf Course Extension",
      asking_price: "6.20 Cr Onwards",
      configuration: "4 BHK & Penthouses",
      main_image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=1000&auto=format&fit=crop",
      property_type: "residential",
    },
    {
      id: 3,
      title: `${domain.name} Capital One`,
      address: "CBD Financial Center",
      asking_price: "2.10 Cr Onwards",
      configuration: "Grade A Offices",
      main_image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1000&auto=format&fit=crop",
      property_type: "commercial",
    },
  ]).slice(0, limit);

  const filteredProjects = displayProjects.filter((p) => {
    if (filter === "all") return true;
    return (p.property_type || "residential").toLowerCase().includes(filter);
  });

  const resolvedEyebrow = eyebrow || "Selected Portfolios";
  const resolvedTitle = title || `Landmark Creations by ${domain.name}`;
  const resolvedSubtitle = subtitle || "Handpicked residential and commercial architectural showcases.";

  if (layout === "corporate-grid") {
    return (
      <section id="projects-section" className="py-20 px-6 lg:px-12 bg-[#060913] text-white">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Header & Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-blue-400">
                {resolvedEyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold font-sans tracking-tight text-white">
                {resolvedTitle}
              </h2>
              <p className="text-xs text-slate-400 max-w-xl">
                {resolvedSubtitle}
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 p-1.5 rounded-xl bg-white/5 border border-white/10 self-start md:self-auto">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${filter === "all" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                All Developments
              </button>
              <button
                onClick={() => setFilter("residential")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${filter === "residential" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                Residential
              </button>
              <button
                onClick={() => setFilter("commercial")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition ${filter === "commercial" ? "bg-blue-600 text-white" : "text-slate-400 hover:text-white"}`}
              >
                Commercial
              </button>
            </div>
          </div>

          {/* 3-Column Structured Corporate Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => (
              <RuntimeProjectCard
                key={project.id || idx}
                project={project}
                variant="corporate"
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default: asymmetric-editorial (Theme A / Luxury Editorial)
  const [flagship, ...restProjects] = displayProjects;

  return (
    <section id="projects-section" className="py-24 px-6 lg:px-16 bg-[#0a0310] text-white">
      <div className="max-w-6xl mx-auto space-y-16">
        {/* Editorial Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[var(--theme-accent,#c9a227)] font-sans">
            {resolvedEyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-light tracking-tight text-white">
            {resolvedTitle}
          </h2>
          <p className="text-xs font-sans text-white/60 leading-relaxed">
            {resolvedSubtitle}
          </p>
        </div>

        {/* Flagship Spotlight Hero Card (Full Width / Span-2) */}
        {flagship && (
          <div>
            <RuntimeProjectCard project={flagship} variant="spotlight" />
          </div>
        )}

        {/* Staggered Secondary Cards */}
        {restProjects.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-4">
            {restProjects.map((project, idx) => (
              <RuntimeProjectCard
                key={project.id || idx}
                project={project}
                variant="editorial"
                className={idx % 2 === 1 ? "sm:translate-y-8" : ""}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
