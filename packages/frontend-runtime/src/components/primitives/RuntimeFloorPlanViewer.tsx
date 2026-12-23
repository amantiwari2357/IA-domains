"use client";

import React, { useState } from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { ArrowRightIcon } from "../icons";

export interface RuntimeFloorPlanViewerProps {
  variant?: "editorial-plans" | "corporate-plans";
  plans?: Array<{
    type: string;
    area: string;
    description: string;
    image?: string;
  }>;
}

export function RuntimeFloorPlanViewer({
  variant = "editorial-plans",
  plans: propPlans,
}: RuntimeFloorPlanViewerProps) {
  const { domain, dispatchAction } = useDomainRuntime();
  const isEditorial = variant === "editorial-plans";

  const defaultPlans = [
    {
      type: "3 BHK Grande",
      area: "2,450 Sq. Ft.",
      description: "Expansive 3-bedroom suite with servant quarter and dual wrap-around viewing decks.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop",
    },
    {
      type: "4 BHK Presidential",
      area: "3,800 Sq. Ft.",
      description: "Double-height living pavilion, master lounge, private elevator lobby, and panoramic balconies.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800&auto=format&fit=crop",
    },
    {
      type: "Signature Penthouse",
      area: "5,800 Sq. Ft.",
      description: "Duplex penthouse featuring a private rooftop lap pool, sky terrace, and 360-degree horizon views.",
      image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=800&auto=format&fit=crop",
    },
  ];

  const plans = propPlans && propPlans.length ? propPlans : defaultPlans;
  const [activeIdx, setActiveIdx] = useState(0);
  const activePlan = plans[activeIdx] || plans[0];

  return (
    <section className={`py-20 px-6 lg:px-16 ${isEditorial ? "bg-[#0d0515]" : "bg-[#090f1d]"} text-white border-b border-white/10`}>
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <span className={`text-[10px] sm:text-xs uppercase tracking-widest font-bold ${
              isEditorial ? "text-[var(--theme-accent,#c9a227)] font-serif" : "text-blue-400 font-sans"
            }`}>
              Architectural Layouts
            </span>
            <h2 className={`text-3xl sm:text-4xl font-light ${
              isEditorial ? "font-serif text-white" : "font-sans font-bold text-white"
            }`}>
              Floor Plans & Typologies
            </h2>
          </div>

          {/* Tab Selector */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-full bg-white/5 border border-white/10 w-fit">
            {plans.map((p, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition ${
                  activeIdx === idx
                    ? isEditorial
                      ? "bg-[var(--theme-accent,#c9a227)] text-black"
                      : "bg-blue-600 text-white"
                    : "text-white/70 hover:text-white"
                }`}
              >
                {p.type}
              </button>
            ))}
          </div>
        </div>

        {/* Selected Plan Showcase */}
        <div className={`p-8 sm:p-12 rounded-3xl border ${
          isEditorial ? "bg-[#14081c] border-white/15" : "bg-[#0c1424] border-white/15"
        } grid grid-cols-1 lg:grid-cols-2 gap-10 items-center`}>
          <div className="space-y-6">
            <div>
              <span className={`text-xs uppercase font-bold tracking-wider ${
                isEditorial ? "text-[var(--theme-accent,#c9a227)]" : "text-blue-400"
              }`}>
                Typology Overview
              </span>
              <h3 className={`text-2xl sm:text-3xl font-light mt-1 ${isEditorial ? "font-serif" : "font-sans font-bold"}`}>
                {activePlan.type}
              </h3>
              <p className="text-sm font-semibold text-white/90 mt-1">Super Area: {activePlan.area}</p>
            </div>

            <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-sans">
              {activePlan.description}
            </p>

            <div className="pt-2">
              <button
                onClick={() => dispatchAction({ type: "open-inquiry" })}
                className={`px-6 py-3 rounded-full text-xs uppercase tracking-wider font-semibold transition inline-flex items-center gap-2 ${
                  isEditorial
                    ? "bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-90 shadow-lg"
                    : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg"
                }`}
              >
                <span>Download High-Res PDF Floor Plan</span>
                <ArrowRightIcon className="size-3.5" />
              </button>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/40 aspect-video flex items-center justify-center p-4">
            <img
              src={activePlan.image || "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800&auto=format&fit=crop"}
              alt={activePlan.type}
              className="w-full h-full object-cover rounded-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
