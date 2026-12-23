"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { asString, useDomainContent } from "@/site/hooks/useDomainContent";

function isVideoUrl(url: string) {
  const path = url.split("?")[0].toLowerCase();
  return /\.(mp4|webm|ogg|mov)(\b|$)/i.test(path);
}

export default function Hero() {
  const theme = useSiteTheme();
  const { body, loading } = useDomainContent("hero");
  const [scrollY, setScrollY] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  const accent = theme.colors.accent || "#E8C547";
  const btnBg = theme.colors.button_bg || accent;
  const btnText = theme.colors.button_text || "#1a1408";

  // Copy + media: published CMS only (no siteData hardcoding).
  const eyebrow = asString(body?.eyebrow);
  const title =
    asString(body?.title) || theme.meta.title?.split("|")[0]?.trim() || theme.name || "";
  const titleAccent = asString(body?.titleAccent);
  const subtitle = asString(body?.subtitle) || theme.meta.description || "";

  const cmsVideo = asString(body?.video).trim();
  const cmsPoster = (asString(body?.poster) || asString(body?.image)).trim();
  const mediaVideo =
    (cmsVideo && (isVideoUrl(cmsVideo) || !cmsPoster) ? cmsVideo : "") ||
    (cmsPoster && isVideoUrl(cmsPoster) ? cmsPoster : "");
  const mediaImage = mediaVideo ? "" : cmsPoster && !isVideoUrl(cmsPoster) ? cmsPoster : "";

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);

    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const vh = typeof window !== "undefined" ? window.innerHeight : 800;
  const progress = Math.min(scrollY / vh, 1);

  const mediaScale = reducedMotion ? 1 : 1 + progress * 0.12;
  const mediaY = reducedMotion ? 0 : progress * 80;
  const contentOpacity = Math.max(0, 1 - progress * 1.4);
  const contentY = reducedMotion ? 0 : progress * -24;

  return (
    <>
      <div className="fixed inset-0 z-[1] h-[100dvh] w-full">
        <div className="absolute inset-0 overflow-hidden">
          {!loading && mediaVideo ? (
            <video
              key={mediaVideo}
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{
                transform: `translate3d(0, ${mediaY}px, 0) scale(${mediaScale})`,
              }}
            >
              <source src={mediaVideo} />
            </video>
          ) : !loading && mediaImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={mediaImage}
              src={mediaImage}
              alt=""
              className="absolute inset-0 w-full h-full object-cover object-center"
              style={{
                transform: `translate3d(0, ${mediaY}px, 0) scale(${mediaScale})`,
              }}
            />
          ) : (
            <div
              className="absolute inset-0"
              style={{ background: theme.colors.primary || "#0a0310" }}
            />
          )}
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(105deg, ${theme.colors.primary || "#0a0310"}e0 0%, ${theme.colors.primary || "#0a0310"}b8 42%, ${theme.colors.primary || "#0a0310"}8c 100%)`,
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
              <p
                className="text-xs tracking-[0.3em] uppercase mb-4 sm:mb-5 font-medium"
                style={{ color: accent }}
              >
                {eyebrow}
              </p>
              <h1 className="font-serif text-[1.75rem] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white font-medium leading-[1.15] mb-4 sm:mb-6 break-words">
                {title}
                {titleAccent ? (
                  <>
                    <br />
                    <span className="italic" style={{ color: accent }}>
                      {titleAccent}
                    </span>
                  </>
                ) : null}
              </h1>
              <p className="text-white/75 text-sm sm:text-base lg:text-lg leading-relaxed mb-8 sm:mb-10 max-w-lg">
                {subtitle}
              </p>
              <div className="relative z-30 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 sm:px-8 py-3 sm:py-3.5 font-semibold text-sm rounded-full transition-colors"
                  style={{ background: btnBg, color: btnText }}
                >
                  Enquire Now
                </Link>
                <Link
                  href="/projects"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 sm:px-8 py-3 sm:py-3.5 border font-semibold text-sm rounded-full transition-colors"
                  style={{ borderColor: `${accent}99`, color: accent }}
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
