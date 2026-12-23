"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { CheckCircleIcon, ArrowRightIcon } from "../icons";

export interface RuntimeFeatureSplitProps {
  variant?: "editorial" | "corporate";
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  image?: string;
  bullets?: string[];
  buttonLabel?: string;
}

export function RuntimeFeatureSplit({
  variant = "editorial",
  eyebrow,
  title,
  subtitle,
  image,
  bullets = [],
  buttonLabel,
}: RuntimeFeatureSplitProps) {
  const { domain, dispatchAction } = useDomainRuntime();

  const isEditorial = variant === "editorial";
  const displayImage =
    image ||
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop";

  return (
    <section className={`py-20 px-6 lg:px-16 ${isEditorial ? "bg-[#0d0515]" : "bg-[#090f1d]"} text-white border-y border-white/10`}>
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Visual Media Column */}
        <div className="relative group overflow-hidden rounded-2xl sm:rounded-3xl border border-white/15 shadow-2xl">
          <img
            src={displayImage}
            alt={title || domain.name}
            className="w-full h-[380px] sm:h-[480px] object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
          {eyebrow && (
            <div className="absolute bottom-6 left-6 right-6">
              <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                isEditorial ? "bg-[#c9a227] text-black" : "bg-blue-600 text-white"
              }`}>
                {eyebrow}
              </span>
            </div>
          )}
        </div>

        {/* Narrative & Details Column */}
        <div className="space-y-6">
          <div className="space-y-2">
            {eyebrow && (
              <span className={`text-xs uppercase tracking-[0.2em] font-semibold ${
                isEditorial ? "text-[var(--theme-accent,#c9a227)] font-serif" : "text-blue-400 font-sans"
              }`}>
                {eyebrow}
              </span>
            )}
            <h2 className={`text-3xl sm:text-4xl font-light leading-tight ${
              isEditorial ? "font-serif text-white" : "font-sans font-bold text-white"
            }`}>
              {title || `Distinctive Architectural Excellence by ${domain.name}`}
            </h2>
          </div>

          {subtitle && (
            <p className="text-sm sm:text-base text-white/70 leading-relaxed font-sans">
              {subtitle}
            </p>
          )}

          {bullets.length > 0 && (
            <ul className="space-y-3 pt-2">
              {bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-white/80">
                  <span className={`mt-0.5 shrink-0 ${isEditorial ? "text-[var(--theme-accent,#c9a227)]" : "text-blue-400"}`}>
                    <CheckCircleIcon className="size-4" />
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}

          {buttonLabel && (
            <div className="pt-4">
              <button
                onClick={() => dispatchAction({ type: "open-inquiry" })}
                className={`px-7 py-3 rounded-full text-xs uppercase tracking-wider font-semibold transition inline-flex items-center gap-2 ${
                  isEditorial
                    ? "bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-90 shadow-lg"
                    : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg"
                }`}
              >
                <span>{buttonLabel}</span>
                <ArrowRightIcon className="size-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
