"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { SparklesIcon, CheckCircleIcon } from "../icons";

export interface RuntimeAmenitiesGridProps {
  variant?: "editorial-amenities" | "corporate-amenities";
  amenities?: Array<{ name: string; category?: string }>;
}

export function RuntimeAmenitiesGrid({
  variant = "editorial-amenities",
  amenities: propAmenities,
}: RuntimeAmenitiesGridProps) {
  const { domain } = useDomainRuntime();
  const isEditorial = variant === "editorial-amenities";

  const defaultAmenities = [
    { name: "Olympic Sized Infinity Pool", category: "Wellness" },
    { name: "50,000 Sq. Ft. Club Grand", category: "Social" },
    { name: "Private Screening Theatre", category: "Entertainment" },
    { name: "State-of-the-Art Gymnasium", category: "Fitness" },
    { name: "Floodlit Tennis & Squash Courts", category: "Sports" },
    { name: "Hydrotherapy Spa & Sauna", category: "Wellness" },
    { name: "Dedicated Business Lounge", category: "Workspace" },
    { name: "Curated Children's Play Arena", category: "Recreation" },
  ];

  const list = propAmenities && propAmenities.length ? propAmenities : defaultAmenities;

  return (
    <section className={`py-20 px-6 lg:px-16 ${isEditorial ? "bg-[#08020d]" : "bg-[#050811]"} text-white border-b border-white/10`}>
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className={`text-[10px] sm:text-xs uppercase tracking-widest font-bold ${
            isEditorial ? "text-[var(--theme-accent,#c9a227)] font-serif" : "text-blue-400 font-sans"
          }`}>
            Signature Lifestyle
          </span>
          <h2 className={`text-3xl sm:text-4xl font-light ${
            isEditorial ? "font-serif text-white" : "font-sans font-bold text-white"
          }`}>
            Curated Resort-Style Amenities
          </h2>
          <p className="text-xs sm:text-sm text-white/60">
            Engineered to afford an incomparable standard of wellness, recreation, and hospitality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {list.map((item, idx) => (
            <div
              key={idx}
              className={`p-6 rounded-2xl border transition flex flex-col justify-between gap-4 ${
                isEditorial
                  ? "bg-[#120819] border-white/10 hover:border-[var(--theme-accent,#c9a227)]/40 hover:bg-[#180d24]"
                  : "bg-[#0b1220] border-white/10 hover:border-blue-500/40 hover:bg-[#101b30]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${
                  isEditorial ? "text-[var(--theme-accent,#c9a227)]" : "text-blue-400"
                }`}>
                  {item.category || "Lifestyle"}
                </span>
                <SparklesIcon className={`size-4 ${isEditorial ? "text-[var(--theme-accent,#c9a227)]" : "text-blue-400"}`} />
              </div>
              <h4 className="text-base font-semibold text-white leading-snug">{item.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
