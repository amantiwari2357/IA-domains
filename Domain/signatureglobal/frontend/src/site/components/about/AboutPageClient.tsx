"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  ShieldCheck,
  Building2,
  TreePine,
  CheckCircle2,
  Sparkles,
  Target,
  Compass,
  Layers,
  Activity,
  Award,
  ArrowUpRight,
  Users,
  Clock,
  Maximize2,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import { useScrollReveal } from "@/site/lib/useScrollReveal";

// Key Performance Metrics Strip
const KEY_METRICS = [
  { value: "41,000+", label: "Happy Families", sub: "Trusted homeowners delivered" },
  { value: "19.2+ Mn", label: "Sq. Ft. Delivered", sub: "Benchmark execution speed" },
  { value: "27+", label: "Green Certified", sub: "IGBC Gold & EDGE standards" },
  { value: "23.2+ Mn", label: "Sq. Ft. In Pipeline", sub: "Prime Gurugram corridors" },
];

// Tab data matching Image 2 ("Five data problems we get hired to fix")
const PILLARS_DATA = [
  {
    id: "late-delivery",
    tabLabel: "Late delivery risk",
    number: "01",
    headline: "Construction delays become exponentially costly when discovered too late.",
    description:
      "We measure the cost, supply chain dependencies, and critical-path milestones before breaking ground. With monolithic aluminum formwork and pre-engineered components, our delivery timelines are measurable, predictable, and strictly adhered to.",
    linkText: "Real-time Construction Audits & Milestone Tracking",
    linkHref: "/projects",
    image: "/images/about/blueprint-highres.jpg",
    alt: "Signature Global architectural and engineering master planning",
    tag: "PRE-CAST VELOCITY",
  },
  {
    id: "fragmented-planning",
    tabLabel: "Fragmented planning",
    number: "02",
    headline: "Siloed architectural planning compromises livability and natural light.",
    description:
      "We integrate structural, MEP, and biophilic landscape engineering into a single unified 3D BIM model. Every residence achieves cross-ventilation, optimized acoustic buffering, and panoramic skyline orientations.",
    linkText: "BIM Architectural Modeling & Design Standards",
    linkHref: "/projects",
    image: "/images/about/blueprint-architects.png",
    alt: "Unified BIM planning and architectural engineering",
    tag: "UNIFIED 3D BIM",
  },
  {
    id: "hidden-costs",
    tabLabel: "Conflicting numbers",
    number: "03",
    headline: "Vague carpet areas and sudden loading escalation destroy investor ROI.",
    description:
      "We measure every square foot to the millimeter against Haryana RERA statutory standards. Homebuyers receive 100% price certainty, guaranteed carpet area certificates, and transparent milestone-based escrow accounts.",
    linkText: "RERA Compliance & Title Governance Disclosures",
    linkHref: "/disclaimer",
    image: "/images/about/blueprint-highres.jpg",
    alt: "Transparent documentation and legal governance",
    tag: "100% RERA GOVERNANCE",
  },
  {
    id: "unexplained-spend",
    tabLabel: "Unexplained spend",
    number: "04",
    headline: "Inefficient building envelopes inflate recurring maintenance for decades.",
    description:
      "By engineering high-performance thermal insulation, double-glazed windows, and on-site solar grids, we reduce lifetime household energy expenditures by up to 28% across all our developments.",
    linkText: "Lifetime Energy Efficiency & Cost Breakdown",
    linkHref: "/projects",
    image: "/images/about/luxury-tower.jpg",
    alt: "Energy efficient building design and sustainable infrastructure",
    tag: "IGBC GOLD EFFICIENCY",
  },
  {
    id: "non-green",
    tabLabel: "Future obsolescence",
    number: "05",
    headline: "Legacy architecture rapidly depreciates in an eco-conscious economy.",
    description:
      "We design forward-compatible smart homes equipped with EV charging infrastructure, IoT water metering, and IGBC Gold certified materials that retain high secondary-market demand for generations.",
    linkText: "IGBC Gold & EDGE Green Building Certifications",
    linkHref: "/projects",
    image: "/images/about/hero-architecture.jpg",
    alt: "Future-ready sustainable residential developments",
    tag: "FUTURE-PROOF VALUE",
  },
];

