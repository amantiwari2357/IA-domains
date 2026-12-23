"use client";

import Hero from "@/site/components/Hero";
import MobileHero from "@/site/components/MobileHero";
import Stats from "@/site/components/Stats";
import Showcase from "@/site/components/Showcase";
import LocalitySection from "@/site/components/LocalitySection";
import EnquiryBannerSection from "@/site/components/EnquiryBannerSection";
import NewsArticlesSection from "@/site/components/NewsArticlesSection";
import AddingRealValueBanner from "@/site/components/AddingRealValueBanner";
import GetInTouchSection from "@/site/components/GetInTouchSection";

export default function LandingSections({
  heroData,
  addressData,
  projects,
}: {
  heroData?: any;
  addressData?: any;
  projects?: any[];
}) {
  return (
    <>
      {/* 1. Hero: Dynamic Banner & Copy - Mobile/Desktop */}
      <div className="md:hidden">
        <MobileHero initialData={heroData} />
      </div>
      <div className="hidden md:block">
        <Hero initialData={heroData} />
      </div>

      <div className="relative z-[2] bg-white">
        {/* 2. Key Metrics & Achievements */}
        <Stats />

        {/* 3. The Signature Collection (Showcase) */}
        <Showcase initialProjects={projects} />

        {/* 4. Locality Section (Prime Growth Corridors) */}
        <LocalitySection initialData={addressData} />

        {/* 5. 50-50 One Photo and One Side Enquiry Form */}
        <EnquiryBannerSection projects={projects} />

        {/* 6. News and Articles Section */}
        <NewsArticlesSection />

        {/* 6.5 Adding Real Value To Your Dreams Leadership Banner */}
        <AddingRealValueBanner />

        {/* 7. GET IN TOUCH (Signature Global Exact Design) */}
        <GetInTouchSection />
      </div>
    </>
  );
}
