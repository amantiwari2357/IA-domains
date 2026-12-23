"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "@/site/components/edge/icons";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { siteData } from "@/site/lib/site-data";
import { GalleryArtwork } from "./artworks";
import { EdgeButton } from "./EdgeButton";
import { EdgeSection } from "./EdgeSection";

export default function EdgeGallery() {
  const [gallery, setGallery] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const [animate, setAnimate] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { body } = useDomainContent("gallery");
  const kicker = asString(body?.kicker, siteData.gallery.kicker);
  const title = asString(body?.title, siteData.gallery.title);
  const slides = asItems<{ title?: string; label?: string; image?: string }>(body, []).length
    ? asItems<{ title?: string; label?: string; image?: string }>(body, [])
    : siteData.gallery.captions.map((title) => ({ title, label: "", image: "" }));
  const count = Math.max(slides.length, 1);
  const index = gallery % count;
  const current = slides[index] || {};
  const caption = current.title || current.label || `View ${index + 1}`;
  const image = current.image || "";

  const handleNext = () => {
    setIsPaused(true);
    setDirection("right");
    setAnimate(true);
    setTimeout(() => {
      setGallery((prev) => (prev + 1) % count);
      setAnimate(false);
      // Resume auto-play after 3 seconds of no interaction
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setIsPaused(false), 3000);
    }, 300);
  };

  const handlePrev = () => {
    setIsPaused(true);
    setDirection("left");
    setAnimate(true);
    setTimeout(() => {
      setGallery((prev) => (prev + count - 1) % count);
      setAnimate(false);
      // Resume auto-play after 3 seconds of no interaction
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setIsPaused(false), 3000);
    }, 300);
  };

  // Auto-play slideshow
  useEffect(() => {
    if (!isPaused && count > 1) {
      const interval = setInterval(() => {
        setDirection("right");
        setAnimate(true);
        setTimeout(() => {
          setGallery((prev) => (prev + 1) % count);
          setAnimate(false);
        }, 300);
      }, 4000); // Change image every 4 seconds

      return () => clearInterval(interval);
    }
  }, [isPaused, count]);

  // Pause auto-play on hover/interaction
  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  // Pause when lightbox is open
  useEffect(() => {
    if (lightbox) {
      setIsPaused(true);
    } else {
      setIsPaused(false);
    }
  }, [lightbox]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <EdgeSection id="gallery" dark title={title}>
      <div className="-mt-12 grid gap-4 lg:grid-cols-[15%_85%]">
        {/* Desktop Sidebar Navigation */}
        <div className="hidden lg:flex flex-col gap-4 mt-42">
          <div className="flex flex-row gap-2">
            <EdgeButton
              size="icon"
              variant="outline"
              className="text-[var(--domain-forest-fg,#F3EEE3)]"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </EdgeButton>
            <EdgeButton
              size="icon"
              variant="outline"
              className="text-[var(--domain-forest-fg,#F3EEE3)]"
              onClick={handleNext}
              aria-label="Next image"
            >
              <ChevronRight />
            </EdgeButton>
          </div>
          <h3 className="font-display text-xl text-[var(--domain-gold,#C4A054)]">{caption}</h3>
        </div>
        <div
          className="relative overflow-hidden border border-[var(--domain-forest-fg,#F3EEE3)]/20"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <button
            type="button"
            className="block w-full cursor-zoom-in text-left overflow-hidden"
            onClick={() => setLightbox(true)}
            aria-label="Open gallery image"
          >
            <div className="relative h-[50vh] sm:h-[60vh] lg:h-[75vh] w-full">
              {image ? (
                <img
                  src={image}
                  alt={caption}
                  className={`h-full w-full object-cover transition-all duration-500 ${
                    animate
                      ? direction === "right"
                        ? "opacity-0 -translate-x-full"
                        : "opacity-0 translate-x-full"
                      : "opacity-100 translate-x-0"
                  }`}
                />
              ) : (
                <GalleryArtwork index={index} />
              )}
            </div>
          </button>
          {/* Mobile Navigation Buttons Overlay */}
          <div className="lg:hidden absolute left-3 right-3 top-1/2 -translate-y-1/2 flex justify-between">
            <EdgeButton
              size="icon"
              variant="outline"
              className="bg-[var(--domain-forest,#1F3D30)]/80 text-[var(--domain-forest-fg,#F3EEE3)] backdrop-blur-sm"
              onClick={handlePrev}
              aria-label="Previous image"
            >
              <ChevronLeft />
            </EdgeButton>
            <EdgeButton
              size="icon"
              variant="outline"
              className="bg-[var(--domain-forest,#1F3D30)]/80 text-[var(--domain-forest-fg,#F3EEE3)] backdrop-blur-sm"
              onClick={handleNext}
              aria-label="Next image"
            >
              <ChevronRight />
            </EdgeButton>
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[var(--domain-forest,#1F3D30)] to-transparent p-4 sm:p-8">
            <div>
              <span className="text-[10px] sm:text-xs uppercase text-[var(--domain-gold,#C4A054)]">
                0{index + 1} / 0{count}
              </span>
              <p className="mt-1 font-display text-lg sm:text-2xl lg:text-4xl">{caption}</p>
              <h3 className="mt-2 font-display text-base sm:text-xl lg:text-3xl text-[var(--domain-gold,#C4A054)]">{title}</h3>
            </div>
          </div>
        </div>
      </div>

      {lightbox ? (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[var(--domain-forest,#1F3D30)]/95 p-2 sm:p-4">
          <div className="relative w-full max-w-4xl max-h-[85vh] sm:max-h-[80vh] overflow-hidden border border-[var(--domain-forest-fg,#F3EEE3)]/30">
            <div className="relative h-[50vh] sm:h-[60vh] w-full">
              {image ? (
                <img
                  src={image}
                  alt={caption}
                  className="h-full w-full object-contain"
                />
              ) : (
                <GalleryArtwork index={index} />
              )}
            </div>
            <div className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2">
              <EdgeButton
                size="icon"
                variant="outline"
                className="text-[var(--domain-forest-fg,#F3EEE3)] bg-[var(--domain-forest,#1F3D30)]/80 backdrop-blur-sm"
                onClick={handlePrev}
                aria-label="Previous image"
              >
                <ChevronLeft />
              </EdgeButton>
            </div>
            <div className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2">
              <EdgeButton
                size="icon"
                variant="outline"
                className="text-[var(--domain-forest-fg,#F3EEE3)] bg-[var(--domain-forest,#1F3D30)]/80 backdrop-blur-sm"
                onClick={handleNext}
                aria-label="Next image"
              >
                <ChevronRight />
              </EdgeButton>
            </div>
            <div className="absolute right-2 sm:right-4 top-2 sm:top-4">
              <EdgeButton
                size="icon"
                variant="gold"
                aria-label="Close gallery"
                onClick={() => setLightbox(false)}
              >
                <X />
              </EdgeButton>
            </div>
          </div>
        </div>
      ) : null}
    </EdgeSection>
  );
}
