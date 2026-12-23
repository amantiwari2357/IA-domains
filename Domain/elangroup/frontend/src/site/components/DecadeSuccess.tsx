"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CountUpValue, useCountUpOnView } from "@/site/components/CountUp";
import { homeData } from "@/site/lib/home-data";

export default function DecadeSuccess() {
  const { decade, stats } = homeData;
  const [videoOpen, setVideoOpen] = useState(false);
  const { ref: statsRef, active: statsVisible } = useCountUpOnView<HTMLDivElement>();

  useEffect(() => {
    if (!videoOpen) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setVideoOpen(false);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [videoOpen]);

  return (
    <>
      <section className="relative min-h-[420px] sm:min-h-[520px] flex items-center overflow-hidden">
        <Image
          src={decade.image}
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <p className="text-gold-light text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            {decade.eyebrow}
          </p>
          <button
            type="button"
            onClick={() => setVideoOpen(true)}
            className="group inline-flex flex-col items-center gap-6"
          >
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white uppercase tracking-wide">
              {decade.title}
            </h2>
            <span className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-white/50 text-white group-hover:border-gold-light group-hover:text-gold-light transition-colors">
              <span className="absolute inset-0 rounded-full bg-white/10 animate-pulse-border" />
              <svg width="28" height="28" viewBox="0 0 70 70" fill="currentColor" aria-hidden="true">
                <path d="M28 20L50 35L28 50V20Z" />
              </svg>
            </span>
          </button>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-burgundy border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.5rem] text-white leading-snug text-center max-w-5xl mx-auto mb-10 lg:mb-14">
            {decade.quote}
          </h2>

          <div className="relative w-full aspect-[1944/764] mb-12 lg:mb-16 overflow-hidden">
            <Image
              src={decade.acesImage}
              alt="Elan Group Aces"
              fill
              className="object-contain object-center"
              sizes="(max-width: 1280px) 100vw, 1280px"
              priority
            />
          </div>

          <div ref={statsRef} className="grid sm:grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center px-4 ${i > 0 ? "sm:border-l sm:border-white/15" : ""}`}
              >
                <CountUpValue
                  value={stat.value}
                  active={statsVisible}
                  className="font-serif text-3xl sm:text-4xl text-gold-light"
                />
                <p className="text-white/55 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setVideoOpen(false)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 text-white/80 hover:text-white text-sm tracking-widest uppercase"
            onClick={() => setVideoOpen(false)}
          >
            Close
          </button>
          <div
            className="relative w-full max-w-5xl aspect-video rounded-lg overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={decade.videoUrl}
              title="A Decade of Success"
              className="absolute inset-0 w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </>
  );
}
