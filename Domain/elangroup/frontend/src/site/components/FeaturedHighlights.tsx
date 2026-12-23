"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { homeData } from "@/site/lib/home-data";

export default function FeaturedHighlights() {
  const [openVideo, setOpenVideo] = useState<string | null>(null);

  useEffect(() => {
    if (!openVideo) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenVideo(null);
    }
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [openVideo]);

  return (
    <>
      <div className="space-y-0">
        {homeData.highlights.map((item, index) => (
          <section
            key={item.title}
            className="relative h-[70vh] min-h-[420px] sm:h-[85vh] sm:min-h-[560px] lg:h-[95vh] lg:min-h-[725px] flex items-end overflow-hidden"
          >
            <Image
              src={item.image}
              alt={item.title}
              fill
              className="object-cover"
              sizes="100vw"
              priority={index === 0}
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,3,16,0.25) 0%, rgba(10,3,16,0.55) 45%, rgba(10,3,16,0.92) 100%)",
              }}
              aria-hidden="true"
            />

            <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-20 lg:py-28">
              <div className={`max-w-3xl ${index % 2 === 1 ? "lg:ml-auto lg:text-right" : ""}`}>
                <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.75rem] text-white font-medium leading-tight mb-5">
                  {item.title}
                </h2>
                <p className="text-white/70 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 lg:mb-10">
                  {item.body}
                </p>
                <div
                  className={`flex flex-wrap items-center gap-4 ${
                    index % 2 === 1 ? "lg:justify-end" : ""
                  }`}
                >
                  <Link
                    href={item.href}
                    className="inline-flex px-6 py-2.5 bg-gold-light text-burgundy-dark text-xs font-semibold tracking-[0.15em] uppercase hover:bg-gold transition-colors"
                  >
                    Discover More
                  </Link>
                  {"videoUrl" in item && typeof item.videoUrl === "string" && (
                    <button
                      type="button"
                      onClick={() => setOpenVideo(item.videoUrl as string)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/40 text-white text-xs tracking-[0.15em] uppercase hover:border-gold-light hover:text-gold-light transition-colors"
                    >
                      Watch Film
                    </button>
                  )}
                </div>
              </div>
            </div>
          </section>
        ))}
      </div>

      {openVideo && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpenVideo(null)}
        >
          <button
            type="button"
            className="absolute top-5 right-5 text-white/80 hover:text-white text-sm tracking-widest uppercase"
            onClick={() => setOpenVideo(null)}
          >
            Close
          </button>
          <div
            className="relative w-full max-w-5xl aspect-video rounded-lg overflow-hidden bg-black"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              src={openVideo}
              title="Project film"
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
