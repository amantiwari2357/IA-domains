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

export default function MobileHero({ initialData }: { initialData?: HeroData }) {
  const [data, setData] = useState<HeroData | null>(initialData || null);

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

  const bgImage = data?.mobile_image || data?.mobile_poster || data?.image || data?.poster || "";
  const bgVideo = data?.mobile_video || data?.video || "";
  const eyebrow = data?.eyebrow || "";
  const title = data?.mobile_title || data?.desktop_title || data?.title || "";
  const titleAccent = data?.titleAccent || "";
  const subtitle = data?.subtitle || "";
  const bannerLink = (data?.mobile_link || data?.desktop_link || data?.link || data?.cta_href || "/projects").trim();
  const isCustomLink = bannerLink && bannerLink !== "/" && bannerLink !== "/projects";

  return (
    <section className="relative w-full h-[72vh] min-h-[480px] max-h-[580px] flex flex-col items-center justify-center overflow-hidden bg-black select-none md:hidden">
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
                className="w-full h-full object-cover object-center"
              />
            </Link>
          ) : (
            <video
              src={bgVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center"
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

      {/* Gradient Overlay for better text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/50 pointer-events-none" />

      {/* Hero Headline & Content - pt-20 ensures it never hides behind the fixed 70px header */}
      {(eyebrow || title || titleAccent || subtitle) && (
        <div className="relative z-10 w-full px-4 sm:px-6 text-center pt-20 pb-16 pointer-events-none">
          <div className="max-w-md mx-auto">
            {eyebrow && (
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#207238]/30 border border-[#70a83b]/40 rounded-full mb-3 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-[#70a83b] animate-pulse" />
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#70a83b] uppercase">
                  {eyebrow}
                </span>
              </div>
            )}

            {(title || titleAccent) && (
              <h1
                className="text-2xl sm:text-3xl font-semibold text-white tracking-normal leading-[1.3] mb-3 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
                style={{
                  fontFamily: "var(--font-poppins), var(--font-euclid), system-ui, sans-serif",
                  fontWeight: 600,
                }}
              >
                {formatDisplayTitle(title)}
                {titleAccent && (
                  <span className="block text-[#acd58c] font-medium text-lg sm:text-xl mt-2 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
                    {formatDisplayTitle(titleAccent)}
                  </span>
                )}
              </h1>
            )}

            {subtitle && (
              <p className="text-white text-sm sm:text-base font-normal max-w-xs mx-auto leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Bottom Action Buttons */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => triggerEnquiryModal()}
          className="flex-1 inline-flex items-center justify-center px-4 py-3 rounded-full text-black font-extrabold text-xs tracking-wider uppercase bg-gradient-to-r from-[#d9a74a] via-[#ecc46c] to-[#b8862f] hover:brightness-110 shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer border border-[#f3d389]/40"
        >
          ENQUIRE NOW
        </button>

        <Link
          href={bannerLink}
          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full text-white font-semibold text-xs tracking-wider uppercase border border-white/60 bg-black/25 hover:bg-white hover:text-black hover:border-white backdrop-blur-sm shadow-[0_4px_20px_rgba(0,0,0,0.4)] transition-all transform hover:-translate-y-0.5 active:scale-95 cursor-pointer group"
        >
          <span>VIEW PROJECTS</span>
          <span className="text-base leading-none group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </div>
    </section>
  );
}
