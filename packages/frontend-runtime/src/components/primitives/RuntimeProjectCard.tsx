"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { MapPinIcon, ShieldCheckIcon, ArrowRightIcon } from "../icons";

export interface RuntimeProjectCardProps {
  project: any;
  variant?: "editorial" | "corporate" | "spotlight";
  className?: string;
}

export function RuntimeProjectCard({
  project,
  variant = "editorial",
  className = "",
}: RuntimeProjectCardProps) {
  const { domain, dispatchAction } = useDomainRuntime();

  const title = project?.title || project?.project_name || "Exclusive Landmark";
  const address = project?.address || project?.city || "Prime Location";
  const price = project?.asking_price ? `₹ ${project.asking_price}` : "Price On Request";
  const image =
    project?.main_image ||
    project?.images?.[0] ||
    "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1000&auto=format&fit=crop";
  const configuration = project?.configuration || "3 & 4 BHK Luxury Residences";

  if (variant === "spotlight") {
    return (
      <div className={`relative rounded-3xl overflow-hidden border border-white/15 bg-[#120819] text-white shadow-2xl group ${className}`}>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 aspect-[16/10] sm:aspect-[16/9] overflow-hidden relative">
            <img
              src={image}
              alt={title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#120819] via-transparent to-transparent lg:hidden" />
          </div>

          <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
            <div className="space-y-2">
              <span className="text-[11px] uppercase tracking-widest text-[var(--theme-accent,#c9a227)] font-sans">
                Signature Flagship Landmark
              </span>
              <h3 className="text-2xl sm:text-4xl font-serif font-light text-white leading-tight">
                {title}
              </h3>
              <p className="text-xs font-sans text-white/60 flex items-center gap-1.5 pt-1">
                <MapPinIcon className="size-3.5 text-[var(--theme-accent,#c9a227)]" />
                <span>{address}</span>
              </p>
            </div>

            <p className="text-xs font-sans text-white/70 leading-relaxed">
              {project?.description?.slice(0, 180) ||
                `An architectural triumph by ${domain.name}, setting new benchmarks in bespoke craftsmanship, expansive floor layouts, and world-class leisure amenities.`}
              ...
            </p>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between">
              <div>
                <span className="block text-[10px] uppercase tracking-wider text-white/40">Configuration</span>
                <span className="text-xs font-medium text-white">{configuration}</span>
              </div>
              <div className="text-right">
                <span className="block text-[10px] uppercase tracking-wider text-white/40">Investment</span>
                <span className="text-sm font-semibold text-[var(--theme-accent,#c9a227)]">{price}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => dispatchAction({ type: "open-inquiry", payload: { projectTitle: title } })}
                className="w-full py-3.5 rounded-full text-xs uppercase tracking-widest font-medium transition bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-90 shadow-xl"
              >
                Schedule Private Viewing
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "corporate") {
    return (
      <div className={`rounded-xl overflow-hidden bg-[#0c1424] border border-white/10 text-white shadow-xl hover:border-blue-500/50 transition-all duration-300 flex flex-col group ${className}`}>
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow">
            RERA Approved
          </span>
          <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded bg-black/75 backdrop-blur-sm text-emerald-400 text-xs font-bold">
            {price}
          </div>
        </div>

        <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <h3 className="text-lg font-bold font-sans text-white group-hover:text-blue-400 transition">
              {title}
            </h3>
            <p className="text-xs text-slate-400 flex items-center gap-1.5">
              <MapPinIcon className="size-3.5 text-blue-400 shrink-0" />
              <span className="truncate">{address}</span>
            </p>
            <div className="pt-1 flex items-center gap-2">
              <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-[11px] text-slate-300">
                {configuration}
              </span>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 flex items-center gap-2">
            <button
              onClick={() => dispatchAction({ type: "open-inquiry", payload: { projectTitle: title } })}
              className="flex-1 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[var(--theme-button-bg,#2563eb)] text-white hover:brightness-110 transition text-center"
            >
              Enquire Now
            </button>
            <a
              href={`/projects/${project?.slug || ""}`}
              className="px-3 py-2.5 rounded-lg text-xs font-semibold bg-white/5 hover:bg-white/10 text-white transition flex items-center justify-center"
              aria-label="View Details"
            >
              <ArrowRightIcon className="size-4" />
            </a>
          </div>
        </div>
      </div>
    );
  }

  // Default: editorial (Theme A / Luxury Editorial)
  return (
    <div className={`relative rounded-2xl overflow-hidden bg-[#120819] border border-white/10 text-white shadow-xl hover:border-[var(--theme-accent,#c9a227)]/40 transition-all duration-500 group flex flex-col ${className}`}>
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#120819] via-transparent to-black/30" />
        <span className="absolute top-4 left-4 text-[10px] font-sans uppercase tracking-widest text-[var(--theme-accent,#c9a227)] font-medium">
          {domain.name} Residence
        </span>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <h3 className="text-xl font-serif font-light text-white group-hover:text-[var(--theme-accent,#c9a227)] transition">
            {title}
          </h3>
          <p className="text-xs font-sans text-white/50 flex items-center gap-1.5 mt-1">
            <MapPinIcon className="size-3 text-[var(--theme-accent,#c9a227)]" />
            <span>{address}</span>
          </p>
        </div>

        <div className="flex items-center justify-between text-xs font-sans pt-2 border-t border-white/10">
          <span className="text-white/60">{configuration}</span>
          <span className="text-[var(--theme-accent,#c9a227)] font-medium">{price}</span>
        </div>

        <button
          onClick={() => dispatchAction({ type: "open-inquiry", payload: { projectTitle: title } })}
          className="w-full py-2.5 rounded-full text-xs font-sans uppercase tracking-wider font-medium bg-white/10 hover:bg-white/20 text-white transition"
        >
          Request Dossier
        </button>
      </div>
    </div>
  );
}
