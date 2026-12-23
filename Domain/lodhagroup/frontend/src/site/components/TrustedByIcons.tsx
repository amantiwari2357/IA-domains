"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { siteData } from "@/site/lib/site-data";
import { useAutoRotate } from "@/site/hooks/useAutoRotate";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";

function CelebrityCard({
  name,
  title,
  quote,
  image,
  brand,
}: {
  name: string;
  title: string;
  quote: string;
  image: string;
  brand: string;
}) {
  return (
    <article
      className="group relative flex h-full min-h-[220px] sm:min-h-[240px] rounded-2xl overflow-hidden border border-white/[0.06] transition-all duration-500 hover:border-purple-500/40 hover:shadow-[0_0_48px_rgba(139,92,246,0.12)]"
      style={{
        background:
          "linear-gradient(135deg, rgba(55, 30, 80, 0.85) 0%, rgba(20, 12, 28, 0.95) 45%, rgba(10, 8, 14, 1) 100%)",
      }}
    >
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(500px circle at 70% 50%, rgba(139, 92, 246, 0.12) 0%, transparent 55%)",
        }}
        aria-hidden="true"
      />

      <div className="relative w-[38%] sm:w-[42%] shrink-0 flex items-end justify-center overflow-hidden">
        <div className="relative w-full h-full min-h-[220px] sm:min-h-[240px]">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
            sizes="(max-width: 640px) 40vw, 200px"
          />
        </div>
      </div>

      <div className="relative flex flex-col flex-1 py-5 pr-5 pl-2 sm:py-6 sm:pr-6 sm:pl-3 min-w-0">
        <div className="flex justify-end mb-3 sm:mb-4">
          <span className="font-serif text-gold-light/80 text-sm sm:text-base tracking-widest">
            {brand}
          </span>
        </div>

        <p className="text-white/75 text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6 flex-1">
          <span className="text-white/40 text-lg leading-none mr-1">&ldquo;</span>
          {quote}
          <span className="text-white/40 text-lg leading-none ml-0.5">&rdquo;</span>
        </p>

        <div>
          <p className="font-serif text-gold-light text-base sm:text-lg font-medium leading-tight mb-1">
            {name}
          </p>
          <p className="text-white/40 text-[11px] sm:text-xs">{title}</p>
        </div>
      </div>
    </article>
  );
}

const MAX_PER_ROW = 3;

export default function TrustedByIcons() {
  const theme = useSiteTheme();
  const brand = theme.name || siteData.brand.name;
  const items = siteData.trustedByIcons;
  const [start, setStart] = useState(0);
  const [perRow, setPerRow] = useState(1);

  useEffect(() => {
    function updatePerRow() {
      const width = window.innerWidth;
      if (width < 768) setPerRow(1);
      else if (width < 1024) setPerRow(2);
      else setPerRow(MAX_PER_ROW);
    }
    updatePerRow();
    window.addEventListener("resize", updatePerRow);
    return () => window.removeEventListener("resize", updatePerRow);
  }, []);

  const visible =
    items.length <= perRow
      ? items
      : Array.from({ length: perRow }, (_, i) => items[(start + i) % items.length]);

  const goNext = useCallback(() => {
    if (!items.length) return;
    setStart((s) => (s + 1) % items.length);
  }, [items.length]);

  useAutoRotate(items.length, goNext, 4500, items.length > perRow);

  if (!items.length) return null;

  return (
    <section className="relative py-14 sm:py-20 lg:py-28 bg-[#0a0310] text-white overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23ffffff' d='M11 5h2v14h-2zm-7 7h14v2H4z'/%3E%3C/svg%3E\")",
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] text-white font-medium text-center mb-12 lg:mb-16">
          Trusted By Icons
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {visible.map((item, i) => (
            <CelebrityCard
              key={`${item.name}-${start}-${i}`}
              name={item.name}
              title={item.title}
              quote={item.quote}
              image={item.image}
              brand={brand}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
