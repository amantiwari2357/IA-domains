import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: { absolute: "M3M India | Luxury Real Estate Developer in Gurugram & NCR" },
  description:
    "M3M India — one of India's leading luxury real estate developers. Explore premium residential, retail, and office projects across Gurugram, Delhi NCR, and Noida.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <div className="relative z-[2]">
        <Stats />
        <Verticals />
        <FeaturedProjects />
        <Journey />
        <TrustedByIcons />
        <Testimonials />
        <WhyLegacy />
        <FlagshipLandmarks />
        <LiveNewsUpdate />
        <FAQ />
      </div>
    </>
  );
}
