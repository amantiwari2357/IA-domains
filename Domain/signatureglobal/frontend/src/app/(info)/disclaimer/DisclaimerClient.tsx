"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ShieldCheck,
  AlertTriangle,
  Scale,
  FileCheck,
  ExternalLink,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  Info,
} from "lucide-react";
import { toast } from "sonner";
import { useScrollReveal } from "@/site/lib/useScrollReveal";

const HIGHLIGHTS = [
  {
    icon: ShieldCheck,
    title: "Authorized Channel Partner",
    desc: "Investors Avenue is an authorized channel partner of Signature Global Group. RERA Reg. No.: RC/REP/HARERA/GGM/1008/740/2025/111.",
  },
  {
    icon: AlertTriangle,
    title: "Artistic Impressions",
    desc: "Visuals, 3D architectural renders, walkthroughs, and landscaped views are artistic impressions meant for illustrative guidance only.",
  },
  {
    icon: Scale,
    title: "Informational Purpose",
    desc: "Information published does not constitute an offer, warranty, or investment advice. Sales are governed by the registered Agreement for Sale.",
  },
  {
    icon: FileCheck,
    title: "Pricing & Approvals",
    desc: "Prices, inventories, and unit specifications are subject to revision without prior notice at the sole discretion of the company as permitted by law.",
  },
];

const LEGAL_SECTIONS = [
  {
    number: "01",
    title: "Authorized Channel Partner & RERA Registration",
    paragraphs: [
      "Disclaimer: Investors Avenue is an authorized channel partner of Signature Global Group. All project details, prices, offers, and availability are subject to change and should be verified with the developer. RERA Registration No.: RC/REP/HARERA/GGM/1008/740/2025/111. Please refer to the applicable project-specific RERA registration for official details.",
      "Signature Global (India) Limited and Investors Avenue strictly adhere to the provisions of the Real Estate (Regulation and Development) Act, 2016 (RERA), and the Haryana Real Estate Regulatory Authority (HARERA) rules.",
      "Prospective buyers, investors, and all visitors are advised to cross-verify all statutory details, sanctioned architectural plans, phase completion dates, and project approvals directly on the official HARERA portal (https://haryanarera.gov.in) before finalizing any commercial transaction.",
    ],
  },
  {
    number: "02",
    title: "Artistic Renderings, Layouts & Floor Plans",
    paragraphs: [
      "The photographs, 3D architectural renders, simulated walkthroughs, computer-generated visual representations, interior model layouts, and landscape illustrations depicted across this website are purely conceptual and intended for general aesthetic guidance.",
      "The actual layout, design, furniture positioning, fitting brands, elevation, landscaping, color palettes, and finishings may vary in the delivered structure in compliance with architectural advisories and approvals from competent statutory authorities.",
    ],
  },
  {
    number: "03",
    title: "Specifications, Amenities & Club Infrastructure",
    paragraphs: [
      "Amenities, clubhouse zones, swimming pools, sport courts, and common recreational areas mentioned on this website are planned as part of the overall development vision. The developer reserves the right to alter, modify, or substitute amenities, equipment brands, or structural components if necessitated by statutory norms, architectural feasibility, or material availability, without diminishing the overall quality standards.",
    ],
  },
  {
    number: "04",
    title: "Pricing, Availability & Payment Plans",
    paragraphs: [
      "Any prices, starting estimates, installment calculations, construction-linked plans (CLP), or down-payment schemes stated on this platform are indicative and subject to change at any moment without prior notice.",
      "Official pricing, statutory charges (such as GST, IFMS, Stamp Duty, Registration Fees, and Power Back-up charges), and unit inventory availability are confirmed only through an authorized booking application and executed Agreement for Sale at our authorized sales galleries.",
    ],
  },
  {
    number: "05",
    title: "No Investment Advice or Commercial Guarantee",
    paragraphs: [
      "Content published on this website is for informational discovery only. Nothing herein shall be construed as financial, legal, taxation, or real estate investment advice.",
      "Signature Global (India) Limited makes no guarantee or warranty, express or implied, regarding future capital appreciation, rental yield projections, or secondary market resale values. Users are urged to exercise independent due diligence and seek professional financial counsel prior to investment.",
    ],
  },
  {
    number: "06",
    title: "Intellectual Property & Copyright",
    paragraphs: [
      "All logos, project names, trademark emblems, brochures, architectural drawings, creative copy, and media assets published on this portal are the proprietary intellectual property of Signature Global (India) Limited. Any unauthorized copying, reproduction, re-distribution, or commercial exploitation is strictly prohibited under Indian copyright and trademark statutes.",
    ],
  },
  {
    number: "07",
    title: "Limitation of Liability",
    paragraphs: [
      "Under no circumstances shall Signature Global (India) Limited, its directors, officers, channel partners, or subsidiaries be liable for any direct, indirect, incidental, consequential, or punitive damages resulting from the use of, or inability to use, the information provided on this platform.",
    ],
  },
];

