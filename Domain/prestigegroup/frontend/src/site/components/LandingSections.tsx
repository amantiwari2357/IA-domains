"use client";

import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import Hero from "@/site/components/Hero";
import Stats from "@/site/components/Stats";
import Verticals from "@/site/components/Verticals";
import FeaturedProjects from "@/site/components/FeaturedProjects";
import Journey from "@/site/components/Journey";
import TrustedByIcons from "@/site/components/TrustedByIcons";
import Testimonials from "@/site/components/Testimonials";
import WhyLegacy from "@/site/components/WhyLegacy";
import FlagshipLandmarks from "@/site/components/FlagshipLandmarks";
import LiveNewsUpdate from "@/site/components/LiveNewsUpdate";
import FAQ from "@/site/components/FAQ";

const SECTION_MAP: Record<string, React.ComponentType> = {
  hero: Hero,
  stats: Stats,
  verticals: Verticals,
  featured: FeaturedProjects,
  journey: Journey,
  trusted: TrustedByIcons,
  testimonials: Testimonials,
  about: WhyLegacy,
  why: WhyLegacy,
  flagship: FlagshipLandmarks,
  news: LiveNewsUpdate,
  faq: FAQ,
};

const DEFAULT_ORDER = [
  "hero",
  "stats",
  "verticals",
  "journey",
  "flagship",
  "faq",
];

export default function LandingSections() {
  const theme = useSiteTheme();
  const order =
    Array.isArray(theme.home_sections) && theme.home_sections.length
      ? theme.home_sections.map((s) => String(s).trim().toLowerCase()).filter(Boolean)
      : DEFAULT_ORDER;

  // Always render hero first if present; remaining inside z-layer wrapper
  const hasHero = order.includes("hero") || !theme.home_sections?.length;
  const rest = (hasHero ? order.filter((k) => k !== "hero") : order).filter(
    (k, i, arr) => arr.indexOf(k) === i && SECTION_MAP[k],
  );

  return (
    <>
      {hasHero ? <Hero /> : null}
      <div className="relative z-[2]">
        {rest.map((key) => {
          const Comp = SECTION_MAP[key];
          return Comp ? <Comp key={key} /> : null;
        })}
      </div>
    </>
  );
}
