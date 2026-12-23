"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Shield,
  Lock,
  FileText,
  CheckCircle2,
  Mail,
  Phone,
  MapPin,
  Sparkles,
  ShieldCheck,
  EyeOff,
  Database,
  UserCheck,
  Scale,
  ArrowRight,
  ExternalLink,
} from "lucide-react";
import { useScrollReveal } from "@/site/lib/useScrollReveal";

const TRUST_PILLARS = [
  {
    icon: EyeOff,
    title: "100% Zero-Spam Guarantee",
    desc: "We never sell, rent, or trade your personal contact details to external marketing agencies.",
  },
  {
    icon: Lock,
    title: "256-Bit TLS 1.3 Encryption",
    desc: "All form submissions, phone numbers, and identity data are encrypted in transit and at rest.",
  },
  {
    icon: Scale,
    title: "DPDP Act 2023 Compliant",
    desc: "Strictly aligned with India's Digital Personal Data Protection Act and IT Act statutory mandates.",
  },
  {
    icon: UserCheck,
    title: "Affirmative Consent Only",
    desc: "Communications are initiated solely based on your explicit request for brochures, pricing, or visits.",
  },
];

const SECTIONS = [
  {
    id: "introduction",
    number: "01",
    title: "Introduction & Commitment to Data Ethics",
    content: [
      "Signature Global (India) Limited (“Signature Global”, “we”, “us”, or “our”) is dedicated to safeguarding the privacy and security of individuals who visit our website, enquire about our residential or commercial developments, or engage with our real estate advisory services.",
      "This Privacy Policy outlines the categories of personal data we collect, the lawful purposes for which it is processed, with whom it may be shared, and the robust security protocols we uphold under applicable Indian laws, including the Information Technology Act, 2000, and the Digital Personal Data Protection Act, 2023 (DPDP Act).",
      "By accessing our platform or providing your information to us, you acknowledge and consent to the transparent data practices described herein.",
    ],
  },
  {
    id: "information-collected",
    number: "02",
    title: "Categories of Personal Information We Collect",
    content: [
      "We collect information that you directly and voluntarily provide through website contact forms, site visit requests, WhatsApp chat prompts, or telephone enquiries. This typically includes:",
      "• Identity & Contact Details: Full name, mobile phone number, email address, city, country of residence (for NRI investors), and preferred communication channel.",
      "• Property & Lifestyle Preferences: Budget range, desired unit typologies (e.g., 2 BHK, 3 BHK, 4 BHK, Penthouses), preferred Gurugram micro-market (Dwarka Expressway, Southern Peripheral Road, Sohna Road), and home loan eligibility preferences.",
      "• Automated Technical Data: IP address, device identifier, browser type, operating system, pages visited, and referring source via standard analytical cookies to optimize performance.",
    ],
  },
  {
    id: "use-of-information",
    number: "03",
    title: "Lawful Purposes of Data Processing",
    content: [
      "Your personal information is utilized exclusively for legitimate real estate business purposes, including:",
      "• Facilitating customized consultations, sending verified project brochures, master plans, pricing sheets, and payment schedules.",
      "• Coordinating guided site visits and sample flat previews with our authorized sales and relationship managers.",
      "• Assisting with pre-approved home loan applications with leading nationalized and private banking partners (such as SBI, HDFC Bank, ICICI Bank, Axis Bank).",
      "• Complying with regulatory obligations under Haryana Real Estate Regulatory Authority (HARERA) guidelines.",
      "• Communicating critical project milestones, construction updates, and statutory notices.",
    ],
  },
  {
    id: "data-sharing",
    number: "04",
    title: "Governed Information Sharing & Non-Disclosure",
    content: [
      "Signature Global strictly adheres to a zero-spam policy. We do NOT sell, rent, or trade your personal data to any unauthorized third-party marketing agencies.",
      "Data may only be shared under the following limited and governed scenarios:",
      "• Authorized relationship managers and customer support associates solely for processing your specific property enquiry.",
      "• Leading financial institutions and banking partners, strictly upon your affirmative consent, to process home loan financing.",
      "• Regulatory and governmental authorities, including HARERA, judicial bodies, or law enforcement, where mandatory by applicable statutes.",
    ],
  },
  {
    id: "cookies",
    number: "05",
    title: "Cookies & Performance Optimization",
    content: [
      "Our website utilizes first-party and performance cookies to enhance navigation speeds, retain user preferences, and analyze aggregate visitor traffic. You can modify your browser settings to decline or delete cookies at any time, though some interactive features may experience minor limitations.",
    ],
  },
  {
    id: "security",
    number: "06",
    title: "Enterprise Data Security & Technical Safeguards",
    content: [
      "We implement industry-standard technical, administrative, and physical safeguards to prevent unauthorized data access, loss, or alteration. All electronic communications and submissions are encrypted in transit using Transport Layer Security (TLS 1.3 / SSL). Internal access to customer information is restricted strictly to authorized personnel with multi-factor authentication.",
    ],
  },
  {
    id: "retention",
    number: "07",
    title: "Data Retention & Responsible Disposal",
    content: [
      "We retain customer personal data only for as long as necessary to fulfill the operational, commercial, or statutory purposes for which it was gathered, or to comply with statutory real estate record-keeping mandates prescribed under HARERA and tax regulations.",
    ],
  },
  {
    id: "rights",
    number: "08",
    title: "Your Privacy Rights & Consent Revocation",
    content: [
      "As a valued user, you hold the right to:",
      "• Request confirmation of whether we hold your personal data and view the recorded details.",
      "• Request rectification of inaccurate, incomplete, or outdated information.",
      "• Opt out of promotional SMS, WhatsApp updates, or email circulars at any moment by clicking the unsubscribe link or replying 'STOP'.",
      "• Request deletion of your enquiry data, subject to statutory retention obligations.",
    ],
  },
  {
    id: "grievance",
    number: "09",
    title: "Grievance Officer & Official Inquiries",
    content: [
      "For any queries, clarifications, or grievances pertaining to this Privacy Policy or your personal information, you may reach out directly to our designated compliance desk at Signature Tower Gurugram.",
    ],
  },
];