// Case Studies data matching Image 5 ("Every project leaves a number behind")
const CASE_STUDIES = [
  {
    id: 1,
    tag: "COST BREAKDOWNS & APPRECIATION",
    title: "How to measure the cost of a slow decision window",
    subtitle: "A simple framework to turn corridor delay into compounded capital gains on Dwarka Expressway.",
    linkText: "READ FULL STORY",
    linkHref: "/projects",
    image: "/images/about/luxury-tower.jpg",
    stat: "+42%",
    statLabel: "3-Yr Capital Growth on DXP",
  },
  {
    id: 2,
    tag: "ENGINEERING ACCELERATION",
    title: "How pre-cast engineering cuts 14 months off delivery timelines",
    subtitle: "A comprehensive case study on monolithic aluminum formwork at Signature Global Titanium SPR.",
    linkText: "READ FULL STORY",
    linkHref: "/projects",
    image: "/images/about/commercial-plaza.jpg",
    stat: "14 Mo.",
    statLabel: "Handover Acceleration",
  },
  {
    id: 3,
    tag: "CAPITAL APPRECIATION",
    title: "Strategic land acquisition along the SPR & Cloverleaf junction",
    subtitle: "Measuring infrastructural catalysts before metro connectivity breaks ground.",
    linkText: "READ FULL STORY",
    linkHref: "/projects",
    image: "/images/about/hero-architecture.jpg",
    stat: "100%",
    statLabel: "RERA Escrow Transparency",
  },
];

