"use client";

import React from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { ArrowRightIcon, PhoneIcon } from "../icons";

export interface RuntimeInquiryBannerProps {
  variant?: "luxury-card" | "corporate-full";
  title?: string;
  subtitle?: string;
  buttonLabel?: string;
}

export function RuntimeInquiryBanner({
  variant = "luxury-card",
  title,
  subtitle,
  buttonLabel = "Connect With Advisor",
}: RuntimeInquiryBannerProps) {
  const { domain, dispatchAction } = useDomainRuntime();
  const contactPhone = (domain.contact?.phone as string) || "+91 99999 00000";

  if (variant === "corporate-full") {
    return (
      <section className="py-16 px-6 lg:px-12 bg-gradient-to-r from-blue-900/40 via-[#0d1629] to-blue-950/40 border-y border-blue-500/20 text-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs uppercase font-bold tracking-wider text-blue-400">
              Immediate Assistance
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold font-sans">
              {title || `Looking to Invest in a ${domain.name} Landmark?`}
            </h3>
            <p className="text-xs text-slate-300 max-w-xl">
              {subtitle || "Schedule an on-site visit or speak with our senior relationship manager today."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={`tel:${contactPhone}`}
              className="px-5 py-3 rounded-lg text-xs font-semibold uppercase bg-white/10 hover:bg-white/20 text-white transition flex items-center gap-2"
            >
              <PhoneIcon className="size-4" />
              <span>Call Direct</span>
            </a>
            <button
              onClick={() => dispatchAction({ type: "open-inquiry" })}
              className="px-6 py-3 rounded-lg text-xs font-semibold uppercase tracking-wider bg-blue-600 hover:bg-blue-500 text-white transition shadow-lg flex items-center gap-2"
            >
              <span>{buttonLabel}</span>
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        </div>
      </section>
    );
  }

  // Default: luxury-card (Theme A / Luxury Editorial)
  return (
    <section className="py-20 px-6 lg:px-16 bg-[#0a0310] text-white">
      <div className="max-w-5xl mx-auto rounded-3xl p-10 sm:p-16 border border-white/15 bg-gradient-to-b from-[#180d24] to-[#0f0617] text-center space-y-6 shadow-2xl relative overflow-hidden">
        <div className="relative z-10 space-y-3">
          <span className="text-xs uppercase tracking-[0.25em] text-[var(--theme-accent,#c9a227)] font-sans">
            Private Advisory
          </span>
          <h3 className="text-3xl sm:text-4xl font-serif font-light text-white">
            {title || `Experience the Extraordinary with ${domain.name}`}
          </h3>
          <p className="text-xs font-sans text-white/70 max-w-lg mx-auto leading-relaxed">
            {subtitle || "Register for private floor preview slots, exclusive pre-launch pricing, and tailored payment plans."}
          </p>
        </div>

        <div className="relative z-10 pt-2">
          <button
            onClick={() => dispatchAction({ type: "open-inquiry" })}
            className="px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-medium transition bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-90 shadow-xl"
          >
            {buttonLabel}
          </button>
        </div>
      </div>
    </section>
  );
}