export default function PrivacyPolicyClient() {
  const [activeSection, setActiveSection] = useState("introduction");
  const revealRef = useScrollReveal();

  return (
    <div
      ref={revealRef}
      className="min-h-screen bg-[#f8faf7] text-gray-900 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 select-none w-full"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">

        {/* =========================================================================
            1. TOP HERO CARD (Brand Green Wave + Corner Stripes + Narrative)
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
            
            {/* Left Column: Brand Headline Bubble */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-block bg-[#eef7ee] border border-[#70a83b]/30 px-6 sm:px-9 py-4 sm:py-5 rounded-[22px] sm:rounded-[28px] shadow-sm hover:scale-[1.01] transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#23753b] animate-ping" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1c6b34]">
                    Data Privacy &amp; Trust
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#0e2617] tracking-tight leading-[1.18]">
                  Privacy Policy &amp; <br />
                  <span className="text-[#23753b]">Security Standards</span>
                </h1>
              </div>

              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-light max-w-xl">
                Signature Global is committed to transparent data stewardship. We treat your personal
                and financial details with the highest standards of integrity, digital encryption, and
                strict compliance with India&apos;s Digital Personal Data Protection Act, 2023.
              </p>
            </div>

            {/* Right Column: Quick Stats Card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-[#f8faf7] border border-gray-200 p-6 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eef7ee] text-[#1c6b34] flex items-center justify-center font-bold">
                    <ShieldCheck className="size-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#0e2617] block">
                      DPDP Act 2023 Compliant
                    </span>
                    <span className="text-[11px] text-gray-500 block">
                      Complete affirmative consent and data deletion rights
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#eef7ee] text-[#1c6b34] flex items-center justify-center font-bold">
                    <Lock className="size-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-[#0e2617] block">
                      Enterprise TLS 1.3 Encryption
                    </span>
                    <span className="text-[11px] text-gray-500 block">
                      End-to-end encrypted lead submission &amp; storage
                    </span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* =========================================================================
            2. FOUR TRUST PILLARS
        ========================================================================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-gray-200/80 p-6 shadow-xs hover:border-[#1c6b34]/40 hover:shadow-md transition-all sg-reveal sg-card-hover"
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-[#eef7ee] text-[#1c6b34] flex items-center justify-center mb-4">
                  <Icon className="size-6" />
                </div>
                <h3 className="text-base font-bold text-[#0e2617] mb-2 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                  {pillar.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* =========================================================================
            3. DETAILED ARTICLES (01 - 09)
        ========================================================================= */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm space-y-10 sg-reveal">
          
          <div className="border-b border-gray-200 pb-6">
            <span className="text-[11px] font-bold text-[#1c6b34] tracking-widest uppercase block mb-2">
              COMPREHENSIVE POLICY TERMS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0e2617]">
              Customer Information &amp; Data Governance Articles
            </h2>
            <p className="text-gray-500 text-xs sm:text-sm mt-1 font-light">
              Governed under the Information Technology Act, 2000, and the Digital Personal Data Protection Act, 2023.
            </p>
          </div>

          <div className="space-y-8">
            {SECTIONS.map((sec, idx) => (
              <div
                key={sec.id}
                id={sec.id}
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
                  {sec.content.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Grievance Officer & Contact Card */}
          <div className="rounded-2xl bg-[#f8faf7] border border-[#70a83b]/30 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#1c6b34] uppercase tracking-wider block">
                STATUTORY COMPLIANCE DESK
              </span>
              <h4 className="text-base sm:text-lg font-bold text-[#0e2617]">
                Grievance Officer &amp; Consent Management
              </h4>
              <p className="text-xs sm:text-sm text-gray-600 font-light max-w-xl leading-relaxed">
                Unit No. 101, Ground Floor, Tower-A, Signature Tower, South City-1, Sector 29, Gurugram, Haryana 122001.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="mailto:customercare@signatureglobal.in"
                className="inline-flex items-center gap-2 rounded-full bg-[#1c6b34] hover:bg-[#155729] text-white text-xs font-semibold px-5 py-2.5 transition-all shadow-sm hover:scale-105"
              >
                <Mail className="size-3.5" />
                <span>customercare@signatureglobal.in</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#0e2617] hover:bg-black text-white text-xs font-semibold px-5 py-2.5 transition-all shadow-sm hover:scale-105"
              >
                <span>Contact Desk</span>
                <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
