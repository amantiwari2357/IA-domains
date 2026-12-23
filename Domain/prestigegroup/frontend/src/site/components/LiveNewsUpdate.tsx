"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAutoRotate } from "@/site/hooks/useAutoRotate";

/** CMS-driven later — keep empty so M3M seed news never shows on Lodha. */
const NEWS_ITEMS: Array<{ title: string; description: string; date: string }> = [];

function ArrowButton({
  direction,
  onClick,
  label,
}: {
  direction: "prev" | "next";
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="w-10 h-10 rounded-full border border-white/20 text-white/60 flex items-center justify-center hover:border-gold/50 hover:text-gold-light transition-colors"
    >
      <svg
        className="w-4 h-4"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.75}
      >
        {direction === "prev" ? (
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        ) : (
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        )}
      </svg>
    </button>
  );
}

export default function LiveNewsUpdate() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    function updatePerView() {
      const width = window.innerWidth;
      if (width < 640) setPerView(1);
      else if (width < 1024) setPerView(2);
      else setPerView(3);
    }

    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const pageCount = Math.max(1, Math.ceil(NEWS_ITEMS.length / perView));
  const currentPage = Math.min(page, pageCount - 1);

  useEffect(() => {
    setPage(0);
  }, [perView]);

  const scrollToPage = useCallback(
    (nextPage: number) => {
      const el = trackRef.current;
      if (!el) return;
      const card = el.querySelector<HTMLElement>("[data-news-card]");
      if (!card) return;
      const styles = window.getComputedStyle(el);
      const gap = Number.parseFloat(styles.columnGap || styles.gap || "20") || 20;
      const step = (card.offsetWidth + gap) * perView;
      el.scrollTo({ left: nextPage * step, behavior: "smooth" });
      setPage(nextPage);
    },
    [perView]
  );

  const goPrev = useCallback(() => {
    scrollToPage(currentPage <= 0 ? pageCount - 1 : currentPage - 1);
  }, [currentPage, pageCount, scrollToPage]);

  const goNext = useCallback(() => {
    scrollToPage(currentPage >= pageCount - 1 ? 0 : currentPage + 1);
  }, [currentPage, pageCount, scrollToPage]);

  useAutoRotate(pageCount, goNext, 5000, pageCount > 1);

  if (!NEWS_ITEMS.length) return null;

  return (
    <section className="py-16 lg:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 lg:mb-10">
          <div>
            <p className="text-gold text-xs tracking-[0.25em] uppercase mb-2 font-semibold">
              In The Media
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium">
              Live News Update
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <ArrowButton direction="prev" onClick={goPrev} label="Previous news" />
            <ArrowButton direction="next" onClick={goNext} label="Next news" />
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-1"
        >
          {NEWS_ITEMS.map((item) => (
            <article
              key={`${item.title}-${item.date}`}
              data-news-card
              className="group snap-start shrink-0 w-[85%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] flex flex-col rounded-2xl p-6 lg:p-7 min-h-[250px] bg-[#15121A] border border-white/10 hover:border-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.1)] transition-all duration-300"
            >
              <h3 className="font-serif text-white text-lg sm:text-xl font-medium leading-snug mb-3 group-hover:text-gold-light transition-colors">
                {item.title}
              </h3>
              <div className="h-px w-12 bg-gold/50 mb-4" />
              <p className="text-muted text-sm leading-relaxed line-clamp-3 flex-1">
                {item.description}
              </p>
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
                <time className="text-gold-light/80 text-xs tracking-wide">
                  {item.date}
                </time>
                <span
                  className="text-white/40 group-hover:text-gold-light transition-colors"
                  aria-hidden="true"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.75}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                    />
                  </svg>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
