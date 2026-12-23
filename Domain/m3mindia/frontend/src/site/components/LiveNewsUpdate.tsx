"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useAutoRotate } from "@/site/hooks/useAutoRotate";

const NEWS_ITEMS = [
  {
    title: "Structural Shift Towards Premium Luxury Housing",
    description:
      "M3M India aligns with CareEdge Ratings' report highlighting a structural shift toward premium and luxury housing, driven...",
    date: "29 August 2026",
  },
  {
    title: "Haryana RERA Grants Key Project Extension",
    description:
      "M3M India acknowledges Haryana RERA's four-month deadline extension for real estate projects, offering crucial operation...",
    date: "12 August 2026",
  },
  {
    title: "Property Prices And Rental Yields Surge",
    description:
      "M3M India notes simultaneous appreciation in capital values and rental returns across key metropolitan hubs, highlightin...",
    date: "05 August 2026",
  },
  {
    title: "RBI Policy Decisions Support Realty Stability",
    description:
      "M3M India tracks the Reserve Bank of India policy updates, noting how stable interest rate regimes foster homebuyer conf...",
    date: "05 August 2026",
  },
  {
    title: "Global Peace Stability Fuels Market Confidence",
    description:
      "M3M India highlights how macroeconomic stability and favorable market conditions strengthen buyer appetite, bolstering I...",
    date: "03 August 2026",
  },
  {
    title: "Pankaj Bansal Outlines National Growth Playbook",
    description:
      "M3M India promoter Pankaj Bansal aligns business strategy with national economic priorities, driving sustainable urban d...",
    date: "01 August 2026",
  },
  {
    title: "M3M Investments Fuel Capital Financial Center",
    description:
      "M3M India commits six hundred crore rupees to develop Capital Financial Center, creating a future-ready commercial nucle...",
    date: "30 July 2026",
  },
  {
    title: "Major Commercial Hub Planned In Gurugram",
    description:
      "M3M India announces a major six hundred crore investment in Gurugram, reinforcing its vision to expand high-yield premiu...",
    date: "30 July 2026",
  },
  {
    title: "M3M Commits Capital For Gurugram Project",
    description:
      "M3M India commits six hundred crore rupees to develop Capital Financial Center, creating a future-ready commercial nucle...",
    date: "30 July 2026",
  },
  {
    title: "Panipat Emerges As Key Real Estate Hub",
    description:
      "M3M India notes how infrastructure, regional connectivity, and industrial growth are establishing Panipat as a highly at...",
    date: "28 July 2026",
  },
  {
    title: "Gurugram Airport Metro Project Takes Shape",
    description:
      "M3M India welcomes the progress on Gurugram's underground Airport Express Metro plan, which promises seamless regional c...",
    date: "27 July 2026",
  },
  {
    title: "Gurugram Crosses Major Commercial Office Milestone",
    description:
      "M3M India highlights Gurugram's emergence as North India's largest commercial hub, driven by robust corporate demand for...",
    date: "26 July 2026",
  },
] as const;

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
