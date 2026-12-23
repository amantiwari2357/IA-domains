"use client";

import { useState } from "react";
import type { PlotOption } from "@/site/lib/projects";
import ProjectLocation from "@/site/components/project/ProjectLocation";

function PlotDivider() {
  return (
    <div className="relative py-3">
      <div className="flex items-center gap-3">
        <span className="text-white/25 text-[11px] leading-none select-none" aria-hidden="true">
          +
        </span>
        <div className="flex-1 h-px bg-white/15" />
      </div>
    </div>
  );
}

export default function LocationPlotsSection({
  location,
  plots,
  mapCoords,
  mapEmbedUrl,
}: {
  location: string;
  plots: PlotOption[];
  mapCoords: { lat: number; lng: number };
  mapEmbedUrl?: string;
}) {
  const [plotUnit, setPlotUnit] = useState<"sqft" | "sqm">("sqft");

  return (
    <section
      id="location"
      className="relative py-16 lg:py-24 text-white overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #15121a 0%, #0a0310 45%, #050308 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <ProjectLocation
            project={{ name: location, locationAdvantagesTitle: 'Location', locationAdvantagesSubtitle: location }}
            embedMapUrl={mapEmbedUrl || ''}
            fallbackQuery={location}
          />

          <div>
            <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium mb-8 lg:mb-10">
              Plots Available
            </h3>

            <div className="mb-10 max-w-xs">
              <label
                htmlFor="plot-unit-select"
                className="text-white/45 text-xs tracking-wide block mb-2"
              >
                Plot Size in
              </label>
              <div className="relative border-b border-white/25 pb-2">
                <select
                  id="plot-unit-select"
                  value={plotUnit}
                  onChange={(e) => setPlotUnit(e.target.value as "sqft" | "sqm")}
                  className="w-full appearance-none bg-transparent text-white text-sm font-medium pr-8 cursor-pointer focus:outline-none"
                >
                  <option value="sqft" className="bg-[#15121a]">
                    SQ FT
                  </option>
                  <option value="sqm" className="bg-[#15121a]">
                    SQ M
                  </option>
                </select>
                <svg
                  className="absolute right-0 bottom-2.5 w-4 h-4 text-white/50 pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M19.5 8.25l-7.5 7.5-7.5-7.5"
                  />
                </svg>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[10px] text-white/40 tracking-[0.12em] uppercase mb-6">
                <span>Plot size</span>
                <span>Starting at</span>
              </div>

              {plots.map((plot, i) => (
                <div key={i}>
                  <div className="flex justify-between items-baseline gap-6 py-2">
                    <p className="font-serif text-xl sm:text-2xl text-white font-medium">
                      {plotUnit === "sqft" ? plot.sizeSqFt : plot.sizeSqM}
                    </p>
                    <p className="font-serif text-lg sm:text-xl text-gold-light font-medium text-right shrink-0">
                      {plot.price}
                    </p>
                  </div>
                  {i < plots.length - 1 && <PlotDivider />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
