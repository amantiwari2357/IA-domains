"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { siteData } from "@/site/lib/site-data";

export default function Hero() {
  const { hero } = siteData;
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const progress = Math.min(scrollY / vh, 1);

  const videoScale = reducedMotion ? 1 : 1 + progress * 0.12;
  const videoY = reducedMotion ? 0 : progress * 80;
  const contentOpacity = Math.max(0, 1 - progress * 1.4);
  const contentY = reducedMotion ? 0 : progress * -24;

  return (
    <>
      <div data-track-section="hero" className="fixed inset-0 z-[1] h-[100dvh] w-full">
        <div className="absolute inset-0 overflow-hidden">
          <video
            autoPlay
            muted
            loop
            playsInline
            poster={hero.poster}
            className="absolute inset-0 w-full h-full object-cover object-center"
            style={{
              transform: `translate3d(0, ${videoY}px, 0) scale(${videoScale})`,
            }}
          >
            <source src={hero.video} type="video/mp4" />
          </video>
          {/* Single uniform overlay — same look for headline + scroll areas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(10,3,16,0.88) 0%, rgba(10,3,16,0.72) 42%, rgba(10,3,16,0.55) 100%)",
            }}
          />
        </div>

        <div
          className="relative z-20 h-full flex items-start"
          style={{
            opacity: contentOpacity,
            transform: `translate3d(0, ${contentY}px, 0)`,
          }}
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 sm:pt-32 lg:pt-36">
            <div className="max-w-2xl">
              <p className="text-gold-light text-xs tracking-[0.3em] uppercase mb-4 sm:mb-5 font-medium">
                {hero.eyebrow}
              </p>
              <h1 className="font-serif text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white font-medium leading-[1.15] mb-4 sm:mb-6 break-words">
                {hero.title}
                <br />
                <span className="text-gold-light italic">{hero.titleAccent}</span>
              </h1>
              <p className="text-white/75 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 sm:mb-10 max-w-lg">
                {hero.subtitle}
              </p>
              <div className="relative z-30 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 sm:px-8 py-3 sm:py-3.5 bg-gold-light text-burgundy-dark font-semibold text-sm rounded-full hover:bg-gold transition-colors"
                >
                  Enquire Now
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 sm:px-8 py-3 sm:py-3.5 border border-gold-light/60 text-gold-light font-semibold text-sm rounded-full hover:bg-gold-light/10 transition-colors"
                >
                  View Projects
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-[max(1.25rem,env(safe-area-inset-bottom))] left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-white/40 pointer-events-none"
          style={{ opacity: Math.max(0, 1 - progress * 2.5) }}
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent animate-pulse" />
        </div>
      </div>

      <div className="relative z-0 h-[100dvh]" aria-hidden="true" />
    </>
  );
}
