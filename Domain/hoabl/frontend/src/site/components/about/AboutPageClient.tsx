"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { aboutData } from "@/site/lib/about-data";
import { hoablImages } from "@/site/lib/hoabl-images";
import { getFeaturedProjects } from "@/site/lib/projects";
import ProjectsListingCard from "@/site/components/project/ProjectsListingCard";
import IndiaMap from "@/site/components/about/IndiaMap";
import AboutHero from "@/site/components/about/AboutHero";
import PromisesSection from "@/site/components/about/PromisesSection";
import WhyLegacy from "@/site/components/WhyLegacy";
import { useAutoRotate } from "@/site/hooks/useAutoRotate";
import { CountUpValue, useCountUpOnView } from "@/site/components/CountUp";

const BG = "#0a0310";

function CarouselControls({
  total,
  page,
  onPrev,
  onNext,
  onDot,
}: {
  total: number;
  page: number;
  onPrev: () => void;
  onNext: () => void;
  onDot: (i: number) => void;
}) {
  return (
    <div className="flex items-center justify-between mt-10">
      <div className="flex items-center gap-2.5">
        {Array.from({ length: total }).map((_, i) => (
          <button key={i} type="button" onClick={() => onDot(i)} className="p-1" aria-label={`Slide ${i + 1}`}>
            {page === i ? (
              <span className="block w-2.5 h-2.5 rotate-45 bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.8)]" />
            ) : (
              <span className="block w-2 h-2 rounded-full bg-white/20 hover:bg-white/40 transition-colors" />
            )}
          </button>
        ))}
      </div>
      <div className="flex items-center gap-5">
        <button type="button" onClick={onPrev} className="text-white/40 hover:text-white p-1" aria-label="Previous">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>
        <button type="button" onClick={onNext} className="text-white/40 hover:text-white p-1" aria-label="Next">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function AboutPageClient() {
  const [featuredPage, setFeaturedPage] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const [perFeatured, setPerFeatured] = useState(3);
  const [activeMapRegion, setActiveMapRegion] = useState<string | null>(null);
  const { ref: statsRef, active: statsActive } = useCountUpOnView();

  const featured = getFeaturedProjects();
  const featuredRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function update() {
      if (window.matchMedia("(max-width: 640px)").matches) setPerFeatured(1);
      else if (window.matchMedia("(max-width: 1024px)").matches) setPerFeatured(2);
      else setPerFeatured(3);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const featuredPages = Math.max(1, Math.ceil(featured.length / perFeatured));
  // Always fill the row (e.g. last page shows 3, wrapping from start if needed)
  const visibleFeatured =
    featured.length === 0
      ? []
      : Array.from({ length: Math.min(perFeatured, featured.length) }, (_, i) => {
          const index = (featuredPage * perFeatured + i) % featured.length;
          return featured[index]!;
        });

  const visibleFaqs = showAllFaqs ? aboutData.faqs : aboutData.faqs.slice(0, 5);

  const nextFeatured = useCallback(
    () => setFeaturedPage((p) => (p + 1) % featuredPages),
    [featuredPages]
  );

  useAutoRotate(featuredPages, nextFeatured, 5000);

  return (
    <div style={{ background: BG }}>
      <AboutHero />

      {/* Accessibility */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] text-white font-medium mb-6 leading-tight">
                {aboutData.accessibility.title}
              </h2>
              <p className="text-white/45 text-sm leading-relaxed">{aboutData.accessibility.intro}</p>
            </div>
            <div>
              <p className="text-white text-sm font-medium mb-8">{aboutData.accessibility.challengesLabel}</p>
              <div className="space-y-0">
                {aboutData.accessibility.challenges.map((c, i) => (
                  <div key={c.num} className="border-b border-white/[0.08] py-6 first:pt-0">
                    <div className="flex gap-6">
                      <span className="font-serif text-3xl text-purple-400/90 shrink-0 w-8">{c.num}</span>
                      <div>
                        <h3 className="font-serif text-lg text-white mb-2">{c.title}</h3>
                        <p className="text-white/45 text-sm leading-relaxed">{c.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <PromisesSection
        title={aboutData.promises.title}
        subtitle={aboutData.promises.subtitle}
        items={aboutData.promises.items}
      />

      {/* Behind the movement */}
      <section className="relative py-20 lg:py-28 border-t border-white/[0.06] overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23ffffff' d='M11 5h2v14h-2zm-7 7h14v2H4z'/%3E%3C/svg%3E\")",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full blur-3xl"
          style={{
            background: "radial-gradient(circle, rgba(139,92,246,0.18) 0%, transparent 70%)",
          }}
          aria-hidden="true"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[minmax(0,240px)_1fr] gap-10 lg:gap-14 xl:gap-20 items-center">
            {/* Portrait */}
            <div className="flex flex-col items-center lg:items-start w-full max-w-[220px] mx-auto lg:mx-0">
              <div
                className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden border border-white/[0.08]"
                style={{
                  background:
                    "linear-gradient(180deg, #2a1840 0%, #15121a 45%, #0d0a12 100%)",
                }}
              >
                {/* Soft floor glow under subject */}
                <div
                  className="absolute bottom-[12%] left-1/2 -translate-x-1/2 w-[70%] h-16 rounded-full blur-2xl opacity-50"
                  style={{
                    background:
                      "radial-gradient(ellipse, rgba(221,189,129,0.35) 0%, transparent 70%)",
                  }}
                  aria-hidden="true"
                />

                <Image
                  src={aboutData.behindMovement.image}
                  alt={aboutData.behindMovement.leaderName}
                  fill
                  className="object-cover object-top"
                  sizes="220px"
                />

                {/* Thin gold corner accents */}
                <svg
                  className="absolute top-4 left-4 w-10 h-10 text-gold-light/50"
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M1 39V12C1 5.925 5.925 1 12 1H39" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <svg
                  className="absolute bottom-4 right-4 w-10 h-10 text-gold-light/50 rotate-180"
                  viewBox="0 0 40 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M1 39V12C1 5.925 5.925 1 12 1H39" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </div>

              <div className="mt-5 w-full text-center lg:text-left px-1">
                <p className="font-serif text-xl text-white font-medium leading-tight">
                  {aboutData.behindMovement.leaderName}
                </p>
                <p className="text-gold-light/75 text-xs tracking-[0.14em] uppercase mt-2">
                  {aboutData.behindMovement.leaderRole}
                </p>
              </div>
            </div>

            {/* Story */}
            <div className="relative">
              <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium leading-tight mb-8 lg:mb-10">
                {aboutData.behindMovement.title}
              </h2>

              <div className="relative pl-0 sm:pl-6">
                <div
                  className="hidden sm:block absolute left-0 top-1 bottom-1 w-px"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(221,189,129,0.7) 0%, rgba(221,189,129,0.15) 100%)",
                  }}
                  aria-hidden="true"
                />
                <div className="space-y-6">
                  {aboutData.behindMovement.paragraphs.map((para, i) => (
                    <p
                      key={para.slice(0, 40)}
                      className={`leading-relaxed ${
                        i === 0
                          ? "text-white/70 text-base sm:text-lg"
                          : "text-white/45 text-sm sm:text-base"
                      }`}
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex items-center gap-4">
                <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-gold-light/60 to-transparent" />
                <p className="font-serif text-gold-light/70 text-sm italic">
                  Building legacies, not just landmarks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            <div className="group lg:px-6 flex flex-col items-center text-center md:items-start md:text-left">
              <Image
                src={hoablImages.about.visionIcon}
                alt=""
                width={100}
                height={100}
                className="w-[100px] h-auto object-contain object-bottom mb-6 transition-transform duration-500 group-hover:scale-105"
              />
              <h3 className="font-serif text-2xl text-white mb-4 group-hover:text-gold-light transition-colors">
                Our Vision
              </h3>
              <p className="text-white/45 text-sm leading-relaxed">{aboutData.vision}</p>
            </div>
            <div className="group lg:px-6 flex flex-col items-center text-center md:items-start md:text-left">
              <Image
                src={hoablImages.about.missionIcon}
                alt=""
                width={100}
                height={100}
                className="w-[100px] h-auto object-contain object-bottom mb-6 transition-transform duration-500 group-hover:scale-105"
              />
              <h3 className="font-serif text-2xl text-white mb-4 group-hover:text-gold-light transition-colors">
                Our Mission
              </h3>
              <p className="text-white/45 text-sm leading-relaxed">{aboutData.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <WhyLegacy />

      {/* Map + regions */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-4">
                {aboutData.headquarters.title}
              </h2>
              <p className="text-white/45 text-sm mb-8 max-w-md">{aboutData.headquarters.subtitle}</p>
              <div className="flex flex-wrap gap-3">
                {aboutData.headquarters.regions.map((r) => {
                  const isActive = activeMapRegion === r.name;
                  return (
                    <button
                      key={r.name}
                      type="button"
                      onClick={() => setActiveMapRegion(isActive ? null : r.name)}
                      className={`px-5 py-2 rounded-full border text-white text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                        isActive
                          ? "border-gold bg-gold/15 shadow-[0_0_16px_rgba(139,92,246,0.35)]"
                          : "border-gold/50 hover:bg-gold/10 hover:shadow-[0_0_12px_rgba(139,92,246,0.15)]"
                      }`}
                    >
                      {r.name} ({r.count})
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden min-h-[360px]">
              <IndiaMap
                regions={aboutData.headquarters.regions}
                activeRegion={activeMapRegion}
                onRegionSelect={setActiveMapRegion}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section ref={statsRef} className="py-14 lg:py-16 border-y border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutData.stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`text-center px-2 sm:px-4 ${
                  i % 2 === 1 ? "border-l border-dashed border-white/15" : ""
                } ${i > 0 ? "lg:border-l lg:border-dashed lg:border-white/15" : ""}`}
              >
                <CountUpValue
                  value={stat.value}
                  suffix={stat.suffix}
                  active={statsActive}
                  className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-medium"
                  suffixClassName="font-serif text-2xl text-white/80"
                />
                <p className="text-white/40 text-xs sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-12">Our Partners</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {aboutData.partners.map((p) => (
              <div
                key={p.name}
                className="rounded-2xl border border-purple-500/20 p-8 text-center hover:border-gold/40 hover:shadow-[0_0_40px_rgba(212,175,55,0.1)] transition-all duration-500"
                style={{
                  background: "linear-gradient(180deg, rgba(60,30,90,0.6) 0%, rgba(15,8,25,0.95) 100%)",
                }}
              >
                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6 text-gold-light font-serif text-lg">
                  {p.abbr}
                </div>
                <h3 className="font-serif text-lg text-white mb-4">{p.name}</h3>
                <p className="text-white/45 text-xs leading-relaxed">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership team */}
      <section className="py-16 lg:py-24 border-t border-white/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-12">
            Meet Our Leadership Team
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 max-w-4xl mx-auto">
            {aboutData.leadershipTeam.map((person) => (
              <div key={person.name} className="group text-center">
                <div className="relative aspect-3/4 rounded-xl overflow-hidden mb-4 border border-white/6">
                  <Image
                    src={person.image}
                    alt={person.name}
                    fill
                    className="object-cover object-top"
                    sizes="33vw"
                  />
                </div>
                <p className="text-white font-semibold text-sm sm:text-base">{person.name}</p>
                <p className="text-white/40 text-xs mt-1 mb-3">{person.role}</p>
                <a
                  href={person.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${person.name} on LinkedIn`}
                  className="inline-flex w-6 h-6 items-center justify-center rounded bg-[#0A66C2] text-white text-[10px] font-bold hover:brightness-110 transition"
                >
                  in
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured landmarks */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-10">Featured Landmarks</h2>
          <div
            ref={featuredRef}
            className={`grid gap-5 ${
              perFeatured === 1 ? "grid-cols-1" : perFeatured === 2 ? "grid-cols-2" : "grid-cols-3"
            }`}
          >
            {visibleFeatured.map((project, i) => (
              <ProjectsListingCard key={`${project.slug}-${featuredPage}-${i}`} project={project} />
            ))}
          </div>
          <CarouselControls
            total={featuredPages}
            page={featuredPage}
            onPrev={() => setFeaturedPage((p) => (p === 0 ? featuredPages - 1 : p - 1))}
            onNext={() => setFeaturedPage((p) => (p + 1) % featuredPages)}
            onDot={setFeaturedPage}
          />
        </div>
      </section>

      {/* FAQ — two column HoABL */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-12 lg:gap-20">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-medium leading-tight">
              Frequently Asked Questions
            </h2>
            <div>
              {visibleFaqs.map((faq, index) => (
                <div key={faq.question} className="border-b border-white/[0.08]">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full flex items-center justify-between gap-4 py-5 text-left"
                  >
                    <span className="text-white text-sm sm:text-base font-medium pr-4">{faq.question}</span>
                    <svg
                      className={`w-4 h-4 text-white/40 shrink-0 transition-transform ${openFaq === index ? "rotate-180" : ""}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                  </button>
                  {openFaq === index && (
                    <p className="text-white/45 text-sm leading-relaxed pb-5">{faq.answer}</p>
                  )}
                </div>
              ))}
              {!showAllFaqs && aboutData.faqs.length > 5 && (
                <button
                  type="button"
                  onClick={() => setShowAllFaqs(true)}
                  className="mt-8 inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/30 text-white text-xs tracking-widest uppercase hover:bg-white/5 transition-colors"
                >
                  View More FAQs
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky enquire CTA */}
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
