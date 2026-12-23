"use client";

import { useState } from "react";
import { ArrowRight, Check } from "@/site/components/edge/icons";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { EdgeButton } from "./EdgeButton";
import { EdgeSection } from "./EdgeSection";
import { useEnquire } from "./EnquireProvider";

export default function EdgeOverview() {
  const { enquire } = useEnquire();
  const { body } = useDomainContent("overview");
  const [isExpanded, setIsExpanded] = useState(false);
  const kicker = asString(body?.kicker, siteData.overview.kicker);
  const title = asString(body?.title, siteData.overview.title);
  const lead = asString(body?.lead, siteData.overview.lead);
  const copy = asString(body?.body, siteData.overview.body);
  const highlights = asItems<{ title?: string; label?: string }>(body, []).length
    ? asItems<{ title?: string; label?: string }>(body, []).map(
        (x) => x.title || x.label || "",
      ).filter(Boolean)
    : [...siteData.overview.highlights];

  const displayHighlights = isExpanded ? highlights : highlights.slice(0, 3);
  const showMoreButton = highlights.length > 3;

  return (
    <EdgeSection id="overview" title={title}>
      <div className="grid gap-8 lg:gap-14 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="max-w-3xl font-display text-xl leading-tight sm:text-4xl">{lead}</p>
          <p className="mt-5 max-w-2xl leading-6 text-xs sm:text-sm text-[var(--domain-muted)]">{copy}</p>
        </div>
        <div className="border-l border-[var(--domain-border)] pl-4 sm:pl-6 lg:pl-10">
          <h3 className="mb-4 font-display text-xl sm:text-2xl">Project highlights</h3>
          <ul className="space-y-3 sm:space-y-4">
            {displayHighlights.map((item) => (
              <li key={item} className="flex gap-3 text-xs sm:text-sm cursor-pointer hover:translate-x-1 transition-transform duration-300">
                <Check className="mt-0.5 shrink-0 text-[var(--domain-gold,#C4A054)]" size={17} />
                {item}
              </li>
            ))}
          </ul>
          {showMoreButton && (
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="mt-4 sm:hidden text-xs font-medium text-[var(--domain-gold,#C4A054)] hover:underline"
            >
              {isExpanded ? "Show Less" : "Show More"}
            </button>
          )}
          {/* <EdgeButton
            className="mt-8 edge-btn-expand"
            variant="custom"
            onClick={() => enquire("Overview brochure")}
          >
            <div className="icon-bg">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 1024 1024"
                height="25px"
                width="25px"
              >
                <path
                  d="M224 480h640a32 32 0 1 1 0 64H224a32 32 0 0 1 0-64z"
                  fill="#000000"
                ></path>
                <path
                  d="m237.248 512 265.408 265.344a32 32 0 0 1-45.312 45.312l-288-288a32 32 0 0 1 0-45.312l288-288a32 32 0 1 1 45.312 45.312L237.248 512z"
                  fill="#000000"
                ></path>
              </svg>
            </div>
            <span>Receive overview</span>
          </EdgeButton> */}
        </div>
      </div>
    </EdgeSection>
  );
}
