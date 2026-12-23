"use client";

import { CirclePlay, X } from "@/site/components/edge/icons";
import { asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { GalleryArtwork } from "./artworks";
import { EdgeButton } from "./EdgeButton";
import { useEnquire } from "./EnquireProvider";

export default function EdgeTour() {
  const { enquire } = useEnquire();
  const { body } = useDomainContent("tour");
  const kicker = asString(body?.kicker, siteData.tour.kicker);
  const title = asString(body?.title, siteData.tour.title);
  const note = asString(body?.note, siteData.tour.note);
  const video = asString(body?.video);

  return (
    <section
      id="tour"
      className="relative min-h-[60svh] sm:min-h-[70svh] overflow-hidden bg-[var(--domain-forest,#1F3D30)] text-[var(--domain-forest-fg,#F3EEE3)]"
    >
      <img
        src="https://api.investorsavenue.co.in/api/v1/media/file/?key=HOABL%2Fthe-ridge-mashobra-469faa71.webp"
        alt="Virtual Tour"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-[var(--domain-forest,#1F3D30)]/45" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-5 text-center">
        <h2 className="font-display text-3xl sm:text-5xl lg:text-7xl">{title}</h2>
        <EdgeButton
          size="icon"
          variant="gold"
          className="mt-6 sm:mt-8 !size-12 sm:!size-16 !rounded-full cursor-pointer"
          onClick={() => enquire("Virtual tour access")}
          aria-label="Request virtual tour"
        >
          <div className="hidden sm:block">
            <CirclePlay size={28} />
          </div>
          <div className="sm:hidden">
            <CirclePlay size={20} />
          </div>
        </EdgeButton>
        <p className="mt-4 sm:mt-5 text-xs sm:text-sm text-[var(--domain-forest-fg,#F3EEE3)]/70">{note}</p>
      </div>
    </section>
  );
}
