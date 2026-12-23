"use client";

import Image, { type ImageProps } from "next/image";
import Link from "next/link";
import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { Project } from "@/site/lib/projects";
import { siteData } from "@/site/lib/site-data";
import EnquiryForm from "@/site/components/EnquiryForm";
import LocationPlotsSection from "@/site/components/project/LocationPlotsSection";
// import WhyBrandedLandSection from "@/site/components/project/WhyBrandedLandSection";
import ProjectsListingCard from "@/site/components/project/ProjectsListingCard";
import { useAutoRotate } from "@/site/hooks/useAutoRotate";
import { useProperty, usePropertyLists } from "@/site/services/PropertyLists";

function cleanMediaUrl(raw: unknown): string {
  if (typeof raw !== "string") return "";
  let s = raw.trim();
  if (!s) return "";
  if (s.includes("https://") || s.includes("http://")) {
    const lastIdx = Math.max(s.lastIndexOf("https://"), s.lastIndexOf("http://"));
    if (lastIdx > 0) s = s.slice(lastIdx);
  }
  if (s.includes("key=") || s.includes("key%3D")) {
    try {
      const match = s.match(/key(?:=|%3D)([^&"']+)/i);
      if (match) {
        const decodedKey = decodeURIComponent(match[1]).replace(/^\/+/, "");
        return `https://cdn.investorsavenue.co.in/${encodeURI(decodedKey)}`;
      }
    } catch {}
  }
  if (s.includes("api.elangroup.properties/media/")) {
    s = s.replace(/https?:\/\/api\.elangroup\.properties\/media\//, "https://cdn.investorsavenue.co.in/media/");
  } else if (s.includes("api.elangroup.properties/")) {
    s = s.replace(/https?:\/\/api\.elangroup\.properties\//, "https://cdn.investorsavenue.co.in/");
  }
  if (s.includes("investorsavenue-assets-prod.s3") || s.includes("s3.amazonaws.com")) {
    try {
      const u = new URL(s);
      return `https://cdn.investorsavenue.co.in${u.pathname}`;
    } catch {
      return s.replace(/https?:\/\/[^\/]+/, "https://cdn.investorsavenue.co.in");
    }
  }
  return s;
}

function MediaImage(props: ImageProps) {
  if (typeof props.src === "string") {
    const src = cleanMediaUrl(props.src);
    if (!src) return null;
    return <Image {...props} src={src} unoptimized={src.startsWith("http")} />;
  }
  if (props.src) {
    return <Image {...props} />;
  }
  return null;
}

const TABS = [
  { id: "overview", label: "Overview" },
  { id: "virtual-tour", label: "Virtual Tour" },
  { id: "amenities", label: "Amenities" },
] as const;

function GoldButton({
  href,
  children,
  variant = "filled",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "filled" | "outline";
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 px-7 py-3 text-xs font-bold tracking-[0.15em] uppercase rounded-full transition-all";
  const styles =
    variant === "filled"
      ? "bg-gradient-to-r from-gold-light to-gold text-burgundy-dark hover:brightness-110"
      : "border border-white/60 text-white hover:bg-white/10";

  return (
    <Link href={href} className={`${base} ${styles} ${className}`}>
      {children}
    </Link>
  );
}

function SectionDark({
  id,
  children,
  className = "",
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`bg-[#0a0310] text-white py-16 lg:py-24 ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  );
}

export default function ProjectDetailClient({ slug }: { slug: string }) {
  const { data: project, isLoading, isError } = useProperty(slug);
  const { data: list } = usePropertyLists();
  const allProjects = list?.data ?? [];

  useEffect(() => {
    if (project?.slug && project.slug !== slug && typeof window !== "undefined") {
      window.history.replaceState(null, "", `/projects/${project.slug}`);
    }
  }, [project?.slug, slug]);

  if (isLoading) {
    return (
      <div className="bg-[#0a0310] min-h-[70vh] flex items-center justify-center">
        <p className="text-white/50 text-sm">Loading project...</p>
      </div>
    );
  }

  if (isError || !project) {
    return (
      <div className="bg-[#0a0310] min-h-[70vh] flex flex-col items-center justify-center gap-4">
        <p className="text-white/50 text-sm">This project could not be found.</p>
        <Link href="/projects" className="text-gold-light text-sm hover:text-gold">
          Back to projects
        </Link>
      </div>
    );
  }

  return <ProjectDetailBody project={project} related={allProjects.filter(
    (item) => item.slug !== project.slug && item.category === project.category
  ).slice(0, 3)} />;
}

function ProjectDetailBody({
  project,
  related,
}: {
  project: Project;
  related: Project[];
}) {
  const detail = project.detail;
  const [activeTab, setActiveTab] = useState<string>("overview");
  const [amenityIndex, setAmenityIndex] = useState(0);
  const [buyerExpanded, setBuyerExpanded] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollToSection = useCallback((id: string) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }, []);

  const amenityCards = detail.amenityCards;
  const maxAmenityIndex = Math.max(0, amenityCards.length - 3);
  const amenityPages = maxAmenityIndex + 1;

  const tabs = useMemo(() => {
    return [
      detail.overviewImage || detail.overviewTitle || detail.overviewBody
        ? { id: "overview", label: "Overview" }
        : null,
      detail.virtualTourImage || detail.virtualTourTitle || detail.virtualTourBody
        ? { id: "virtual-tour", label: "Virtual Tour" }
        : null,
      amenityCards.length > 0
        ? { id: "amenities", label: "Amenities" }
        : null,
      { id: "location", label: "Location" },
    ].filter(Boolean) as { id: string; label: string }[];
  }, [detail.overviewImage, detail.overviewTitle, detail.overviewBody, detail.virtualTourImage, detail.virtualTourTitle, detail.virtualTourBody, amenityCards.length]);

  useEffect(() => {
    const sections = tabs.map((t) => document.getElementById(t.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveTab(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: [0, 0.25, 0.5] }
    );
    sections.forEach((s) => observer.observe(s!));
    return () => observer.disconnect();
  }, [tabs]);

  const scrollAmenitiesTo = useCallback((index: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-amenity-card]");
    const step = card ? card.offsetWidth + 20 : 320;
    const clamped = Math.max(0, Math.min(index, maxAmenityIndex));
    el.scrollTo({ left: clamped * step, behavior: "smooth" });
    setAmenityIndex(clamped);
  }, [maxAmenityIndex]);

  const scrollAmenities = useCallback(
    (dir: "prev" | "next") => {
      scrollAmenitiesTo(dir === "next" ? amenityIndex + 1 : amenityIndex - 1);
    },
    [amenityIndex, scrollAmenitiesTo]
  );

  const nextAmenity = useCallback(() => {
    const next = amenityIndex >= maxAmenityIndex ? 0 : amenityIndex + 1;
    scrollAmenitiesTo(next);
  }, [amenityIndex, maxAmenityIndex, scrollAmenitiesTo]);

  useAutoRotate(amenityPages, nextAmenity, 4500, amenityCards.length > 3);

  const callBenefits = detail.callBenefits || [];
  const ownershipSteps = detail.ownershipSteps || [];

  return (
    <>
      {/* Hero — two-column */}
      <section className="bg-[#0a0310] text-white pt-8 pb-0 lg:pt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center pb-12 lg:pb-16">
            {/* Left — info */}
            <div className="relative">
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23ffffff' d='M11 5h2v14h-2zm-7 7h14v2H4z'/%3E%3C/svg%3E\")",
                  backgroundSize: "24px 24px",
                }}
              />
              <div className="relative">
                {project.logo && (
                  <MediaImage
                    src={project.logo}
                    alt=""
                    width={80}
                    height={32}
                    className="h-7 w-auto object-contain mb-6 opacity-90"
                  />
                )}
                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-medium leading-tight mb-4">
                  {project.name}
                </h1>
                <p className="flex items-center gap-2 text-white/70 text-sm mb-6">
                  <svg className="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  <a href="#location" className="hover:text-gold-light transition-colors">
                    {project.location}
                  </a>
                </p>
                <p className="text-white/60 text-sm leading-relaxed max-w-lg mb-8">
                  {project.description}
                </p>
                {project.price && (
                  <p className="font-serif text-2xl sm:text-3xl text-white mb-2">
                    {project.price}
                  </p>
                )}
                {detail.areaLabel && (
                  <p className="text-white/50 text-xs tracking-widest uppercase mb-8">
                    {detail.areaLabel}
                  </p>
                )}
                <GoldButton href={`/contact?project=${project.slug}`}>
                  Enquire Now
                </GoldButton>
              </div>
            </div>

            {/* Right — showcase image */}
            <div className="relative aspect-[4/3] lg:aspect-[5/4] rounded-2xl overflow-hidden">
              <MediaImage
                src={detail.heroShowcaseImage ?? project.image}
                alt={project.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          {/* Tab nav */}
          {tabs.length > 0 && (
            <nav className="border-t border-white/15 flex gap-8 lg:gap-12 pt-5">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => scrollToSection(tab.id)}
                  className={`text-xs font-semibold tracking-[0.2em] uppercase pb-3 transition-colors relative ${
                    activeTab === tab.id ? "text-white" : "text-white/40 hover:text-white/70"
                  }`}
                >
                  {tab.label}
                  {activeTab === tab.id && (
                    <span className="absolute bottom-0 left-0 right-0 h-px bg-gold-light" />
                  )}
                </button>
              ))}
            </nav>
          )}
        </div>
      </section>

      {/* Overview */}
      {(detail.overviewImage || detail.overviewTitle || detail.overviewBody) && (
        <SectionDark id="overview">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {detail.overviewImage ? (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden order-2 lg:order-1">
                <MediaImage
                  src={detail.overviewImage}
                  alt={detail.overviewTitle || project.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            ) : null}
            <div className={`order-1 ${detail.overviewImage ? "lg:order-2" : "lg:col-span-2"}`}>
              {detail.overviewTitle && (
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-medium leading-tight mb-6">
                  {detail.overviewTitle}
                </h2>
              )}
              {detail.overviewBody && (
                <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-lg">
                  {detail.overviewBody}
                </p>
              )}
              <GoldButton href={`/contact?project=${project.slug}`} variant="outline">
                Download Catalogue
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
                </svg>
              </GoldButton>
            </div>
          </div>
        </SectionDark>
      )}

      {/* Virtual Tour */}
      {(detail.virtualTourImage || detail.virtualTourTitle || detail.virtualTourBody) && (
        <SectionDark id="virtual-tour" className="bg-[#0a0310]">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className={detail.virtualTourImage ? "" : "lg:col-span-2"}>
              {detail.virtualTourTitle && (
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-medium leading-tight mb-6">
                  {detail.virtualTourTitle}
                </h2>
              )}
              {detail.virtualTourBody && (
                <p className="text-white/60 text-sm leading-relaxed mb-8 max-w-lg">
                  {detail.virtualTourBody}
                </p>
              )}
              <GoldButton href={`/contact?project=${project.slug}`}>
                Take a Virtual Tour
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </GoldButton>
            </div>
            {detail.virtualTourImage && (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden group">
                <MediaImage
                  src={detail.virtualTourImage}
                  alt={detail.virtualTourTitle || "Virtual tour"}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-black/40 backdrop-blur-sm px-5 py-2.5 rounded-full border border-white/20">
                    <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182" />
                    </svg>
                    <span className="text-white text-sm font-semibold tracking-wider">360°</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </SectionDark>
      )}

      {/* Amenities carousel */}
      {amenityCards.length > 0 && (
        <SectionDark id="amenities">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-10 lg:mb-14">
            Where Every Space Becomes a Story
          </h2>
          <div className="relative">
            <div
              ref={carouselRef}
              className="flex gap-5 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-2"
            >
              {amenityCards.map((card, index) => (
                <div
                  key={`${card.title}-${index}`}
                  data-amenity-card
                  className="shrink-0 snap-start w-[85%] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] bg-white/4 border border-white/10 rounded-2xl overflow-hidden"
                >
                  {card.image && (
                    <div className="relative aspect-[16/10]">
                      <MediaImage src={card.image} alt={card.title} fill className="object-cover" sizes="33vw" />
                    </div>
                  )}
                  <div className="p-5 lg:p-6">
                    <h3 className="font-serif text-gold-light text-lg font-medium mb-2">
                      {card.title}
                    </h3>
                    <p className="text-white/55 text-xs leading-relaxed">{card.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {amenityCards.length > 3 && (
              <div className="flex items-center justify-between mt-8">
                <div className="flex gap-2">
                  {Array.from({ length: maxAmenityIndex + 1 }).map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => scrollAmenitiesTo(i)}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        amenityIndex === i ? "bg-gold-light" : "bg-white/20"
                      }`}
                      aria-label={`Slide ${i + 1}`}
                    />
                  ))}
                </div>
                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => scrollAmenities("prev")}
                    disabled={amenityIndex === 0}
                    className="text-white/50 hover:text-white disabled:opacity-30 transition-colors"
                    aria-label="Previous"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => scrollAmenities("next")}
                    disabled={amenityIndex >= maxAmenityIndex}
                    className="text-white/50 hover:text-white disabled:opacity-30 transition-colors"
                    aria-label="Next"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                    </svg>
                  </button>
                </div>
              </div>
            )}
          </div>
        </SectionDark>
      )}

      {/* Pillars grid */}
      {detail.pillars && detail.pillars.length > 0 && (
        <SectionDark className="bg-[#0a0310]">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10 lg:mb-14">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-2">
                {detail.pillarsTitle || `${project.city} Growth Story`}
              </h2>
              {detail.pillarsSubtitle && (
                <p className="text-white/50 text-sm">{detail.pillarsSubtitle}</p>
              )}
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {detail.pillars.map((pillar) => (
              <div key={pillar.title}>
                <h3 className="text-sm font-semibold tracking-wide uppercase mb-4">
                  {pillar.title}
                </h3>
                {pillar.image && (
                  <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4">
                    <MediaImage src={pillar.image} alt={pillar.title} fill className="object-cover" sizes="33vw" />
                  </div>
                )}
                <p className="text-white/55 text-xs leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>
        </SectionDark>
      )}

      {/* Investment */}
      {detail.investmentCards && detail.investmentCards.length > 0 && (
        <SectionDark>
          <p className="text-white/40 text-xs tracking-[0.2em] uppercase mb-2 text-center">
            {detail.investmentTitle || "Faith Fuels Fortune"}
          </p>
          <div className="grid sm:grid-cols-2 gap-8 lg:gap-12 mt-8">
            {detail.investmentCards.map((card) => (
              <div key={card.title}>
                <h3 className="font-serif text-2xl font-medium mb-4">{card.title}</h3>
                {card.image && (
                  <div className="relative aspect-[16/9] rounded-xl overflow-hidden mb-4">
                    <MediaImage src={card.image} alt={card.title} fill className="object-cover" sizes="50vw" />
                  </div>
                )}
                <p className="text-white/55 text-xs leading-relaxed">{card.description}</p>
              </div>
            ))}
          </div>
        </SectionDark>
      )}

      {detail.buyerKnow && (
        <SectionDark>
          <div className="pt-2">
            <h3 className="font-serif text-2xl sm:text-3xl font-medium mb-4">
              What Buyers Should Know Before Exploring {project.name}
            </h3>
            <p className="text-white/55 text-sm leading-relaxed max-w-3xl mb-4">
              {detail.buyerKnow}
            </p>
            {detail.designedFor && (
              <>
                <button
                  type="button"
                  onClick={() => setBuyerExpanded((e) => !e)}
                  className="flex items-center gap-2 text-white/40 hover:text-white/70 text-sm mt-4 transition-colors"
                >
                  <svg
                    className={`w-4 h-4 transition-transform ${buyerExpanded ? "rotate-180" : ""}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                  </svg>
                </button>
                {buyerExpanded && (
                  <div className="mt-6 pt-6 border-t border-white/10">
                    <h4 className="font-serif text-xl font-medium mb-3">
                      Who {project.name} Is Designed For
                    </h4>
                    <p className="text-white/55 text-sm leading-relaxed max-w-3xl">
                      {detail.designedFor}
                    </p>
                  </div>
                )}
              </>
            )}
          </div>
        </SectionDark>
      )}

      <LocationPlotsSection
        location={project.location}
        plots={detail.plots}
        mapCoords={project.mapCoords}
        mapEmbedUrl={project.mapEmbedUrl}
      />



      {detail.faqs?.length ? (
        <SectionDark>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-3">
            {detail.faqTitle || "Frequently Asked Questions"}
          </h2>
          {detail.faqIntro ? (
            <p className="text-white/55 text-sm mb-10 max-w-2xl">{detail.faqIntro}</p>
          ) : null}
          <div className="space-y-3">
            {detail.faqs.map((faq) => (
              <div
                key={faq.question}
                className="border border-white/10 rounded-2xl px-6 py-5"
              >
                <h3 className="font-medium text-white text-sm sm:text-base mb-2">
                  {faq.question}
                </h3>
                <p className="text-white/55 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </SectionDark>
      ) : null}

      {/* Enquiry form */}
      <Suspense fallback={null}>
        <EnquiryForm propertyId={project.slug} propertyName={project.name} />
      </Suspense>

      {related.length > 0 && (
        <section className="py-12 lg:py-16 bg-cream">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-8">
              Similar Projects
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((item) => (
                <ProjectsListingCard key={item.slug} project={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Link
        href={`/contact?project=${project.slug}`}
        className="fixed bottom-6 right-6 z-50 px-6 py-3.5 bg-gradient-to-r from-gold-light to-gold text-burgundy-dark font-bold text-xs tracking-[0.15em] uppercase rounded-full shadow-lg shadow-gold/20 hover:brightness-110 transition-all"
      >
        Enquire Now
      </Link>
    </>
  );
}
