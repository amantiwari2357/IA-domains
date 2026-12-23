"use client";

import { ArrowDown, ArrowRight } from "@/site/components/edge/icons";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { EdgeButton } from "./EdgeButton";
import { useEnquire } from "./EnquireProvider";
import { useState } from "react";

export default function EdgeHero() {
  const { enquire } = useEnquire();
  const [isExpanded, setIsExpanded] = useState(false);
  const { body } = useDomainContent("hero");
  const eyebrow = asString(body?.eyebrow, "");
  const title = asString(body?.title, "");
  const subtitle = asString(body?.subtitle, "");
  const domainStats = asItems((body?.stats as any) || null, []) || [];
  const stats = domainStats.length > 0 ? domainStats : [
    { value: "3 & 4 BHK", label: "Luxury Villas" },
    { value: "₹9.27 Cr++", label: "Starting Price" },
    { value: "25,000+", label: "Sq. Ft. Clubhouse" },
    { value: "HP RERA", label: "Registered Project" },
  ];

  return (
    <section
      id="top"
      className="relative min-h-[92svh] overflow-hidden bg-[var(--domain-forest,#1F3D30)] pt-28 text-[var(--domain-forest-fg,#F3EEE3)]"
    >
      {asString(body?.image) ? (
        <img
          src={asString(body?.image)}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--domain-forest,#1F3D30)] via-[var(--domain-forest,#1F3D30)]/50 to-transparent" />
      <div className="relative mx-auto flex min-h-[calc(85svh-5rem)] max-w-[1600px] flex-col justify-end px-5 py-8 sm:px-8 lg:px-16 lg:py-12">
        <div className="max-w-4xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--domain-gold,#C4A054)]">
            {eyebrow}
          </p>
          <h1 className="font-display text-[clamp(2.5rem,7vw,6rem)] leading-[0.85]">{title}</h1>
          <p className={`mt-5 max-w-xl text-sm leading-6 text-[var(--domain-forest-fg,#F3EEE3)]/80 sm:text-base ${!isExpanded ? 'line-clamp-1' : ''}`}>
            {subtitle}
          </p>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-2 text-xs font-semibold uppercase tracking-wider text-[var(--domain-gold,#C4A054)] sm:hidden"
          >
            {isExpanded ? "Show less" : "Read more"}
          </button>
          <div className="mt-9 flex flex-wrap gap-3">
            <EdgeButton variant="gold" onClick={() => enquire("Book a private viewing")}>
              Book a private viewing <ArrowRight size={15} />
            </EdgeButton>
            <EdgeButton
              variant="outline"
              className="text-[var(--domain-forest-fg,#F3EEE3)]"
              onClick={() => enquire("Request brochure")}
            >
              Request brochure <ArrowDown size={15} />
            </EdgeButton>
          </div>
        </div>
        <div className="mt-12 grid max-w-4xl grid-cols-2 border-y-2 border-[var(--domain-gold,#C4A054)]/40 sm:grid-cols-4">
          {stats.slice(0, 4).map((item, index) => (
            <div
              key={(item as any)?.label || index}
              className="border-r-2 border-[var(--domain-gold,#C4A054)]/40 px-4 py-1.5 first:pl-0 last:border-r-0 sm:border-r sm:px-6 sm:py-6"
            >
              <strong className="block font-display text-2xl sm:text-4xl text-[var(--domain-gold,#C4A054)]">{(item as any)?.value || ""}</strong>
              <span className="mt-1 block text-xs sm:text-base font-semibold uppercase tracking-wider text-[var(--domain-forest-fg,#F3EEE3)]">
                {(item as any)?.label || ""}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
