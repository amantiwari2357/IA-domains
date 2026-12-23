"use client";

import { useEffect, useRef, useState } from "react";
import { siteData } from "@/site/lib/site-data";

type VideoTestimonial = (typeof siteData.videoTestimonials)[number];

const INITIAL_GRID = 3;
const PAGE_STEP = 3;

function PlayIcon({ className }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}

function TestimonialCard({
  item,
  playing,
  onPlay,
  onStop,
  className = "",
}: {
  item: VideoTestimonial;
  playing: boolean;
  onPlay: () => void;
  onStop: () => void;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Seek to a short offset so each card shows a unique frame from its own video
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const showFrame = () => {
      if (!playing && el.readyState >= 1) {
        try {
          el.currentTime = Math.min(0.35, (el.duration || 1) * 0.05);
        } catch {
          /* ignore seek errors before metadata */
        }
      }
    };

    el.addEventListener("loadedmetadata", showFrame);
    if (el.readyState >= 1) showFrame();
    return () => el.removeEventListener("loadedmetadata", showFrame);
  }, [item.video, playing]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (playing) {
      void el.play().catch(() => onStop());
    } else {
      el.pause();
      try {
        el.currentTime = Math.min(0.35, (el.duration || 1) * 0.05);
      } catch {
        el.currentTime = 0;
      }
    }
  }, [playing, onStop]);

  return (
    <article
      className={`group relative flex flex-col rounded-2xl overflow-hidden border border-white/6 transition-all duration-500 hover:border-gold/40 hover:shadow-[0_0_48px_rgba(221,189,129,0.12)] ${className}`}
      style={{
        background:
          "linear-gradient(160deg, rgba(55, 30, 80, 0.9) 0%, rgba(20, 12, 28, 0.98) 50%, rgba(10, 8, 14, 1) 100%)",
      }}
    >
      <div className="relative aspect-3/4 overflow-hidden bg-black/40">
        <video
          ref={videoRef}
          src={item.video}
          className="absolute inset-0 h-full w-full object-cover"
          playsInline
          muted={!playing}
          controls={playing}
          onEnded={onStop}
          preload="metadata"
        />

        {!playing && (
          <>
            <div
              className="absolute inset-x-0 bottom-0 h-[45%] pointer-events-none"
              style={{
                background:
                  "linear-gradient(to top, #0a0310 0%, rgba(10,3,16,0.92) 35%, rgba(10,3,16,0.45) 70%, transparent 100%)",
              }}
              aria-hidden="true"
            />

            <button
              type="button"
              onClick={onPlay}
              className="absolute inset-0 flex items-center justify-center"
              aria-label={`Play testimonial from ${item.name}`}
            >
              <span className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-light flex items-center justify-center shadow-lg shadow-black/40 transition-transform duration-300 group-hover:scale-110 group-hover:bg-gold">
                <PlayIcon className="w-4 h-4 sm:w-5 sm:h-5 text-burgundy-dark ml-0.5" />
              </span>
            </button>

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 pointer-events-none">
              <p className="font-serif text-gold-light text-lg sm:text-xl font-medium leading-tight mb-1">
                {item.name}
              </p>
              <p className="text-white/55 text-xs sm:text-sm leading-snug">{item.role}</p>
            </div>
          </>
        )}
      </div>
    </article>
  );
}

export default function Testimonials() {
  const items = siteData.videoTestimonials;
  const [expanded, setExpanded] = useState(false);
  const [visibleCount, setVisibleCount] = useState(INITIAL_GRID);
  const [playingId, setPlayingId] = useState<string | null>(null);

  // Unique videos only in marquee (no duplicated set)
  const marqueeItems = items;
  const gridItems = items.slice(0, visibleCount);
  const canLoadMore = visibleCount < items.length;

  const stopPlaying = () => setPlayingId(null);

  if (!items.length) return null;

  const handleViewMore = () => {
    setExpanded(true);
    setVisibleCount(INITIAL_GRID);
    setPlayingId(null);
  };

  const handleNextPage = () => {
    setVisibleCount((n) => Math.min(n + PAGE_STEP, items.length));
    setPlayingId(null);
  };

  return (
    <section className="py-20 lg:py-28 bg-[#0a0310] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 lg:mb-16">
        <div className="text-center">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-3 font-semibold">
            Testimonials
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] text-white font-medium leading-tight">
            Their Words, Our Promise
          </h2>
        </div>
      </div>

      {!expanded ? (
        <>
          <div className="relative">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 z-10 bg-linear-to-r from-[#0a0310] to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 z-10 bg-linear-to-l from-[#0a0310] to-transparent"
              aria-hidden="true"
            />

            <div className="overflow-x-auto scrollbar-hide">
              <div className="flex gap-5 lg:gap-6 px-4 sm:px-6 lg:px-8 w-max mx-auto">
                {marqueeItems.map((item) => (
                  <TestimonialCard
                    key={item.video}
                    item={item}
                    className="w-[260px] sm:w-[300px] lg:w-[320px] shrink-0"
                    playing={playingId === item.video}
                    onPlay={() => setPlayingId(item.video)}
                    onStop={stopPlaying}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="mt-10 lg:mt-14 text-center px-4">
            <button
              type="button"
              onClick={handleViewMore}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gold/50 text-gold-light text-xs tracking-[0.2em] uppercase hover:bg-gold/10 transition-colors"
            >
              View More
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
          </div>
        </>
      ) : (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
            {gridItems.map((item) => (
              <TestimonialCard
                key={item.video}
                item={item}
                playing={playingId === item.video}
                onPlay={() => setPlayingId(item.video)}
                onStop={stopPlaying}
              />
            ))}
          </div>

          <div className="mt-10 lg:mt-12 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            {canLoadMore ? (
              <button
                type="button"
                onClick={handleNextPage}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-gold/50 text-gold-light text-xs tracking-[0.2em] uppercase hover:bg-gold/10 transition-colors"
              >
                Next Page
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setExpanded(false);
                setVisibleCount(INITIAL_GRID);
                setPlayingId(null);
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/25 text-white/70 text-xs tracking-[0.2em] uppercase hover:bg-white/5 transition-colors"
            >
              Show Less
            </button>
          </div>

          <p className="mt-4 text-center text-white/35 text-xs tracking-wide">
            Showing {Math.min(visibleCount, items.length)} of {items.length}
          </p>
        </div>
      )}
    </section>
  );
}
