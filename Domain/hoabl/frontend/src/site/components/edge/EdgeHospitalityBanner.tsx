"use client";

import { useDomainContent, asString } from "@/site/hooks/useDomainContent";

export default function EdgeHospitalityBanner() {
  const { body } = useDomainContent("hospitality");
  const image = asString(body?.image) || "/images/hospitality-banner.jpg";
  const altText = asString(body?.title || body?.alt, "Hospitality & Amenities");

  if (!image) return null;

  return (
    <section id="hospitality" className="scroll-mt-4 px-5 py-4 sm:px-8 sm:py-6 lg:px-0">
      <div className="mx-auto max-w-[1500px]">
        <div className="overflow-hidden rounded-xl border border-[var(--domain-border,rgba(31,61,48,0.18))] shadow-lg bg-[var(--domain-surface,#F3EEE3)] transition-all duration-300 hover:shadow-xl">
          <img
            src={image}
            alt={altText}
            className="w-full h-auto object-contain block"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}