export default function AboutPageClient() {
  const [activeTab, setActiveTab] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Hook for automatic scroll animations
  const revealRef = useScrollReveal();

  const currentPillar = PILLARS_DATA[activeTab];

  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev === 0 ? CASE_STUDIES.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCarouselIndex((prev) => (prev === CASE_STUDIES.length - 1 ? 0 : prev + 1));
  };

  return (
    <div
      ref={revealRef}
      className="min-h-screen bg-[#f8faf7] text-[#111827] font-sans antialiased selection:bg-[#23753b] selection:text-white pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 select-none w-full"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">

        {/* =========================================================================
            SECTION 1: TOP HEADER CARD (Same Style as Contact Us, No Top Image, With Corner Stripes)
        ========================================================================= */}
        <div className="relative bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm overflow-hidden sg-reveal is-visible">
          
          {/* Top-Left Decorative Brand Green Wave */}
          <div className="absolute top-6 left-6 flex items-center gap-1.5 opacity-90 pointer-events-none animate-sg-float">
            <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 6C7 11 11 13 11 18C11 23 7 25 7 30C7 35 11 36 11 41" stroke="#70a83b" strokeWidth="4.5" strokeLinecap="round"/>
              <path d="M19 6C19 11 23 13 23 18C23 23 19 25 19 30C19 35 23 36 23 41" stroke="#23753b" strokeWidth="4.5" strokeLinecap="round"/>
              <path d="M31 6C31 11 35 13 35 18C35 23 31 25 31 30C31 35 35 36 35 41" stroke="#acd58c" strokeWidth="4.5" strokeLinecap="round"/>
            </svg>
          </div>

          {/* Corner Diagonal Stripes (Matching User Uploaded Image 2) */}
          <div className="absolute -top-10 -right-10 pointer-events-none opacity-20 hidden sm:block">
            <svg width="150" height="150" viewBox="0 0 150 150" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="20" y1="0" x2="150" y2="130" stroke="#1c6b34" strokeWidth="9" strokeLinecap="round" />
              <line x1="45" y1="0" x2="150" y2="105" stroke="#1c6b34" strokeWidth="9" strokeLinecap="round" />
              <line x1="70" y1="0" x2="150" y2="80" stroke="#1c6b34" strokeWidth="9" strokeLinecap="round" />
              <line x1="95" y1="0" x2="150" y2="55" stroke="#1c6b34" strokeWidth="9" strokeLinecap="round" />
            </svg>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-8 sm:pt-4">
            
            {/* Left Column: Brand Styled Headline Bubble */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-block bg-[#eef7ee] border border-[#70a83b]/30 px-6 sm:px-9 py-4 sm:py-5 rounded-[22px] sm:rounded-[28px] shadow-sm hover:scale-[1.01] transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#23753b] animate-ping" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1c6b34]">
                    Adding Real Value To Your Dreams
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#0e2617] tracking-tight leading-[1.18]">
                  About <span className="text-[#23753b]">Signature Global</span>
                </h1>
              </div>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-light max-w-xl">
                Signature Global (India) Limited is one of India&apos;s leading real estate development companies, reshaping the housing market with sustainable, IGBC Gold certified residential communities and commercial landmarks across Northern India.
              </p>
            </div>

            {/* Right Column: Key Accreditations & Social Badges */}
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 rounded-2xl bg-[#f8faf7] border border-gray-200 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#eef7ee] text-[#1c6b34] flex items-center justify-center font-bold text-xs">
                    <ShieldCheck className="size-4" />
                  </span>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">
                      100% HARERA Governance
                    </span>
                    <span className="text-[11px] text-gray-500 block">
                      Clear titles &amp; statutory escrow disclosures
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-[#eef7ee] text-[#1c6b34] flex items-center justify-center font-bold text-xs">
                    <TreePine className="size-4" />
                  </span>
                  <div>
                    <span className="text-xs font-bold text-gray-900 block">
                      Green Certified Living
                    </span>
                    <span className="text-[11px] text-gray-500 block">
                      IGBC Gold &amp; EDGE sustainability standards
                    </span>
                  </div>
                </div>
              </div>

              {/* Social Icon Pills */}
              <div className="inline-flex items-center gap-3 bg-white border border-gray-200 rounded-full px-4 py-2.5 shadow-sm">
                <a
                  href="https://facebook.com/SignatureGlobalIndia"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#eef7ee] hover:bg-[#1c6b34] text-[#1c6b34] hover:text-white border border-[#70a83b]/30 flex items-center justify-center transition-all hover:scale-110 shadow-xs cursor-pointer"
                  aria-label="Facebook"
                >
                  <Facebook className="size-4 fill-current" />
                </a>
                <a
                  href="https://twitter.com/SignatureGlobal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#eef7ee] hover:bg-[#1c6b34] text-[#1c6b34] hover:text-white border border-[#70a83b]/30 flex items-center justify-center transition-all hover:scale-110 shadow-xs cursor-pointer"
                  aria-label="Twitter"
                >
                  <Twitter className="size-4 fill-current" />
                </a>
                <a
                  href="https://linkedin.com/company/signature-global"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#eef7ee] hover:bg-[#1c6b34] text-[#1c6b34] hover:text-white border border-[#70a83b]/30 flex items-center justify-center transition-all hover:scale-110 shadow-xs cursor-pointer"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="size-4 fill-current" />
                </a>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            KEY NUMBERS COUNTER SECTION (Scroll Animated)
        ========================================================================= */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {KEY_METRICS.map((stat, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-gray-200 text-center sg-reveal sg-card-hover shadow-xs"
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              <span className="block text-2xl sm:text-4xl font-extrabold text-[#1c6b34] tracking-tight">
                {stat.value}
              </span>
              <span className="block text-xs sm:text-sm font-bold text-gray-900 mt-1">
                {stat.label}
              </span>
              <span className="block text-[11px] text-gray-500 mt-0.5 font-light">
                {stat.sub}
              </span>
            </div>
          ))}
        </div>

        {/* =========================================================================
            SECTION 2: FIVE DATA PROBLEMS / PILLARS (Matching Image 2)
            Clean horizontal tabs with active state, large statement, and blueprint image
        ========================================================================= */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm sg-reveal">
          
          {/* Eyebrow and Heading */}
          <div className="mb-10">
            <span className="text-[11px] font-bold text-[#1c6b34] tracking-widest uppercase block mb-3">
              FIVE BUYER PAINS
            </span>
            <h2 className="text-3xl sm:text-5xl lg:text-5xl font-medium tracking-tight text-[#0e2617] leading-[1.12]">
              Five real estate standards <br />
              we were built to redefine
            </h2>
          </div>

          {/* Clean Horizontal Tabs Bar */}
          <div className="border border-gray-200 overflow-x-auto no-scrollbar mb-8 rounded-lg">
            <div className="flex items-center min-w-[700px]">
              {PILLARS_DATA.map((pillar, idx) => {
                const isActive = activeTab === idx;
                return (
                  <button
                    key={pillar.id}
                    onClick={() => setActiveTab(idx)}
                    className={`flex-1 py-4 px-5 text-left text-xs sm:text-sm font-semibold transition-all border-r last:border-r-0 border-gray-200 relative cursor-pointer ${
                      isActive
                        ? "text-[#0e2617] bg-[#f8faf7]"
                        : "text-gray-500 hover:text-gray-900 bg-[#fafafa]"
                    }`}
                  >
                    {/* Active top brand green bar indicator */}
                    {isActive && (
                      <span className="absolute top-0 left-0 right-0 h-[3px] bg-[#23753b]" />
                    )}
                    <span className="block truncate">{pillar.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content Card (Split Layout) */}
          <div className="border border-gray-200 bg-white p-6 sm:p-8 lg:p-10 rounded-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column Text Content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-mono font-bold text-[#23753b]">
                    {currentPillar.number}
                  </span>
                  <div className="w-10 h-[1.5px] bg-[#70a83b]/60" />
                  <span className="text-[10px] font-mono tracking-wider text-gray-400 uppercase">
                    {currentPillar.tag}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-medium text-[#0e2617] leading-snug">
                  {currentPillar.headline}
                </h3>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-light">
                  {currentPillar.description}
                </p>

                <div className="pt-4">
                  <Link
                    href={currentPillar.linkHref}
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1c6b34] hover:text-[#0e2617] group"
                  >
                    <span>{currentPillar.linkText}</span>
                    <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>

              {/* Right Column High-Res Architectural Photo with subtle hover zoom */}
              <div className="lg:col-span-7 relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden border border-gray-200 shadow-sm rounded-xl group">
                <Image
                  src={currentPillar.image}
                  alt={currentPillar.alt}
                  fill
                  className="object-cover object-center filter contrast-[1.05] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              </div>

            </div>
          </div>

        </div>

        {/* =========================================================================
            SECTION 3: OUR APPROACH (Matching Image 3)
            Off-white background with 3 diagram cards (Baseline, Root cause, Proof)
        ========================================================================= */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm sg-reveal">
          
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-12 items-start">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-bold text-[#1c6b34] tracking-widest uppercase block mb-3">
                OUR APPROACH
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-[#0e2617] leading-[1.12]">
                We only fix what <br />
                we can measure
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed font-light pt-2">
                We measure what your problem costs before we propose anything. If the savings will
                not cover the cost of fixing it, we say so and stop there.
              </p>
            </div>
          </div>

          {/* 3 Step Diagram Cards with Staggered Scroll Animations */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-gray-200 pt-10">
            
            {/* Step 1: Baseline */}
            <div className="space-y-6 sg-reveal sg-card-hover" style={{ transitionDelay: "100ms" }}>
              <div className="w-full aspect-[4/3] bg-[#f8faf7] border border-gray-200 p-4 flex items-center justify-center relative overflow-hidden group shadow-xs rounded-xl">
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                <div className="relative w-44 h-44 rounded-full border border-[#70a83b]/30 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <div className="w-32 h-32 rounded-full border border-[#70a83b]/20 flex items-center justify-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-[#0e2617] to-[#1c6b34] rounded-md shadow-md flex items-center justify-center text-white">
                      <Layers className="size-6 text-[#acd58c]" />
                    </div>
                  </div>
                  <span className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded bg-white border border-[#70a83b]/40 flex items-center justify-center text-[10px] text-[#23753b]">
                    <ShieldCheck className="size-3 text-[#23753b]" />
                  </span>
                  <span className="absolute bottom-2 left-1/2 -translate-x-1/2 w-6 h-6 rounded bg-white border border-[#70a83b]/40 flex items-center justify-center text-[10px] text-[#23753b]">
                    <Activity className="size-3 text-[#23753b]" />
                  </span>
                  <span className="absolute left-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded bg-white border border-[#70a83b]/40 flex items-center justify-center text-[10px] text-[#23753b]">
                    <TrendingUp className="size-3 text-[#23753b]" />
                  </span>
                  <span className="absolute right-2 top-1/2 -translate-y-1/2 w-6 h-6 rounded bg-white border border-[#70a83b]/40 flex items-center justify-center text-[10px] text-[#23753b]">
                    <Compass className="size-3 text-[#23753b]" />
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-medium text-[#0e2617] mb-2">Baseline</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  We establish where the problem starts, what it affects, and what it costs. You get
                  the number and the method behind it.
                </p>
              </div>
            </div>

            {/* Step 2: Root cause */}
            <div className="space-y-6 sg-reveal sg-card-hover" style={{ transitionDelay: "220ms" }}>
              <div className="w-full aspect-[4/3] bg-[#f8faf7] border border-gray-200 p-4 flex items-center justify-center relative overflow-hidden group shadow-xs rounded-xl">
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                <div className="relative flex items-center gap-6 group-hover:scale-105 transition-transform duration-500">
                  <div className="w-14 h-14 bg-[#eef7ee] border border-[#70a83b]/40 rounded-md shadow-xs flex items-center justify-center">
                    <div className="space-y-1">
                      <div className="w-6 h-1 bg-[#1c6b34] rounded-full" />
                      <div className="w-4 h-1 bg-[#23753b] rounded-full" />
                      <div className="w-5 h-1 bg-[#70a83b] rounded-full" />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2 relative">
                    <div className="w-6 h-[1.5px] bg-[#70a83b]/50" />
                    <div className="w-6 h-[1.5px] bg-[#70a83b]/50" />
                    <div className="w-6 h-[1.5px] bg-[#70a83b]/50" />
                    <div className="w-6 h-[1.5px] bg-[#70a83b]/50" />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="w-5 h-5 rounded-full border border-[#70a83b]/50 bg-white flex items-center justify-center text-[9px] text-[#1c6b34]">
                      •
                    </span>
                    <span className="w-5 h-5 rounded-full border border-[#70a83b]/50 bg-white flex items-center justify-center text-[9px] text-[#1c6b34]">
                      •
                    </span>
                    <span className="w-5 h-5 rounded-full border border-[#70a83b]/50 bg-white flex items-center justify-center text-[9px] text-[#1c6b34]">
                      •
                    </span>
                    <span className="w-5 h-5 rounded-full border border-[#70a83b]/50 bg-white flex items-center justify-center text-[9px] text-[#1c6b34]">
                      •
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-medium text-[#0e2617] mb-2">Root cause</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  We identify what is driving the problem: architecture, workload, cost, data quality,
                  or process. Until the cause is clear, implementation is guesswork.
                </p>
              </div>
            </div>

            {/* Step 3: Proof */}
            <div className="space-y-6 sg-reveal sg-card-hover" style={{ transitionDelay: "340ms" }}>
              <div className="w-full aspect-[4/3] bg-[#f8faf7] border border-gray-200 p-4 flex items-center justify-center relative overflow-hidden group shadow-xs rounded-xl">
                <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                <div className="relative w-44 h-32 border-l border-b border-gray-300 flex items-end justify-between p-2 group-hover:scale-105 transition-transform duration-500">
                  <svg
                    className="w-full h-full overflow-visible"
                    viewBox="0 0 100 60"
                    fill="none"
                  >
                    <path
                      d="M 0 45 L 20 35 L 40 48 L 50 25 L 60 40"
                      stroke="#d1d5db"
                      strokeWidth="1.5"
                      strokeDasharray="2 2"
                    />
                    <path
                      d="M 50 35 Q 70 30 100 5"
                      stroke="#23753b"
                      strokeWidth="2.5"
                      fill="none"
                    />
                    <circle cx="100" cy="5" r="4" fill="#70a83b" />
                  </svg>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-medium text-[#0e2617] mb-2">Proof</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  We measure the change on your data, in your environment. The result, method, and code
                  stay with you.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* =========================================================================
            SECTION 4: DEFINED PROBLEM & MEASURABLE BASELINE (Matching Image 4)
        ========================================================================= */}
        <div className="bg-[#0e2617] text-white rounded-[28px] sm:rounded-[36px] p-6 sm:p-10 lg:p-12 shadow-xl border border-white/10 sg-reveal">
          
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-white leading-[1.12] mb-3">
              Start with one defined problem <br />
              and a measurable baseline
            </h2>
            <p className="text-gray-300/80 text-sm font-light">
              Start with a fixed-price assessment focused on one costly problem. Expand only if the
              findings justify it.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1: Diagnosis */}
            <div className="border border-white/10 bg-[#07190e] p-8 rounded-2xl flex flex-col justify-between group hover:border-[#70a83b]/60 transition-all duration-300 shadow-lg hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-10 h-10 flex items-center justify-center">
                  <div className="grid grid-cols-2 gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-gray-600" />
                    <span className="w-3 h-3 rounded-full bg-gray-600" />
                    <span className="w-3 h-3 rounded-full bg-[#70a83b]" />
                    <span className="w-3 h-3 rounded-full bg-gray-600" />
                  </div>
                </div>

                <h3 className="text-2xl font-medium text-white tracking-tight">
                  Diagnosis
                </h3>

                <p className="text-gray-300/85 text-xs sm:text-sm leading-relaxed font-light">
                  We start with interviews and an architecture review, using production data only if
                  the agreed scope requires it. You leave with a calculated cost and clear priorities.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#acd58c] underline underline-offset-4 decoration-white/40 hover:decoration-[#acd58c] transition-colors"
                >
                  <span>Read more</span>
                </Link>
              </div>
            </div>

            {/* Card 2: Measurement pilot */}
            <div className="border border-white/10 bg-gradient-to-br from-[#123620] via-[#0e2617] to-[#07190e] p-8 rounded-2xl flex flex-col justify-between group hover:border-[#70a83b]/60 transition-all duration-300 shadow-lg hover:-translate-y-1">
              <div className="space-y-4">
                <div className="w-10 h-10 flex items-center">
                  <div className="flex items-center gap-1.5 h-7">
                    <span className="w-1.5 h-7 rounded-full bg-[#70a83b]" />
                    <span className="w-1.5 h-7 rounded-full bg-[#70a83b]" />
                    <span className="w-1.5 h-7 rounded-full bg-[#23753b]" />
                    <span className="w-1.5 h-7 rounded-full bg-[#23753b]/70" />
                    <span className="w-1.5 h-7 rounded-full bg-gray-600" />
                    <span className="w-1.5 h-7 rounded-full bg-gray-600" />
                  </div>
                </div>

                <h3 className="text-2xl font-medium text-white tracking-tight">
                  Measurement pilot
                </h3>

                <p className="text-gray-300/85 text-xs sm:text-sm leading-relaxed font-light">
                  One process or one source, with a working proof built in your cloud. You leave with
                  the result, the method, and reusable code, with the agreed scope including
                  implementation.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-white/10">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-white hover:text-[#acd58c] underline underline-offset-4 decoration-white/40 hover:decoration-[#acd58c] transition-colors"
                >
                  <span>Read more</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* =========================================================================
            SECTION 5: CASE STUDIES & BENCHMARKS (Matching Image 5)
        ========================================================================= */}
        <div id="case-studies" className="bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm sg-reveal">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 mb-10 items-start">
            <div className="lg:col-span-7">
              <span className="text-[11px] font-bold text-[#1c6b34] tracking-widest uppercase block mb-3">
                CASE STUDIES
              </span>
              <h2 className="text-3xl sm:text-5xl font-medium tracking-tight text-[#0e2617] leading-[1.12]">
                Every project leaves <br />
                a number behind
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-light pt-2">
                Some clients remain unnamed. We publish the industry, the situation, the measured
                result, and the calculation method. We identify the company only with its consent.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            {CASE_STUDIES.slice(0, 2).map((study, idx) => (
              <div
                key={study.id}
                className="border border-gray-200 bg-white p-6 sm:p-8 flex flex-col justify-between group hover:border-[#1c6b34]/60 transition-all duration-300 shadow-xs rounded-2xl sg-reveal sg-card-hover"
                style={{ transitionDelay: `${idx * 150}ms` }}
              >
                <div>
                  <span className="text-[10px] font-mono font-semibold tracking-wider text-[#1c6b34] uppercase block mb-4 border border-[#70a83b]/30 bg-[#eef7ee] w-fit px-2 py-0.5 rounded-sm">
                    {study.tag}
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                    <div className="sm:col-span-6 relative aspect-[16/11] bg-[#0e2617] overflow-hidden border border-gray-200 shadow-xs rounded-lg">
                      <Image
                        src={study.image}
                        alt={study.title}
                        fill
                        className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      />
                    </div>

                    <div className="sm:col-span-6 space-y-3">
                      <h3 className="text-xl sm:text-2xl font-medium text-[#0e2617] leading-snug">
                        {study.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                        {study.subtitle}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href={study.linkHref}
                    className="text-xs font-mono font-bold tracking-wider text-[#0e2617] hover:text-[#1c6b34] uppercase inline-flex items-center gap-1 group/btn"
                  >
                    <span>{study.linkText}</span>
                    <ArrowRight className="size-3 transition-transform group-hover/btn:translate-x-1" />
                  </Link>

                  <div className="text-right">
                    <span className="text-sm font-bold text-[#1c6b34] block">
                      {study.stat}
                    </span>
                    <span className="text-[10px] text-gray-500 block">
                      {study.statLabel}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrevSlide}
                className="w-10 h-10 border border-gray-200 hover:border-[#1c6b34] rounded-full flex items-center justify-center text-gray-700 hover:text-[#1c6b34] hover:bg-[#f8faf7] transition-all cursor-pointer shadow-xs active:scale-95"
                aria-label="Previous case study"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                onClick={handleNextSlide}
                className="w-10 h-10 border border-gray-200 hover:border-[#1c6b34] rounded-full flex items-center justify-center text-gray-700 hover:text-[#1c6b34] hover:bg-[#f8faf7] transition-all cursor-pointer shadow-xs active:scale-95"
                aria-label="Next case study"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#1c6b34] hover:text-[#0e2617] group"
            >
              <span>See use cases</span>
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

        </div>

        {/* =========================================================================
            SECTION 6: EXECUTIVE LEADERSHIP (Signature Global Legacy)
        ========================================================================= */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm sg-reveal">
          
          <div className="max-w-2xl mb-10">
            <span className="text-[11px] font-bold text-[#1c6b34] tracking-widest uppercase block mb-3">
              EXECUTIVE LEADERSHIP
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0e2617]">
              Guided by decades of execution rigor
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm mt-2 font-light">
              The founding visionaries behind over 41,000+ delivered residences across Northern India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: "Mr. Pradeep Kumar Aggarwal",
                role: "Chairman & Whole Time Director",
                bio: "Pioneered sustainable, IGBC Gold-certified housing with unwavering execution rigor.",
              },
              {
                name: "Mr. Lalit Kumar Aggarwal",
                role: "Vice Chairman & Whole Time Director",
                bio: "Drives land acquisitions and integrated master planning along Dwarka Expressway and SPR.",
              },
              {
                name: "Mr. Ravi Aggarwal",
                role: "Managing Director",
                bio: "Spearheads operational engineering, pre-cast construction, and quality benchmarks.",
              },
              {
                name: "Mr. Devender Aggarwal",
                role: "Joint Managing Director",
                bio: "Leads governance, investor relations, customer satisfaction, and fiscal discipline.",
              },
            ].map((leader, idx) => (
              <div
                key={idx}
                className="border border-gray-200 bg-[#f8faf7] p-6 flex flex-col justify-between shadow-xs hover:border-[#1c6b34]/40 transition-all rounded-2xl sg-reveal sg-card-hover"
                style={{ transitionDelay: `${idx * 120}ms` }}
              >
                <div>
                  <div className="w-10 h-10 bg-white text-[#1c6b34] border border-[#70a83b]/30 flex items-center justify-center font-mono font-bold text-xs mb-4 rounded-lg shadow-2xs">
                    {leader.name.split(" ")[1]?.charAt(0) || "S"}
                  </div>
                  <h3 className="text-base font-bold text-[#0e2617]">
                    {leader.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#1c6b34] mt-1 mb-3">
                    {leader.role}
                  </p>
                  <p className="text-xs text-gray-600 font-light leading-relaxed">
                    {leader.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* =========================================================================
            SECTION 7: CLOSING CALL TO ACTION
        ========================================================================= */}
        <div className="relative bg-[#0e2617] text-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-14 lg:p-16 text-center shadow-xl border border-white/10 overflow-hidden sg-reveal">
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#1c6b34]/25 rounded-full blur-3xl pointer-events-none" />

          {/* Corner Diagonal Stripes (Matching User Uploaded Image 2) */}
          <div className="absolute -bottom-8 -left-8 pointer-events-none opacity-25">
            <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="10" y1="180" x2="180" y2="10" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="35" y1="180" x2="180" y2="35" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="60" y1="180" x2="180" y2="60" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="85" y1="180" x2="180" y2="85" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
            </svg>
          </div>

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <span className="text-[11px] font-bold text-[#acd58c] tracking-widest uppercase block">
              GET IN TOUCH
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Ready to find your Signature address?
            </h2>
            <p className="text-gray-300 text-xs sm:text-sm font-light max-w-xl mx-auto leading-relaxed">
              Schedule an exclusive preview or visit our master sales gallery in Gurugram.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#1c6b34] hover:bg-[#155729] text-white font-bold text-xs sm:text-sm px-7 py-3.5 rounded-full transition-all shadow-lg border border-[#70a83b]/40 hover:scale-105"
              >
                <span>Schedule A Consultation</span>
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 border border-white/20 hover:bg-white/10 text-white font-medium text-xs sm:text-sm px-7 py-3.5 rounded-full transition-all hover:scale-105"
              >
                <span>Explore Projects</span>
              </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
