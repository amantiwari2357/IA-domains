"use client";

import { Building2, Dumbbell, Flower2, Sparkles, Waves } from "@/site/components/edge/icons";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { EdgeSection } from "./EdgeSection";

const ICONS = [Building2, Waves, Sparkles, Flower2, Dumbbell];

export default function EdgeAmenities() {
  const { body } = useDomainContent("amenities");
  const kicker = asString(body?.kicker, siteData.amenities.kicker);
  const title = asString(body?.title, siteData.amenities.title);
  const items = asItems<{ title: string; note: string }>(
    body,
    siteData.amenities.items.map((x) => ({ ...x })),
  );

  return (
    <EdgeSection id="amenities" title={title} className="px-5 sm:px-8 lg:px-0">
      <div className="grid border-l border-t border-[var(--domain-border)] grid-cols-2 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <div
              key={item.title}
              className="group flex h-full flex-col border-b border-r border-[var(--domain-border)] p-4 sm:p-6 transition-all duration-300 hover:bg-[var(--domain-surface,#ebe4d6)] hover:shadow-lg hover:-translate-y-1"
            >
              <div className="hidden sm:block w-fit">
                <Icon className="text-[var(--domain-gold,#C4A054)] transition-transform duration-300 group-hover:scale-110" size={26} />
              </div>
              <div className="sm:hidden w-fit">
                <Icon className="text-[var(--domain-gold,#C4A054)] transition-transform duration-300 group-hover:scale-110" size={20} />
              </div>
              <div className="mt-3 sm:mt-4 flex flex-1 flex-col">
                <h3 className="font-display text-lg sm:text-2xl transition-colors duration-300 group-hover:text-[var(--domain-gold,#C4A054)]">{item.title}</h3>
                <p className="mt-2 text-[10px] sm:text-xs text-[var(--domain-muted)]">{item.note}</p>
              </div>
            </div>
          );
        })}
      </div>
    </EdgeSection>
  );
}
