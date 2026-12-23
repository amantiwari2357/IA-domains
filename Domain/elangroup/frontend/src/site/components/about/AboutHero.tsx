"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { aboutData } from "@/site/lib/about-data";

function PlayIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 35 35" fill="none" aria-hidden="true">
      <path
        d="M29.8842 11.6214L15.9746 1.42181C14.8882 0.626264 13.6027 0.147096 12.2606 0.0374155C10.9185 -0.0722649 9.57229 0.191827 8.37111 0.800417C7.16994 1.40901 6.16075 2.33832 5.4554 3.48536C4.75006 4.63239 4.37611 5.95234 4.37501 7.29889V27.7083C4.37291 29.0561 4.74491 30.3781 5.44958 31.5271C6.15426 32.6761 7.16396 33.607 8.36631 34.2162C9.56866 34.8254 10.9165 35.089 12.2597 34.9776C13.603 34.8662 14.889 34.3843 15.9746 33.5854L29.8842 23.3858C30.8071 22.7084 31.5576 21.8233 32.0749 20.802C32.5922 19.7808 32.8618 18.652 32.8618 17.5072C32.8618 16.3624 32.5922 15.2337 32.0749 14.2124C31.5576 13.1911 30.8071 12.306 29.8842 11.6287V11.6214Z"
        fill="white"
      />
    </svg>
  );
}

export default function AboutHero() {
  const { hero } = aboutData;
  const [videoOpen, setVideoOpen] = useState(false);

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
      <section className="relative min-h-[78vh] lg:min-h-[92vh] lg:max-h-[1100px] flex items-center overflow-hidden">
        {/* Desktop banner */}
        <Image
          src={hero.image}
          alt="About Elan"
          fill
          priority
          className="hidden sm:block object-cover object-center"
          sizes="100vw"
        />
        {/* Mobile banner */}
        <Image
          src={hero.imageMobile}
          alt="About Elan"
          fill
          priority
          className="sm:hidden object-cover object-center"
          sizes="100vw"
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/45 sm:bg-black/35" aria-hidden="true" />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,3,16,0.55) 0%, rgba(10,3,16,0.2) 40%, rgba(10,3,16,0.65) 100%)",
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:pt-24 sm:py-24 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-start">
            <div className="lg:col-span-8 text-center lg:text-left">
              <h1 className="font-serif text-[1.85rem] sm:text-5xl md:text-6xl lg:text-[4.5rem] text-white font-medium leading-[1.15] max-w-4xl mx-auto lg:mx-0">
                {hero.title}
                <br />
                {hero.titleAccent}
              </h1>
            </div>

            <div className="lg:col-span-4 flex justify-center lg:justify-end lg:pt-8">
              <button
                type="button"
                onClick={() => setVideoOpen(true)}
                className="relative flex items-center justify-center w-[88px] h-[88px] sm:w-[115px] sm:h-[115px] rounded-full group"
                aria-label="Play about video"
              >
                <span
                  className="absolute inset-0 rounded-full bg-gold-light/80 animate-pulse-border"
                  aria-hidden="true"
                />
                <span className="absolute inset-0 rounded-full bg-gold-light transition-transform duration-200 group-hover:scale-95" />
                <span className="relative z-10 pl-1">
                  <PlayIcon />
                </span>
              </button>
            </div>
          </div>

          <div className="mt-10 lg:mt-16 grid lg:grid-cols-12">
            <div className="lg:col-span-5 lg:col-start-8 text-center lg:text-left">
              <p className="text-white/75 text-sm sm:text-base leading-relaxed">
                {hero.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      {videoOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="About Elan video"
          onClick={() => setVideoOpen(false)}
        >
          <button
            type="button"
            onClick={() => setVideoOpen(false)}
            className="absolute top-5 right-5 text-white/80 hover:text-white text-sm tracking-widest uppercase"
          >
            Close
          </button>
          <div
            className="relative w-full max-w-5xl aspect-video rounded-lg overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={hero.videoUrl}
              title="About Elan Group"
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
