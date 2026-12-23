import Header from "@/site/components/Header";
import Hero from "@/site/components/Hero";
import HomeAbout from "@/site/components/HomeAbout";
import DecadeSuccess from "@/site/components/DecadeSuccess";
import FeaturedHighlights from "@/site/components/FeaturedHighlights";
import ProjectLocations from "@/site/components/ProjectLocations";
import { HomeAwards, HomeAssociates } from "@/site/components/HomeAwardsAssociates";
import FAQ from "@/site/components/FAQ";
import Footer from "@/site/components/Footer";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Elan Group | Luxury Real Estate Developer in Gurugram & Delhi NCR" },
  description:
    "Elan Group redefines luxury in real estate with exclusive residential, commercial & hospitality projects across Gurugram and Delhi NCR.",
  alternates: { canonical: "/" },
};


export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <div className="relative z-[2]">
        <HomeAbout />
        <DecadeSuccess />
        <FeaturedHighlights />
        <ProjectLocations />
        <HomeAwards />
        <HomeAssociates />
        <FAQ />
      </div>
      <Footer />
    </>
  );
}
