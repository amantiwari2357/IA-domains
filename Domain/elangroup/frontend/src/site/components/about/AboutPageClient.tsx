"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { aboutData } from "@/site/lib/about-data";
import AboutHero from "@/site/components/about/AboutHero";
import AwardsCarousel from "@/site/components/about/AwardsCarousel";

const BG = "#0a0310";

export default function AboutPageClient() {
  const [partnerTab, setPartnerTab] = useState<"brands" | "consultants">("brands");
  const [showAllTeam, setShowAllTeam] = useState(false);

  const teamMembers = showAllTeam
    ? aboutData.coreTeam.members
    : aboutData.coreTeam.members.slice(0, 8);

  const partnerLogos =
    partnerTab === "brands" ? aboutData.partners.brands : aboutData.partners.consultants;

  return (
    <div style={{ background: BG }}>
      <AboutHero />

      {/* Management intro */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            {aboutData.management.eyebrow}
          </p>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] text-white font-medium leading-tight">
              {aboutData.management.title}
            </h2>
            <p className="text-white/50 text-sm sm:text-base leading-relaxed lg:pt-2">
              {aboutData.management.body}
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-white mb-5">{aboutData.mission.title}</h3>
              <div className="space-y-4">
                {aboutData.mission.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)} className="text-white/45 text-sm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 lg:p-10">
              <h3 className="font-serif text-2xl text-white mb-5">{aboutData.vision.title}</h3>
              <div className="space-y-4">
                {aboutData.vision.paragraphs.map((para) => (
                  <p key={para.slice(0, 40)} className="text-white/45 text-sm leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
          {aboutData.leadership.map((person, index) => {
            const imageLeft = index % 2 === 1;
            return (
              <div
                key={person.name}
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${
                  imageLeft ? "" : ""
                }`}
              >
                <div className={imageLeft ? "lg:order-1" : "lg:order-2"}>
                  <div className="relative aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-2xl overflow-hidden border border-white/[0.08]">
                    <Image
                      src={person.image}
                      alt={person.name}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div className={imageLeft ? "lg:order-2" : "lg:order-1"}>
                  <p className="text-gold-light/80 text-xs tracking-[0.18em] uppercase mb-3">
                    {person.role}
                  </p>
                  <h3 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-3">
                    {person.name}
                  </h3>
                  <p className="text-gold-light/70 text-sm sm:text-base mb-6 italic">
                    {person.tagline}
                  </p>
                  <p className="text-white/50 text-sm sm:text-base leading-relaxed">{person.bio}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Core team */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            {aboutData.coreTeam.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-12 max-w-3xl leading-tight">
            {aboutData.coreTeam.title}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 lg:gap-8">
            {teamMembers.map((member) => (
              <div key={member.name} className="group text-center">
                <div className="relative aspect-[3/4] rounded-xl overflow-hidden mb-4 border border-white/[0.08] bg-white/[0.03]">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <p className="text-white font-semibold text-sm sm:text-base">{member.name}</p>
                <p className="text-white/40 text-xs mt-1">{member.role}</p>
              </div>
            ))}
          </div>
          {!showAllTeam && aboutData.coreTeam.members.length > 8 && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShowAllTeam(true)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/30 text-white text-xs tracking-widest uppercase hover:bg-white/5 transition-colors"
              >
                View Full Team
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Culture */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            {aboutData.culture.eyebrow}
          </p>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium leading-tight">
              {aboutData.culture.title}
            </h2>
            <p className="text-white/50 text-sm sm:text-base leading-relaxed">
              {aboutData.culture.body}
            </p>
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            {aboutData.awards.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-12 max-w-3xl leading-tight">
            {aboutData.awards.title}
          </h2>
          <AwardsCarousel items={aboutData.awards.items} />
        </div>
      </section>

      {/* Brands & consultants */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            {aboutData.partners.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-8 max-w-3xl leading-tight">
            {aboutData.partners.title}
          </h2>

          <div className="flex gap-3 mb-10">
            {(["brands", "consultants"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setPartnerTab(tab)}
                className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all ${
                  partnerTab === tab
                    ? "bg-gold-light text-burgundy-dark"
                    : "border border-white/20 text-white/60 hover:text-white hover:border-white/40"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {partnerLogos.map((logo) => (
              <div
                key={logo.src}
                className="flex items-center justify-center h-24 rounded-xl border border-white/[0.08] bg-white px-4"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={60}
                  className="max-h-12 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="fixed bottom-6 right-6 z-40">
        <Link
          href="/contact"
          className="px-6 py-3.5 bg-gradient-to-r from-gold-light to-gold text-burgundy-dark font-bold text-xs tracking-[0.15em] uppercase rounded-full shadow-lg shadow-burgundy-dark/40 hover:brightness-110 transition-all"
        >
          Enquire Now
        </Link>
      </div>
    </div>
  );
}
