"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { triggerEnquiryModal } from "@/site/components/EnquiryModal";

interface HeroData {
  eyebrow?: string;
  title?: string;
  titleAccent?: string;
  subtitle?: string;
  desktop_title?: string;
  desktop_link?: string;
  mobile_title?: string;
  mobile_link?: string;
  link?: string;
  image?: string;
  desktop_image?: string;
  mobile_image?: string;
  poster?: string;
  desktop_poster?: string;
  mobile_poster?: string;
  video?: string;
  desktop_video?: string;
  mobile_video?: string;
  cta_label?: string;
  cta_href?: string;
}

function formatDisplayTitle(text: string): string {
  if (!text) return "";
  const trimmed = text.trim();
  // If text is all caps (e.g. WELCOME TO SIGNATURE GLOBAL), format to clean Title Case like the brand banner
  if (!/[a-z]/.test(trimmed)) {
    return trimmed
      .toLowerCase()
      .split(" ")
      .map((w, idx) => {
        if (idx !== 0 && ["to", "in", "at", "for", "the", "and", "a", "an", "this", "of"].includes(w)) {
          return w;
        }
        return w.charAt(0).toUpperCase() + w.slice(1);
      })
      .join(" ");
  }
  return trimmed;
}

export default function Hero({ initialData }: { initialData?: HeroData }) {
  const [data, setData] = useState<HeroData | null>(initialData || null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (initialData) {
      setData(initialData);
      return;
    }
    const base = (
      process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"
    )
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");
    fetch(`${base}/api/v1/public/domains/signatureglobal/content/?key=hero`)
      .then((res) => (res.ok ? res.json() : null))
      .then((items) => {
        if (Array.isArray(items)) {
          const heroItem = items.find((i: any) => i.key === "hero");
          if (heroItem?.body) {
            setData(heroItem.body);
          }
        }
      })
      .catch(() => {});
  }, [initialData]);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const progress = Math.min(scrollY / 600, 1);
  const opacity = Math.max(0, 1 - progress * 1.5);
  const translateY = progress * -30;

  const bgImage = data?.desktop_image || data?.desktop_poster || data?.image || data?.poster || "";
  const bgVideo = data?.desktop_video || data?.video || "";
  const eyebrow = data?.eyebrow || "";
  const title = data?.desktop_title || data?.title || "";
  const titleAccent = data?.titleAccent || "";
  const subtitle = data?.subtitle || "";
  const bannerLink = (data?.desktop_link || data?.link || data?.cta_href || "/projects").trim();
  const isCustomLink = bannerLink && bannerLink !== "/" && bannerLink !== "/projects";

  return (
    <section className="relative w-full h-[90vh] min-h-[600px] max-h-[950px] flex items-center justify-center overflow-hidden bg-black select-none">
      {/* Background Hero Banner Image or Video */}
      <div className="absolute inset-0">
        {bgVideo ? (
          isCustomLink ? (
            <Link href={bannerLink} className="block w-full h-full cursor-pointer">
              <video
                src={bgVideo}
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover object-center scale-105"
              />
            </Link>
          ) : (
            <video
              src={bgVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center scale-105"
            />
          )
        ) : bgImage ? (
          isCustomLink ? (
            <Link href={bannerLink} className="block w-full h-full cursor-pointer">
              <Image
                src={bgImage}
                alt={title || "Hero banner"}
                fill
                priority
                loading="eager"
                fetchPriority="high"
                unoptimized
                className="object-cover object-center"
                sizes="100vw"
              />
            </Link>
          ) : (
            <Image
              src={bgImage}
              alt={title || "Hero banner"}
              fill
              priority
              loading="eager"
              fetchPriority="high"
              unoptimized
              className="object-cover object-center"
              sizes="100vw"
            />
          )
        ) : null}
      </div>

      {/* Hero Headline & Content */}
      {(eyebrow || title || titleAccent || subtitle) && (
        <div
          className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-left pt-16 sm:pt-20 pointer-events-none"
          style={{
            opacity,
            transform: `translate3d(0, ${translateY}px, 0)`,
          }}
        >
          <div className="max-w-4xl lg:max-w-5xl">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#207238]/30 border border-[#70a83b]/40 rounded-full mb-4 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#70a83b] animate-pulse" />
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#70a83b] uppercase">
                  {eyebrow}
                </span>
              </div>
            )}

            {(title || titleAccent) && (
              <h1
                className="text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-semibold text-white tracking-normal leading-[1.2] mb-4 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
                style={{
                  fontFamily: "var(--font-poppins), var(--font-euclid), system-ui, sans-serif",
                  fontWeight: 600,
                }}
              >
                {formatDisplayTitle(title)}
                {titleAccent && (
                  <span className="block text-[#acd58c] font-medium text-2xl sm:text-3xl md:text-4xl mt-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    {formatDisplayTitle(titleAccent)}
                  </span>
                )}
              </h1>
            )}

            {subtitle && (
              <p className="text-white text-base sm:text-lg md:text-xl font-normal max-w-2xl leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Bottom-Left Action Buttons (ENQUIRE NOW & VIEW PROJECTS) */}
      <div className="absolute bottom-4 sm:bottom-5 lg:bottom-6 left-4 sm:left-6 lg:left-12 z-20 flex flex-wrap items-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={() => triggerEnquiryModal()}
          className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-black font-extrabold text-xs sm:text-sm tracking-wider uppercase bg-gradient-to-r from-[#d9a74a] via-[#ecc46c] to-[#b8862f] hover:brightness-110 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer border border-[#f3d389]/40"
        >
          ENQUIRE NOW
        </button>

        <Link
          href={bannerLink}
          className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-white font-semibold text-xs sm:text-sm tracking-wider uppercase border border-white/60 bg-black/25 hover:bg-white hover:text-black hover:border-white backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer group"
        >
          <span>VIEW PROJECTS</span>
          <span className="text-base leading-none group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>

      {/* Bottom Scroll Prompt */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-white/50 pointer-events-none">
        <span className="text-[10px] tracking-[0.3em] uppercase font-medium">Scroll</span>
        <div className="w-[1.5px] h-6 bg-gradient-to-b from-[#70a83b] to-transparent animate-bounce" />
      </div>
    </section>
  );
}
