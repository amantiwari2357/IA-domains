"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { BuildingIcon, ShieldCheckIcon } from "../icons";

export interface RuntimeSpecsGridProps {
  variant?: "editorial-specs" | "corporate-specs";
  specs?: Array<{ label: string; value: string }>;
}

export function RuntimeSpecsGrid({
  variant = "editorial-specs",
  specs: propSpecs,
}: RuntimeSpecsGridProps) {
  const { domain } = useDomainRuntime();
  const isEditorial = variant === "editorial-specs";

  const defaultSpecs = [
    { label: "Total Land Parcel", value: "18.5 Acres" },
    { label: "Number of Towers", value: "6 Iconic Towers" },
    { label: "Structure Height", value: "G + 42 Floors" },
    { label: "Configurations", value: "3, 4 BHK & Penthouses" },
    { label: "Unit Sizes", value: "2,450 - 5,800 Sq. Ft." },
    { label: "Possession Timeline", value: "Q4 2027" },
  ];

  const specs = propSpecs && propSpecs.length ? propSpecs : defaultSpecs;

  return (
    <section className={`py-16 px-6 lg:px-12 ${isEditorial ? "bg-[#0a0310]" : "bg-[#070b14]"} text-white border-b border-white/10`}>
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className={`text-[10px] sm:text-xs uppercase tracking-widest font-bold ${
            isEditorial ? "text-[var(--theme-accent,#c9a227)] font-serif" : "text-blue-400 font-sans"
          }`}>
            Architecture & Engineering Facts
          </span>
          <h2 className={`text-2xl sm:text-3xl font-light ${
            isEditorial ? "font-serif text-white" : "font-sans font-bold text-white"
          }`}>
            Development Specifications
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
          {specs.map((item, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border transition text-center space-y-1.5 ${
                isEditorial
                  ? "bg-[#14081c] border-white/10 hover:border-[var(--theme-accent,#c9a227)]/40"
                  : "bg-[#0d1627] border-white/10 hover:border-blue-500/40"
              }`}
            >
              <span className={`text-sm sm:text-base font-semibold block ${
                isEditorial ? "text-[var(--theme-accent,#c9a227)] font-serif" : "text-blue-400 font-sans"
              }`}>
                {item.value}
              </span>
              <p className="text-[11px] text-white/60 uppercase tracking-wider">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
