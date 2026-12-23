"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

interface StatItem {
  icon: string;
  value: string;
  title: string;
  titleLine2?: string;
  subtitle: string;
  alt: string;
}

const STATS_DATA: StatItem[] = [
  {
    icon: "/images/signature/icon-families.png",
    value: "41,000+",
    title: "HAPPY FAMILIES",
    subtitle: "HOMES DELIVERED & ONGOING",
    alt: "Happy Families",
  },
  {
    icon: "/images/signature/icon-pipeline.png",
    value: "52+",
    title: "PROJECTS",
    subtitle: "ONE LEGACY OF TRUST",
    alt: "Projects One Legacy of Trust",
  },
  {
    icon: "/images/signature/icon-green-projects.png",
    value: "27",
    title: "GREEN PROJECTS",
    subtitle: "IGBC GOLD & EDGE-CERTIFIED",
    alt: "Green Projects",
  },
  {
    icon: "/images/signature/icon-delivered.png",
    value: "19.2",
    title: "MILLION SQ. FT.",
    titleLine2: "DELIVERED",
    subtitle: "TURNING BLUEPRINTS INTO REALITY",
    alt: "Delivered Space",
  },
  {
    icon: "/images/signature/icon-pipeline.png",
    value: "38+",
    title: "MILLION SQ. FT.",
    titleLine2: "DEVELOPMENT POTENTIAL",
    subtitle: "ROBUST UPCOMING PIPELINE",
    alt: "Upcoming Pipeline",
  },
  {
    icon: "/images/signature/icon-families.png",
    value: "11+",
    title: "YEARS",
    titleLine2: "OF EXCELLENCE",
    subtitle: "DELIVERING TRUST SINCE 2014",
    alt: "Years of Excellence",
  },
  {
    icon: "/images/signature/icon-delivered.png",
    value: "45+",
    title: "PRESTIGIOUS AWARDS",
    titleLine2: "& RECOGNITIONS",
    subtitle: "NATIONALLY ACCLAIMED REALTY BRAND",
    alt: "Awards and Recognitions",
  },
];

export default function Stats() {
  const [visibleCount, setVisibleCount] = useState(4);
  const total = STATS_DATA.length;
  // Triple the data array so infinite loop is seamless in both directions
  const tripleData = [...STATS_DATA, ...STATS_DATA, ...STATS_DATA];

  const [currentIndex, setCurrentIndex] = useState(total);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef<number | null>(null);
  const touchDeltaX = useRef<number>(0);

  // Responsive items visible: 4 on desktop (lg), 2 on tablet (sm), 1 on mobile
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setVisibleCount(4);
      } else if (window.innerWidth >= 640) {
        setVisibleCount(2);
      } else {
        setVisibleCount(1);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const slideNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  }, []);

  const slidePrev = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev - 1);
  }, []);

  // Handle seamless loop wrap-around after transition ends
  const handleTransitionEnd = () => {
    if (currentIndex >= total * 2) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex - total);
    } else if (currentIndex < total) {
      setIsTransitioning(false);
      setCurrentIndex(currentIndex + total);
    }
  };

  // Auto-scroll timer: slides automatically every 2.6 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      slideNext();
    }, 2600);
    return () => clearInterval(interval);
  }, [isPaused, slideNext]);

  // Touch handlers for mobile swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
    touchDeltaX.current = 0;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current;
  };

  const handleTouchEnd = () => {
    if (Math.abs(touchDeltaX.current) > 40) {
      if (touchDeltaX.current < 0) {
        slideNext();
      } else {
        slidePrev();
      }
    }
    touchStartX.current = null;
    touchDeltaX.current = 0;
    setIsPaused(false);
  };

  const itemWidthPercent = 100 / visibleCount;
  const translateX = -(currentIndex * itemWidthPercent);

  return (
    <section
      className="stats-section bg-white text-gray-900 py-10 sm:py-12 lg:py-16 select-none relative"
      style={{ border: "0 solid #e5e7eb" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-8 sm:mb-10 lg:mb-12">
          <h2
            className="text-sm sm:text-base md:text-lg font-medium tracking-[0.08em] text-[#1c2e21] uppercase leading-relaxed m-0"
            style={{
              fontFamily: "var(--font-RobotoRegular)",
              color: "#1c2e21",
              margin: 0,
              boxSizing: "border-box",
              border: "0 solid #e5e7eb",
            }}
          >
            SIGNATURE GLOBAL, A LEADING REAL ESTATE DEVELOPMENT COMPANY IN INDIA, IS RESHAPING THE HOUSING MARKET IN NORTHERN INDIA.
          </h2>
        </div>

        {/* Carousel Wrapper - Clean Auto-Scroll (No Arrow Buttons) */}
        <div className="relative max-w-7xl mx-auto">
          {/* Carousel Track Container (Overflow Hidden) */}
          <div
            className="overflow-hidden py-2"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex"
              style={{
                transform: `translateX(${translateX}%)`,
                transition: isTransitioning
                  ? "transform 600ms cubic-bezier(0.25, 1, 0.5, 1)"
                  : "none",
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {tripleData.map((item, index) => (
                <div
                  key={`${item.title}-${index}`}
                  style={{ width: `${itemWidthPercent}%` }}
                  className="shrink-0 px-2 sm:px-4"
                >
                  <div className="relative flex flex-col items-center justify-start text-center py-4 px-2 h-full transition-transform duration-300 hover:-translate-y-1">
                    {/* Vertical Divider line */}
                    <div
                      aria-hidden="true"
                      className="absolute right-0 top-12 bottom-12 pointer-events-none hidden sm:block"
                      style={{
                        width: "1px",
                        backgroundColor: "#23753b",
                        opacity: 0.35,
                      }}
                    />

                    {/* Icon */}
                    <div className="h-20 w-20 mb-4 flex items-center justify-center">
                      <Image
                        src={item.icon}
                        alt={item.alt}
                        width={80}
                        height={80}
                        className="max-h-20 w-auto object-contain"
                      />
                    </div>

                    {/* Metric Value & Title */}
                    <div className="text-[#1c6b34] font-semibold text-lg sm:text-xl lg:text-[21px] leading-tight mb-2 tracking-wide font-sans tabular-nums">
                      <span>{item.value} </span>
                      <span>{item.title}</span>
                      {item.titleLine2 && <div>{item.titleLine2}</div>}
                    </div>

                    {/* Subtitle */}
                    <p
                      className="text-gray-600 text-[11px] sm:text-xs font-semibold tracking-wider uppercase mt-1 m-0"
                      style={{ fontFamily: "var(--font-RobotoRegular)" }}
                    >
                      {item.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