export default function DisclaimerClient() {
  const router = useRouter();
  const [accepted, setAccepted] = useState(false);
  const revealRef = useScrollReveal();

  const handleAccept = () => {
    setAccepted(true);
    toast.success("Thank you for accepting the Terms of Usage.");
  };

  const handleDecline = () => {
    router.push("/");
  };

  return (
    <div
      ref={revealRef}
      className="min-h-screen bg-[#f8faf7] text-gray-900 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 select-none w-full"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">

        {/* =========================================================================
            HERO CARD (Exact Replica of User Uploaded Image 1)
            TERMS OF USAGE | Welcome | Paragraph | I DECLINE / I ACCEPT | Isometric Illustration
        ========================================================================= */}
        <div className="relative bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm overflow-hidden sg-reveal is-visible">
          
          {/* Subtle Ambient Corner Glow */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#1c6b34]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex items-center gap-3">
                <Image
                  src="/images/sg-logo-main.svg"
                  alt="Signature Global"
                  width={160}
                  height={40}
                  className="h-7 sm:h-8 w-auto object-contain"
                />
                <span className="h-4 w-px bg-gray-300" />
                <span className="text-[11px] font-bold text-gray-500 tracking-widest uppercase block">
                  TERMS OF USAGE
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0e2617] tracking-tight">
                Welcome
              </h1>

              <div className="space-y-4 text-xs sm:text-sm text-gray-700 leading-relaxed font-normal max-w-xl">
                <div className="p-4 sm:p-5 rounded-2xl bg-[#f0f8f2] border-l-4 border-[#1c6b34] text-xs sm:text-sm text-[#0e2617] shadow-xs space-y-2">
                  <div className="flex items-center gap-2 text-[#1c6b34] font-bold uppercase tracking-wider text-[11px]">
                    <ShieldCheck className="size-4 shrink-0" />
                    <span>Authorized Channel Partner Disclaimer</span>
                  </div>
                  <p className="font-medium text-gray-900 leading-relaxed">
                    <strong>Disclaimer:</strong> Investors Avenue is an authorized channel partner of Signature Global Group. All project details, prices, offers, and availability are subject to change and should be verified with the developer.
                  </p>
                  <p className="text-xs font-bold text-[#1c6b34] pt-1 border-t border-[#70a83b]/30">
                    RERA Registration No.: RC/REP/HARERA/GGM/1008/740/2025/111
                  </p>
                  <p className="text-[11px] text-gray-600">
                    Please refer to the applicable project-specific RERA registration for official details.
                  </p>
                </div>

                <p className="text-gray-600 text-xs">
                  The information contained herein is not intended to be a source of financial advice or investment guarantee.
                  Prospective buyers are advised to exercise independent due diligence and verify project terms directly.
                </p>
                <p className="text-gray-500 text-[11px]">
                  Hereby I confirm, I have read and understood the Privacy Policy and terms governing my personal data processing.
                </p>
              </div>

              {/* Action Buttons (I DECLINE / I ACCEPT) */}
              <div className="pt-4 flex items-center gap-6">
                <button
                  type="button"
                  onClick={handleDecline}
                  className="text-xs sm:text-sm font-bold text-gray-500 hover:text-gray-900 transition-colors uppercase tracking-wider cursor-pointer"
                >
                  I DECLINE
                </button>

                <button
                  type="button"
                  onClick={handleAccept}
                  className={`inline-flex items-center gap-2 rounded-full font-bold text-xs sm:text-sm px-8 py-3.5 transition-all shadow-md cursor-pointer ${
                    accepted
                      ? "bg-[#eef7ee] text-[#1c6b34] border border-[#70a83b]/40"
                      : "bg-[#1c6b34] hover:bg-[#155729] text-white hover:scale-105 active:scale-95"
                  }`}
                >
                  {accepted ? (
                    <>
                      <CheckCircle2 className="size-4 text-[#1c6b34]" />
                      <span>ACCEPTED</span>
                    </>
                  ) : (
                    <span>I ACCEPT</span>
                  )}
                </button>
              </div>
            </div>

            {/* Right Visual: Isometric 3D Illustration matching Image 1 */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <div className="relative w-full max-w-[420px] aspect-[4/3] flex items-center justify-center">
                
                {/* SVG Isometric Digital Tablet & Reading Scene */}
                <svg
                  viewBox="0 0 500 380"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full drop-shadow-lg"
                >
                  {/* Floor Shadow Ellipse */}
                  <ellipse cx="250" cy="300" rx="200" ry="60" fill="#f1f5f9" />

                  {/* Potted Houseplant Behind Tablet */}
                  <path d="M120 220 C100 180 130 140 140 130 C150 160 140 200 120 220 Z" fill="#23753b" opacity="0.8" />
                  <path d="M135 210 C150 170 180 150 200 145 C190 175 165 200 135 210 Z" fill="#70a83b" />
                  <path d="M110 230 C90 200 80 160 90 140 C110 160 115 195 110 230 Z" fill="#1c6b34" />
                  {/* Pot */}
                  <path d="M115 220 L135 220 L130 250 L120 250 Z" fill="#dfb76c" />

                  {/* 3D Isometric Tablet Body */}
                  <g transform="translate(140, 60)">
                    {/* Tablet Back Depth */}
                    <polygon points="10,240 180,310 190,305 20,235" fill="#0f172a" />
                    <polygon points="190,45 190,305 180,310 180,50" fill="#1e293b" />
                    
                    {/* Tablet Bezel Face */}
                    <polygon points="10,50 180,120 180,310 10,240" fill="#0f172a" />
                    
                    {/* Tablet Screen */}
                    <polygon points="20,62 170,128 170,295 20,230" fill="#ffffff" />
                    
                    {/* Screen Content: NEWS Header */}
                    <polygon points="30,85 110,120 110,135 30,100" fill="#1c6b34" />
                    <text x="38" y="112" fill="#ffffff" fontSize="13" fontWeight="900" transform="rotate(24, 38, 112)">
                      RERA NEWS
                    </text>
                    
                    {/* Article Image Placeholder */}
                    <polygon points="118,125 162,143 162,185 118,168" fill="#e2e8f0" />
                    <polygon points="125,145 140,135 155,152 145,158" fill="#70a83b" />
                    
                    {/* Text Lines */}
                    <line x1="30" y1="125" x2="105" y2="158" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
                    <line x1="30" y1="140" x2="105" y2="173" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
                    <line x1="30" y1="155" x2="90" y2="182" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
                    <line x1="30" y1="170" x2="100" y2="201" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
                    <line x1="30" y1="185" x2="155" y2="240" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
                    <line x1="30" y1="200" x2="155" y2="255" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round" />
                  </g>

                  {/* Character Standing Next to Tablet */}
                  <g transform="translate(320, 100)">
                    {/* Head */}
                    <circle cx="45" cy="50" r="14" fill="#334155" />
                    {/* Hair */}
                    <path d="M35 48 C35 38 55 35 55 45 C55 52 48 55 45 55" fill="#1e293b" />
                    {/* Torso / Shirt */}
                    <path d="M35 65 L55 65 L60 115 L30 115 Z" fill="#d97706" />
                    {/* Trousers */}
                    <path d="M30 115 L43 115 L43 180 L35 180 Z" fill="#0f172a" />
                    <path d="M47 115 L60 115 L55 180 L47 180 Z" fill="#1e293b" />
                    {/* Shoes */}
                    <ellipse cx="38" cy="182" rx="7" ry="3" fill="#0284c7" />
                    <ellipse cx="53" cy="182" rx="7" ry="3" fill="#0284c7" />
                    {/* Document in Hand */}
                    <polygon points="55,90 75,80 80,105 60,115" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="60" y1="92" x2="72" y2="86" stroke="#94a3b8" strokeWidth="1.5" />
                    <line x1="62" y1="100" x2="75" y2="94" stroke="#94a3b8" strokeWidth="1.5" />
                  </g>

                  {/* Paper Airplanes */}
                  <g transform="translate(370, 110)">
                    <polygon points="0,0 35,15 15,35 15,15" fill="#f59e0b" />
                    <path d="M-80 50 Q -30 40 0 15" stroke="#f59e0b" strokeWidth="2" strokeDasharray="4 4" fill="none" opacity="0.6" />
                  </g>
                  <g transform="translate(420, 95)">
                    <polygon points="0,0 28,12 12,28 12,12" fill="#d97706" />
                  </g>
                </svg>

              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            HIGHLIGHTS GRID (HARERA, Artistic Impressions, etc.)
        ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-xs hover:border-[#1c6b34]/40 hover:shadow-md transition-all sg-reveal sg-card-hover"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-[#eef7ee] text-[#1c6b34] flex items-center justify-center mb-4">
                  <Icon className="size-6" />
                </div>
                <h3 className="text-base font-bold text-[#0e2617] mb-2 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            DETAILED STATUTORY LEGAL SECTIONS (01 - 07)
        ========================================================================= */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm space-y-10 sg-reveal">
          
          <div className="border-b border-gray-200 pb-6">
            <span className="text-[11px] font-bold text-[#1c6b34] tracking-widest uppercase block mb-2">
              STATUTORY DISCLOSURES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0e2617]">
              Detailed Legal Notice &amp; Compliance Terms
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1 font-light">
              Last updated: October 2026. Governed under the Real Estate (Regulation and Development) Act, 2016.
            </p>
          </div>

          <div className="space-y-8">
            {LEGAL_SECTIONS.map((sec, idx) => (
              <div
                key={idx}
                className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 pb-8 border-b border-gray-100 last:border-b-0 last:pb-0"
              >
                <div className="lg:col-span-4 flex items-start gap-3">
                  <span className="text-sm font-mono font-bold text-[#1c6b34] bg-[#eef7ee] border border-[#70a83b]/30 px-2.5 py-1 rounded-md">
                    {sec.number}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-[#0e2617] leading-snug">
                    {sec.title}
                  </h3>
                </div>

                <div className="lg:col-span-8 space-y-3 text-xs sm:text-sm text-gray-600 font-light leading-relaxed">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Official HARERA Portal External Verification Strip */}
          <div className="rounded-2xl bg-[#f8faf7] border border-[#70a83b]/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="w-10 h-10 rounded-full bg-[#eef7ee] text-[#1c6b34] flex items-center justify-center font-bold">
                <ShieldCheck className="size-5" />
              </span>
              <div>
                <span className="text-xs font-bold text-[#0e2617] block">
                  Verify Directly on the Official HARERA Website · Channel Partner: RC/REP/HARERA/GGM/1008/740/2025/111
                </span>
                <span className="text-[11px] text-gray-500 block">
                  Investors Avenue is an authorized channel partner of Signature Global Group · https://haryanarera.gov.in
                </span>
              </div>
            </div>

            <a
              href="https://haryanarera.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#1c6b34] hover:bg-[#155729] text-white text-xs font-semibold px-5 py-2.5 transition-all shadow-sm group hover:scale-105"
            >
              <span>Visit HARERA Portal</span>
              <ExternalLink className="size-3.5" />
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}
