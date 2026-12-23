"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";
import { DOMAIN_SLUG, API_BASE_URL, API_VERSION } from "@/site/api/env";

interface LocalityItem {
  id: string;
  name: string;
  corridorType?: string;
  avgPrice?: string;
  projectsCount?: number;
  image: string;
  link: string;
}

export default function LocalitySection({ initialData }: { initialData?: any }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState(initialData || null);

  useEffect(() => {
    if (initialData?.items && Array.isArray(initialData.items) && initialData.items.length > 0) {
      setData(initialData);
      return;
    }
    const base = API_BASE_URL.replace(/\/+$/, "").replace(/\/api$/i, "");
    fetch(`${base}/api/${API_VERSION}/public/domains/${DOMAIN_SLUG}/content/?key=signature-address`)
      .then((res) => (res.ok ? res.json() : []))
      .then((rows) => {
        const item = Array.isArray(rows) ? rows.find((r: any) => r.key === "signature-address") : null;
        if (item?.body) {
          setData(item.body);
        }
      })
      .catch(() => {});
  }, [initialData]);

  const title = data?.heading || "Find Your Signature Address";
  const localities: LocalityItem[] = Array.isArray(data?.items) ? data.items : [];

  const scrollLeft = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: -320, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: 320, behavior: "smooth" });
    }
  };

  if (!localities || localities.length === 0) {
    return null;
  }

  return (
    <section className="relative py-12 sm:py-16 bg-[#fbfcfb] text-gray-900 border-t border-gray-200/80">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header: Title on left, Chevron Arrows on right */}
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <h2
            className="text-3xl sm:text-4xl font-serif font-normal text-gray-900 tracking-tight"
            style={{ fontFamily: "var(--font-austin), var(--font-playfair), Georgia, serif" }}
          >
            {title}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={scrollLeft}
              aria-label="Previous localities"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-700 shadow-sm transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={scrollRight}
              aria-label="Next localities"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-gray-200 bg-white hover:bg-gray-50 flex items-center justify-center text-gray-600 hover:text-gray-900 shadow-sm transition-colors cursor-pointer"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Localities Track (Scrollable with 4 cards visible on desktop) */}
        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-2"
        >
          {localities.map((loc) => (
            <Link
              key={loc.id}
              href={loc.link}
              className="group shrink-0 w-[84%] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] snap-start bg-white rounded-2xl border border-gray-200/90 hover:border-gray-300 p-2 sm:p-2.5 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between cursor-pointer"
            >
              {/* Image with dark gradient and on-image labels */}
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden">
                <Image
                  src={loc.image}
                  alt={loc.name}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 84vw, (max-width: 1024px) 50vw, 25vw"
                />
                {/* Gradient for text contrast */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />

                {/* Locality Title & Corridor Tagline */}
                <div className="absolute bottom-2.5 left-3 right-3 z-10">
                  <h3 className="text-white text-sm sm:text-base font-bold tracking-tight drop-shadow-md leading-snug group-hover:text-[#acd58c] transition-colors">
                    {loc.name}
                  </h3>
                  {loc.corridorType && (
                    <p className="text-[#acd58c] text-[10px] sm:text-[11px] font-semibold tracking-wide drop-shadow-sm mt-0.5 leading-tight">
                      ({loc.corridorType})
                    </p>
                  )}
                </div>
              </div>

              {/* Bottom Projects Action Indicator */}
              <div className="mt-2.5 pt-0.5">
                <div className="w-full py-2 sm:py-2.5 px-3 rounded-xl border border-blue-100 group-hover:border-blue-300 bg-white group-hover:bg-slate-50 text-slate-700 group-hover:text-slate-900 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
                  <span>{loc.projectsCount} New Projects</span>
                  <span className="text-[#ea580c] group-hover:translate-x-1 font-bold text-base leading-none transition-transform">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
