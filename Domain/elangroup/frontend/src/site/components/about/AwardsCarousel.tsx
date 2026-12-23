"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useAutoRotate } from "@/site/hooks/useAutoRotate";

export type AwardItem = {
  title: string;
  winner: string;
  hostedBy: string;
  image: string;
};

function AwardCard({ award }: { award: AwardItem }) {
  return (
    <article className="group h-full overflow-hidden rounded-xl border border-gold/40 bg-white/[0.02] transition-colors duration-300 hover:border-gold">
      <div className="relative aspect-[16/10] overflow-hidden bg-white/[0.04]">
        {/* Base image — slides out on hover */}
        <Image
          src={award.image}
          alt={award.title}
          fill
          className="award-img-base object-cover"
          sizes="(max-width: 768px) 90vw, 33vw"
        />
        {/* Overlay image — slides in blurred, clears when animation ends */}
        <Image
          src={award.image}
          alt=""
          fill
          aria-hidden="true"
          className="award-img-overlay z-[1] object-cover"
          sizes="(max-width: 768px) 90vw, 33vw"
        />
      </div>
      <div className="p-5 text-center">
        <p className="text-white/70 text-sm mb-3">{award.title}</p>
        <h3 className="font-serif text-xl sm:text-2xl text-white mb-4 leading-tight">
          {award.winner}
        </h3>
        <div className="flex items-center justify-center gap-2 flex-wrap">
          <span className="text-white/50 text-xs sm:text-sm">Hosted By</span>
          <span className="font-serif text-gold-light text-lg sm:text-xl">{award.hostedBy}</span>
        </div>
      </div>
    </article>
  );
}

export default function AwardsCarousel({ items }: { items: AwardItem[] }) {
  const [perView, setPerView] = useState(3);
  const [page, setPage] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    function update() {
      if (window.matchMedia("(max-width: 640px)").matches) setPerView(1);
      else if (window.matchMedia("(max-width: 1024px)").matches) setPerView(2);
      else setPerView(3);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const pageCount = Math.max(1, Math.ceil(items.length / perView));

  useEffect(() => {
    setPage((p) => Math.min(p, pageCount - 1));
  }, [pageCount]);

  const visible =
    items.length === 0
      ? []
      : Array.from({ length: Math.min(perView, items.length) }, (_, i) => {
          const index = (page * perView + i) % items.length;
          return items[index]!;
        });

  const goPrev = useCallback(
    () => setPage((p) => (p === 0 ? pageCount - 1 : p - 1)),
    [pageCount]
  );
  const goNext = useCallback(
    () => setPage((p) => (p + 1) % pageCount),
    [pageCount]
  );

  useAutoRotate(pageCount, goNext, 4500, pageCount > 1 && !paused);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div
        key={`${page}-${perView}`}
        className={`grid gap-5 ${
          perView === 1 ? "grid-cols-1" : perView === 2 ? "grid-cols-2" : "grid-cols-3"
        }`}
      >
        {visible.map((award, i) => (
          <div
            key={`${award.title}-${page}-${i}`}
            className={
              i === 0
                ? "animate-fade-up"
                : i === 1
                  ? "animate-fade-up-delay-1"
                  : "animate-fade-up-delay-2"
            }
          >
            <AwardCard award={award} />
          </div>
        ))}
      </div>

      {pageCount > 1 && (
        <div className="flex items-center justify-between mt-10">
          <div className="flex items-center gap-2.5">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                className="p-1"
                aria-label={`Awards slide ${i + 1}`}
              >
                {page === i ? (
                  <span className="block w-2.5 h-2.5 rotate-45 bg-gold-light shadow-[0_0_8px_rgba(221,189,129,0.7)]" />
                ) : (
                  <span className="block w-2 h-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors" />
                )}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={goPrev}
              className="text-gold-light/70 hover:text-gold-light p-1 transition-colors"
              aria-label="Previous awards"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={goNext}
              className="text-gold-light/70 hover:text-gold-light p-1 transition-colors"
              aria-label="Next awards"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
