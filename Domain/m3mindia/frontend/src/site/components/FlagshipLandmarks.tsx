"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { landingLocation, useFlagshipLandingProperties } from "@/site/services/LandingPage";

export default function FlagshipLandmarks() {
  const { data: flagship = [], isLoading, isError } = useFlagshipLandingProperties();
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || flagship.length <= 1) return;

    const id = window.setInterval(() => {
      const card = el.querySelector<HTMLElement>("a");
      const step = card ? card.offsetWidth + 20 : 300;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft + step >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 4000);

    return () => window.clearInterval(id);
  }, [flagship.length]);

  return (
    <section data-track-section="flagship_landmarks" className="py-14 sm:py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-3">
            Our Flagship Landmarks
          </h2>
          <p className="text-muted text-sm leading-relaxed">
            Each project is a testament to M3M India&apos;s promise to deliver
            premium developments across residential, retail, and commercial
            verticals.
          </p>
        </div>

        {isLoading ? (
          <p className="text-muted text-sm text-center">Loading landmarks...</p>
        ) : isError ? (
          <p className="text-red-400 text-sm text-center">Could not load landmarks.</p>
        ) : flagship.length === 0 ? (
          <p className="text-muted text-sm text-center">No flagship landmarks yet.</p>
        ) : (
          <div ref={trackRef} className="flex gap-5 overflow-x-auto scrollbar-hide pb-4">
            {flagship.map((item) => {
              let image = item.main_image?.trim() ?? "";
              if (image.includes("investorsavenue-assets-prod.s3") || image.includes("s3.amazonaws.com")) {
                try {
                  const u = new URL(image);
                  image = `https://cdn.investorsavenue.co.in${u.pathname}`;
                } catch {
                  image = image.replace(/https?:\/\/[^\/]+/, "https://cdn.investorsavenue.co.in");
                }
              }
              const location = landingLocation(item);
              return (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug || item.id}`}
                  className="flex-shrink-0 w-[min(80vw,20rem)] sm:w-80 group"
                >
                  <div className="relative h-52 rounded-2xl overflow-hidden mb-4 bg-[#0d0d12]">
                    {image ? (
                      <Image
                        src={image}
                        alt={item.title}
                        fill
                        unoptimized={image.startsWith("http")}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="320px"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      {location ? (
                        <p className="text-white/70 text-xs mb-1">{location}</p>
                      ) : null}
                      <h3 className="font-serif text-lg text-white font-medium">
                        {item.title}
                      </h3>
                    </div>
                  </div>
                  <p className="text-muted text-sm leading-relaxed px-1 group-hover:text-gold-light transition-colors line-clamp-2">
                    {item.description}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
