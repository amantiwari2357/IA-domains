"use client";

import { asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { FloorPlan } from "./artworks";
import { EdgeButton } from "./EdgeButton";
import { EdgeSection } from "./EdgeSection";
import { useEnquire } from "./EnquireProvider";

function resolvePlanImage(src?: string | null): string {
  if (!src) return "";
  const cleaned = src.trim();
  if (!cleaned) return "";
  if (/^https?:\/\//i.test(cleaned) || cleaned.startsWith("//")) return cleaned;
  const apiBase = (
    typeof process !== "undefined" && process.env.NEXT_PUBLIC_API_URL
      ? process.env.NEXT_PUBLIC_API_URL
      : ""
  ).replace(/\/+$/, "");
  if (apiBase && cleaned.startsWith("/")) {
    return `${apiBase}${cleaned}`;
  }
  return cleaned;
}

export default function EdgePlans() {
  const { enquire } = useEnquire();
  const { body } = useDomainContent("plans");

  const title = asString(body?.title, siteData.plans.title);
  const rawCopy = asString(body?.body, siteData.plans.body);

  const image3Bhk = resolvePlanImage(
    asString(body?.floor_3bhk || body?.image_3bhk)
  );
  const image4Bhk = resolvePlanImage(
    asString(body?.floor_4bhk || body?.image_4bhk)
  );

  const plansData = [
    {
      type: "3 BHK" as const,
      badge: "3 BHK Villa",
      tagline: "Luxury Duplex Mountain Villa",
      area: "Approx. 2,700 – 3,100 SQ. FT.",
      levels: "Ground + First Floor Duplex",
      image: image3Bhk,
      enquiryTopic: "3 BHK Luxury Villa Floor Plan",
    },
    {
      type: "4 BHK" as const,
      badge: "4 BHK Villa",
      tagline: "Presidential Estate Villa",
      area: "Approx. 3,500 – 3,700 SQ. FT.",
      levels: "Multi-Level Himalayan Estate",
      image: image4Bhk,
      enquiryTopic: "4 BHK Presidential Villa Floor Plan",
    },
  ];

  return (
    <EdgeSection id="plans" title={title} className="px-5 sm:px-8 lg:px-0">
      <div className="w-full">
        {/* Subtitle / Description - constrained to 2 lines */}
        {rawCopy ? (
          <p className="mx-auto mb-8 max-w-3xl text-center text-sm sm:text-base text-[var(--domain-muted,#59655e)] leading-relaxed line-clamp-2 [display:-webkit-box] [-webkit-line-clamp:2] [-webkit-box-orient:vertical] overflow-hidden">
            {rawCopy}
          </p>
        ) : null}

        {/* 50 / 50 Side-by-Side Row - Full Width */}
        <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 lg:gap-8 items-stretch">
          {plansData.map((item) => (
            <div
              key={item.type}
              className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-[var(--domain-border)] bg-white/70 backdrop-blur-sm p-5 sm:p-7 shadow-sm transition-all duration-300 hover:shadow-xl hover:border-[var(--domain-gold,#C4A054)]/70 hover:-translate-y-1"
            >
              <div>
                {/* Header info */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--domain-border)]/50 pb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-md bg-[var(--domain-forest,#1F3D30)] px-3 py-1 font-display text-xs font-semibold uppercase tracking-wider text-[#F3EEE3] shadow-sm">
                      {item.badge}
                    </span>
                    <span className="text-xs uppercase tracking-wider text-[var(--domain-gold,#C4A054)] font-medium">
                      {item.levels}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--domain-forest,#1F3D30)]">
                    <svg
                      className="size-4 text-[var(--domain-gold,#C4A054)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                      />
                    </svg>
                    <span>{item.area}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-xl sm:text-2xl text-[var(--domain-forest,#1F3D30)]">
                    {item.tagline}
                  </h3>
                </div>

                {/* Plan Image Container - Clicking directly opens enquiry popup */}
                <div
                  className="group/img relative mt-3 h-44 sm:h-52 lg:h-56 w-full overflow-hidden rounded-lg border border-[var(--domain-border)] bg-white p-1.5 sm:p-2.5 flex items-center justify-center cursor-pointer transition-all hover:border-[var(--domain-gold,#C4A054)]/80 hover:shadow-inner"
                  onClick={() => enquire(`${item.enquiryTopic} Enquiry`)}
                  title="Click to request floor plan"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={`${item.type} floor plan`}
                      className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover/img:scale-105"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center p-2">
                      <FloorPlan type={item.type} />
                    </div>
                  )}

                  {/* Enquiry Lock / Request Badge on Hover */}
                  <div className="absolute bottom-2.5 right-2.5 flex items-center gap-1.5 rounded-full bg-[var(--domain-forest,#1F3D30)]/90 px-2.5 py-1 text-[10px] sm:text-[11px] font-medium text-[#F3EEE3] backdrop-blur-md opacity-90 transition-all duration-300 group-hover/img:opacity-100 group-hover/img:scale-105 shadow-md">
                    <svg
                      className="size-3 text-[var(--domain-gold,#C4A054)]"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z"
                      />
                    </svg>
                    <span>Request Plan</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex items-center border-t border-[var(--domain-border)]/50 pt-5">
                <EdgeButton
                  variant="gold"
                  className="w-full text-xs sm:text-sm py-2.5 sm:py-3 shadow-sm hover:shadow-md font-semibold tracking-wide"
                  onClick={() => enquire(`${item.enquiryTopic} Enquiry`)}
                >
                  Enquire {item.type} Plan
                </EdgeButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </EdgeSection>
  );
}
