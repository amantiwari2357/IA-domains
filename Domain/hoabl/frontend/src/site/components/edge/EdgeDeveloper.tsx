"use client";

import { ArrowRight } from "@/site/components/edge/icons";
import { asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { EdgeButton } from "./EdgeButton";
import { EdgeSection } from "./EdgeSection";
import { useEnquire } from "./EnquireProvider";
import { useState } from "react";

export default function EdgeDeveloper() {
  const { enquire } = useEnquire();
  const [showMore, setShowMore] = useState(false);
  const { body } = useDomainContent("developer");
  const kicker = asString(body?.kicker, siteData.developer.kicker);
  const title = asString(body?.title, siteData.developer.title);
  const lead = asString(body?.lead, siteData.developer.lead);
  const copy = asString(body?.body, siteData.developer.body);
  const mark = asString(body?.mark, siteData.developer.mark);
  const image = asString(body?.image);

  return (
    <EdgeSection id="developer" title={title}>
      <div className="grid gap-6 sm:gap-8 lg:gap-12 lg:grid-cols-[0.75fr_1.25fr]">
        <div className="flex h-48 sm:h-auto aspect-square sm:aspect-[4/3] items-center justify-center overflow-hidden border border-[var(--domain-border)] bg-[var(--domain-surface,#ebe4d6)]">
          {image ? (
            <img src={image} alt={mark} className="h-full w-full object-cover" />
          ) : (
            <span className="font-display text-4xl sm:text-6xl">{mark}</span>
          )}
        </div>
        <div className="flex flex-col justify-center">
          <p className="font-display text-xl sm:text-2xl lg:text-4xl leading-tight">{lead}</p>
          <p className="mt-4 sm:mt-7 max-w-2xl leading-6 sm:leading-7 text-xs sm:text-sm text-[var(--domain-muted)]">
            {showMore ? copy : copy.slice(0, 200) + '...'}
          </p>
          <button
            onClick={() => setShowMore(!showMore)}
            className="mt-2 text-xs sm:text-sm font-semibold text-[var(--domain-gold,#C4A054)] hover:underline"
          >
            {showMore ? 'Show less' : 'Show more'}
          </button>
          {/* <EdgeButton
            className="mt-8 self-start"
            variant="outline"
            onClick={() => enquire("Developer information")}
          >
            Know more <ArrowRight size={15} />
          </EdgeButton> */}
        </div>
      </div>
    </EdgeSection>
  );
}
