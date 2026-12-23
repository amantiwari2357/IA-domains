"use client";

import { ArrowRight, MapPin } from "@/site/components/edge/icons";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { MapArtwork } from "./artworks";
import { EdgeButton } from "./EdgeButton";
import { EdgeSection } from "./EdgeSection";
import { useEnquire } from "./EnquireProvider";

export default function EdgeConnectivity() {
  const { enquire } = useEnquire();
  const { body } = useDomainContent("connectivity");
  const kicker = asString(body?.kicker, siteData.connectivity.kicker);
  const title = asString(body?.title, siteData.connectivity.title);
  const places = asItems<{ place: string; time: string }>(
    body,
    siteData.connectivity.places.map((x) => ({ ...x })),
  );
  const mapImage = asString(body?.image);

  return (
    <EdgeSection id="connectivity" title={title}>
      <div className="grid gap-4 sm:gap-6 lg:gap-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative overflow-hidden rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
          {mapImage ? (
            <img
              src={mapImage}
              alt="Location map"
              className="aspect-[4/3] sm:aspect-[4/3] h-48 sm:h-auto w-full object-cover transition-transform duration-500 hover:scale-105"
            />
          ) : (
            <MapArtwork />
          )}
        </div>
        <div className="flex flex-col justify-center lg:pl-10">
          <div className="mb-4 sm:mb-7 flex items-center gap-2 sm:gap-3">
            <div className="rounded-full bg-[var(--domain-gold,#C4A054)]/10 p-2 sm:p-3 transition-all duration-300 hover:bg-[var(--domain-gold,#C4A054)]/20">
              <div className="hidden sm:block">
                <MapPin className="text-[var(--domain-gold,#C4A054)]" size={24} />
              </div>
              <div className="sm:hidden">
                <MapPin className="text-[var(--domain-gold,#C4A054)]" size={18} />
              </div>
            </div>
          </div>
          <div className="divide-y divide-[var(--domain-border)]">
            {places.map((row, index) => (
              <div
                key={row.place}
                className="group grid grid-cols-[1fr_auto] gap-2 sm:gap-5 py-2 sm:py-5 transition-all duration-300 hover:bg-[var(--domain-surface,#ebe4d6)] hover:px-4 -mx-4"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <span className="text-xs sm:text-base transition-colors duration-300 group-hover:text-[var(--domain-gold,#C4A054)]">{row.place}</span>
                <strong className="text-xs sm:text-base transition-colors duration-300 group-hover:text-[var(--domain-gold,#C4A054)]">{row.time}</strong>
              </div>
            ))}
          </div>
          <EdgeButton
            className="mt-4 sm:mt-8 self-start btn-border-fill w-full text-xs sm:text-base py-2 sm:py-3"
            onClick={() => enquire("Schedule a site visit")}
          >
            <span className="flex items-center gap-2">
              Schedule site visit
              <div className="hidden sm:block">
                <ArrowRight size={15} />
              </div>
              <div className="sm:hidden">
                <ArrowRight size={12} />
              </div>
            </span>
          </EdgeButton>
        </div>
      </div>
    </EdgeSection>
  );
}
