"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { ArrowRightIcon, ShieldCheckIcon, PhoneIcon, MapPinIcon } from "../icons";

export interface RuntimeHeroProps {
  variant?: "editorial-fullbleed" | "corporate-split" | "centered-minimal";
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  backgroundImage?: string;
  ctaPrimaryLabel?: string;
  ctaSecondaryLabel?: string;
  stats?: Array<{ label: string; value: string }>;
}

export function RuntimeHero({
  variant = "editorial-fullbleed",
  title,
  subtitle,
  eyebrow,
  backgroundImage,
  ctaPrimaryLabel,
  ctaSecondaryLabel,
  stats = [],
}: RuntimeHeroProps) {
  const { domain, projects, dispatchAction } = useDomainRuntime();

  const heroProject = projects[0];
  const heroImage =
    backgroundImage ||
    heroProject?.main_image ||
    heroProject?.images?.[0] ||
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2000&auto=format&fit=crop";

  const resolvedTitle = title || `Iconic Living by ${domain.name}`;
  const resolvedSubtitle =
    subtitle || `Discover signature residences and premier commercial developments in premier micro-markets.`;
  const resolvedEyebrow = eyebrow || "Excellence In Development";

  if (variant === "corporate-split") {
    return (
      <section className="relative w-full bg-[#070b14] border-b border-white/10 text-white pt-12 pb-20 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Corporate Information & Conversion */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wide uppercase">
              <ShieldCheckIcon className="size-4" />
              {resolvedEyebrow}
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold font-sans tracking-tight text-white leading-tight">
              {resolvedTitle}
            </h1>

            <p className="text-base text-slate-300 font-sans leading-relaxed max-w-xl">
              {resolvedSubtitle}
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10 max-w-lg">
              <div>
                <span className="block text-2xl sm:text-3xl font-bold text-white">40+</span>
                <span className="text-xs text-slate-400">Years Legacy</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-bold text-[var(--theme-accent,#2563eb)]">100M+</span>
                <span className="text-xs text-slate-400">Sq. Ft. Delivered</span>
              </div>
              <div>
                <span className="block text-2xl sm:text-3xl font-bold text-emerald-400">50K+</span>
                <span className="text-xs text-slate-400">Happy Families</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => dispatchAction({ type: "open-inquiry" })}
                className="px-7 py-3.5 rounded-xl font-semibold text-sm uppercase tracking-wider transition bg-[var(--theme-button-bg,#2563eb)] text-[var(--theme-button-text,#ffffff)] hover:brightness-110 shadow-lg flex items-center gap-2"
              >
                <span>{ctaPrimaryLabel || "Book Private Consultation"}</span>
                <ArrowRightIcon className="size-4" />
              </button>

              <button
                onClick={() => dispatchAction({ type: "scroll-to", payload: { targetId: "projects-section" } })}
                className="px-6 py-3.5 rounded-xl font-semibold text-sm transition bg-white/5 border border-white/15 text-white hover:bg-white/10"
              >
                {ctaSecondaryLabel || "Explore All Developments"}
              </button>
            </div>
          </div>

          {/* Right Column: Featured Project Highlight Card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-white/15 shadow-2xl bg-[#0d1527] group">
              <div className="aspect-[4/3] w-full overflow-hidden relative">
                <img
                  src={heroImage}
                  alt={heroProject?.title || domain.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1527] via-transparent to-black/20" />
                <span className="absolute top-4 left-4 px-3 py-1 rounded-md text-[11px] font-bold uppercase tracking-wider bg-emerald-500 text-slate-950">
                  Featured Landmark
                </span>
              </div>

              <div className="p-6 space-y-3">
                <h3 className="text-xl font-bold font-sans text-white">
                  {heroProject?.title || `${domain.name} Flagship Showcase`}
                </h3>
                <p className="text-xs text-slate-300 flex items-center gap-1.5">
                  <MapPinIcon className="size-3.5 text-blue-400" />
                  <span>{heroProject?.address || heroProject?.city || "Prime Central Location"}</span>
                </p>
                <div className="pt-2 flex items-center justify-between border-t border-white/10">
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-slate-400">Starting From</span>
                    <span className="text-base font-bold text-white">
                      {heroProject?.asking_price ? `₹ ${heroProject.asking_price}` : "On Request"}
                    </span>
                  </div>
                  <button
                    onClick={() => dispatchAction({ type: "open-inquiry", payload: { projectTitle: heroProject?.title } })}
                    className="px-4 py-2 rounded-lg text-xs font-semibold uppercase bg-white/10 hover:bg-white/20 text-white transition"
                  >
                    Get Floor Plans
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Default: editorial-fullbleed (Theme A / Luxury Editorial)
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center text-white overflow-hidden px-6 py-28">
      {/* Background Cinematic Image with Luxury Dark Gradients */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt={domain.name}
          className="w-full h-full object-cover brightness-50 contrast-105 scale-100 hover:scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0310] via-[#0a0310]/50 to-black/60" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8 animate-in fade-in duration-700">
        <div className="inline-block">
          <span className="text-xs uppercase tracking-[0.3em] text-[var(--theme-accent,#c9a227)] font-sans font-light">
            {resolvedEyebrow}
          </span>
        </div>

        <h1 className="text-4xl sm:text-6xl md:text-7xl font-serif font-light tracking-tight leading-[1.1] text-white">
          {resolvedTitle}
        </h1>

        <p className="text-sm sm:text-base font-sans font-light text-white/80 max-w-2xl mx-auto leading-relaxed">
          {resolvedSubtitle}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 pt-4 font-sans">
          <button
            onClick={() => dispatchAction({ type: "open-inquiry" })}
            className="px-8 py-4 rounded-full text-xs uppercase tracking-widest font-medium transition bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-90 shadow-2xl"
          >
            {ctaPrimaryLabel || "Enquire Now"}
          </button>

          <button
            onClick={() => dispatchAction({ type: "scroll-to", payload: { targetId: "projects-section" } })}
            className="px-8 py-4 rounded-full text-xs uppercase tracking-widest font-light transition bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20"
          >
            {ctaSecondaryLabel || "Discover Portfolio"}
          </button>
        </div>
      </div>
    </section>
  );
}
