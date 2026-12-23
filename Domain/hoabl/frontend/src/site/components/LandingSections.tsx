"use client";

import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import EdgeHero from "@/site/components/edge/EdgeHero";
import EdgeOverview from "@/site/components/edge/EdgeOverview";
import EdgePricing from "@/site/components/edge/EdgePricing";
import EdgePlans from "@/site/components/edge/EdgePlans";
import EdgeGallery from "@/site/components/edge/EdgeGallery";
import EdgeAmenities from "@/site/components/edge/EdgeAmenities";
import EdgeHospitalityBanner from "@/site/components/edge/EdgeHospitalityBanner";
import EdgeConnectivity from "@/site/components/edge/EdgeConnectivity";
import EdgeTour from "@/site/components/edge/EdgeTour";
import EdgeDeveloper from "@/site/components/edge/EdgeDeveloper";
import { FloatingEnquiryForm } from "@/site/components/edge/FloatingEnquiryForm";
import { useState, useEffect } from "react";

const SECTION_MAP: Record<string, React.ComponentType> = {
  hero: EdgeHero,
  overview: EdgeOverview,
  pricing: EdgePricing,
  plans: EdgePlans,
  gallery: EdgeGallery,
  amenities: EdgeAmenities,
  hospitality: EdgeHospitalityBanner,
  banner: EdgeHospitalityBanner,
  connectivity: EdgeConnectivity,
  tour: EdgeTour,
  developer: EdgeDeveloper,
};

const DEFAULT_ORDER = [
  "hero",
  "overview",
  "pricing",
  "plans",
  "gallery",
  "amenities",
  "hospitality",
  "connectivity",
  "tour",
  "developer",
];

export default function LandingSections() {
  const theme = useSiteTheme();
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight * 0.85; // Hero is 85svh
      const footerThreshold = window.innerHeight * 0.85; // Footer threshold
      const scrollPosition = window.scrollY;
      const pageHeight = document.documentElement.scrollHeight - window.innerHeight;

      // Show form only between hero and footer
      const isPastHero = scrollPosition > heroHeight;
      const isNearFooter = scrollPosition > pageHeight - footerThreshold;

      setShowForm(isPastHero && !isNearFooter);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Check on mount

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  let order =
    Array.isArray(theme.home_sections) && theme.home_sections.length
      ? theme.home_sections.map((s) => String(s).trim().toLowerCase()).filter(Boolean)
      : DEFAULT_ORDER;

  if (!order.includes("hospitality") && order.includes("connectivity")) {
    const connIdx = order.indexOf("connectivity");
    order = [...order.slice(0, connIdx), "hospitality", ...order.slice(connIdx)];
  }

  const hasHero = order.includes("hero") || !theme.home_sections?.length;
  const rest = (hasHero ? order.filter((k) => k !== "hero") : order).filter(
    (k, i, arr) => arr.indexOf(k) === i && SECTION_MAP[k],
  );

  return (
    <>
      {hasHero ? <EdgeHero /> : null}
      <div className="relative z-[2]">
        <div className="mx-auto flex max-w-[1600px] flex-col lg:flex-row">
          {/* Main Content - 75% on desktop */}
          <div className="w-full lg:w-3/4 lg:pr-8">
            {rest.map((key) => {
              const Comp = SECTION_MAP[key];
              return Comp ? <Comp key={key} /> : null;
            })}
          </div>

          {/* Fixed Sidebar - 25% on desktop */}
          {showForm && (
            <div className="hidden lg:block lg:w-1/4">
              <div className="fixed right-0 bottom-8 w-[25vw] max-w-[400px] px-4">
                <FloatingEnquiryForm />
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
