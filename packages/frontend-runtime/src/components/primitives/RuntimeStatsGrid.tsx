"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { ShieldCheckIcon, BuildingIcon } from "../icons";

export interface RuntimeStatsGridProps {
  variant?: "editorial-minimal" | "corporate-cards";
  eyebrow?: string;
  title?: string;
  items?: Array<{ label: string; value: string; description?: string }>;
}

export function RuntimeStatsGrid({
  variant = "editorial-minimal",
  eyebrow,
  title,
  items,
}: RuntimeStatsGridProps) {
  const { domain } = useDomainRuntime();

  const stats = items && items.length ? items : [
    { value: "40+", label: "Years of Heritage", description: "Shaping skyline benchmarks" },
    { value: "100M+", label: "Sq. Ft. Developed", description: "Across premier urban centers" },
    { value: "50,000+", label: "Happy Families", description: "Calling our residences home" },
    { value: "100%", label: "RERA Compliant", description: "Delivered with total transparency" },
  ];

  if (variant === "corporate-cards") {
    return (
      <section className="py-16 px-6 lg:px-12 bg-[#090f1d] border-y border-white/10 text-white">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold tracking-wider text-blue-400">
              {eyebrow || "The Numbers Behind Our Trust"}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold font-sans text-white">
              {title || `Key Pillars of ${domain.name}`}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="p-6 rounded-xl bg-[#0f182c] border border-white/10 shadow-lg space-y-2 hover:border-blue-500/40 transition"
              >
                <span className="text-3xl sm:text-4xl font-extrabold font-sans text-blue-400">
                  {stat.value}
                </span>
                <h4 className="text-sm font-semibold text-white">{stat.label}</h4>
                {stat.description && (
                  <p className="text-xs text-slate-400">{stat.description}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // Default: editorial-minimal (Theme A / Luxury Editorial)
  return (
    <section className="py-20 px-6 lg:px-16 bg-[#0d0515] border-y border-white/10 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-2">
              <span className="block text-4xl sm:text-5xl font-serif font-light text-[var(--theme-accent,#c9a227)]">
                {stat.value}
              </span>
              <h4 className="text-xs uppercase tracking-widest font-sans text-white/90">
                {stat.label}
              </h4>
              {stat.description && (
                <p className="text-[11px] font-sans text-white/50">{stat.description}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
