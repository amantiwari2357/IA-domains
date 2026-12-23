"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { homeData } from "@/site/lib/home-data";

export default function Hero() {
  const { hero } = homeData;
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const onMq = () => setIsMobile(mq.matches);
    mq.addEventListener("change", onMq);

    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const progress = Math.min(scrollY / vh, 1);
  const videoScale = reducedMotion ? 1 : 1 + progress * 0.12;
  const videoY = reducedMotion ? 0 : progress * 80;
  const contentOpacity = Math.max(0, 1 - progress * 1.4);
  const contentY = reducedMotion ? 0 : progress * -24;

  return (
    <>
      <div className="fixed inset-0 z-[1] h-[100dvh] w-full">
        <div className="absolute inset-0 overflow-hidden">
          <video
            key={isMobile ? "mobile" : "desktop"}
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
            <source src={isMobile ? hero.videoMobile : hero.video} type="video/mp4" />
          </video>
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,3,16,0.55) 0%, rgba(10,3,16,0.25) 45%, rgba(10,3,16,0.7) 100%)",
            }}
          />
        </div>

        <div
          className="relative z-20 h-full flex items-center"
          style={{
            opacity: contentOpacity,
            transform: `translate3d(0, ${contentY}px, 0)`,
          }}
        >
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 sm:pt-0">
            <h1 className="font-serif text-[2.35rem] sm:text-6xl md:text-7xl lg:text-[6.5rem] text-white font-medium tracking-[0.04em] sm:tracking-[0.08em] leading-[1.05] mb-6 sm:mb-10 break-words">
              {hero.title}
            </h1>
            <Link
              href={hero.ctaHref}
              className="relative z-30 inline-flex items-center gap-3 px-6 py-3 sm:px-8 sm:py-3.5 border border-gold-light/80 text-gold-light text-xs sm:text-sm tracking-[0.2em] uppercase hover:bg-gold-light hover:text-burgundy-dark transition-colors"
            >
              {hero.cta}
              <svg width="9" height="9" viewBox="0 0 9 9" fill="none" aria-hidden="true">
                <path d="M1 8L8 1M8 1H2.5M8 1V6.5" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
      <div className="h-[100dvh]" aria-hidden="true" />
    </>
  );
}
