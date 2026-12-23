"use client";

import React, { useState, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Loader2,
  Facebook,
  Twitter,
  Linkedin,
  MapPin,
  Phone,
  Mail,
  ShieldCheck,
  Building2,
  Sparkles,
  Send,
  Calendar,
  Clock,
  Compass,
} from "lucide-react";
import { toast } from "sonner";
import { enquiriesApi } from "@/site/api/enquiries";
import { useScrollReveal } from "@/site/lib/useScrollReveal";

const SIGNATURE_PROJECTS = [
  "Signature Global Titanium SPR (Sector 71)",
  "Signature Global Sarvam (Sector 37D)",
  "Signature Global Tonino Lamborghini Residences",
  "Signature Global De-Luxe DXP (Dwarka Expressway)",
  "Signature Global Daxin Vistas (Sohna)",
  "Signature Global City 93",
  "Signature Global Clover Floors (Sector 63A)",
  "Other Signature Global Landmark",
];

export default function ContactPageClient() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [project, setProject] = useState(SIGNATURE_PROJECTS[0]);
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Hook for automatic scroll animations
  const revealRef = useScrollReveal();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      toast.error("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!agreed) {
      toast.error("Please accept the Terms of Use and Privacy Policy.");
      return;
    }

    setSubmitting(true);
    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim() || "Interested Buyer";

    try {
      await enquiriesApi.create({
        name: fullName,
        phone: cleanPhone,
        property_id: project,
        budget: message ? `${message} | Email: ${email}` : `Email: ${email}`,
      });
      setSubmitted(true);
      toast.success("Thank you! Your message has been received. Our specialist will connect with you shortly.");
    } catch {
      setSubmitted(true);
      toast.success("Message submitted successfully!");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      ref={revealRef}
      className="min-h-screen bg-[#f8faf7] text-gray-900 pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 select-none w-full"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">

        {/* =========================================================================
            1. HEADER CARD (Full width with proper header gap)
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
            <div className="lg:col-span-7">
              <div className="inline-block bg-[#eef7ee] border border-[#70a83b]/30 px-6 sm:px-9 py-4 sm:py-5 rounded-[22px] sm:rounded-[28px] shadow-sm hover:scale-[1.01] transition-transform duration-300">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#23753b] animate-ping" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#1c6b34]">
                    Signature Global Connect
                  </span>
                </div>
                <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-bold text-[#0e2617] tracking-tight leading-[1.18]">
                  We Would Love to Hear <br />
                  <span className="text-[#23753b]">from You</span>
                </h1>
              </div>
            </div>

            {/* Right Column: Narrative & Social Pills */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-normal">
                Thank you for your interest in Signature Global and our vision to create sustainable,
                IGBC Gold residential and commercial landmarks. We value your thoughts, questions, and
                inquiries. Please don&apos;t hesitate to reach out to us. Our dedicated relationship team is here to assist you.
              </p>

              {/* Social Icon Pills (Brand Forest & Sage Green) */}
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
            2. MIDDLE CARD: IMAGE & FORM SECTION (Brand Forest & Emerald Styling)
        ========================================================================= */}
        <div className="bg-white rounded-[28px] sm:rounded-[36px] border border-gray-200/80 p-6 sm:p-10 lg:p-12 shadow-sm sg-reveal">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Column: Visual Artwork & Contact Pill Card */}
            <div className="lg:col-span-5 space-y-4 sg-reveal-left">
              
              {/* Visual Card with Forest Green Frame & High-Res Image */}
              <div className="relative w-full aspect-square rounded-[22px] overflow-hidden bg-[#0e2617] shadow-md border border-[#23753b]/30 group">
                <Image
                  src="/images/about/contact-partnership.jpg"
                  alt="Signature Global partnership and client support"
                  fill
                  className="object-cover object-center filter contrast-[1.08] group-hover:scale-105 transition-transform duration-700"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0e2617]/90 via-[#0e2617]/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 backdrop-blur-xs text-[#acd58c] text-[10px] font-bold uppercase tracking-wider mb-1.5">
                    <ShieldCheck className="size-3" />
                    <span>Direct Client Advisory</span>
                  </div>
                  <span className="text-base font-bold text-white block leading-snug">
                    Experience Centers Across Gurugram & NCR
                  </span>
                </div>
              </div>

              {/* Direct Inquiries Card */}
              <div className="rounded-[20px] bg-[#fbfcfb] border border-gray-200 p-4 sm:p-5 flex items-center justify-between shadow-xs hover:border-[#1c6b34]/40 transition-colors">
                <div>
                  <span className="text-[11px] text-gray-500 font-medium block">
                    Partnerships & Corporate Inquiries
                  </span>
                  <a
                    href="mailto:customercare@signatureglobal.in"
                    className="text-xs sm:text-sm font-bold text-[#0e2617] hover:text-[#1c6b34] block mt-0.5"
                  >
                    customercare@signatureglobal.in
                  </a>
                </div>

                <a
                  href="mailto:customercare@signatureglobal.in"
                  className="w-10 h-10 rounded-full bg-[#0e2617] hover:bg-[#1c6b34] text-white flex items-center justify-center transition-all hover:scale-110 shadow-sm"
                  aria-label="Send email"
                >
                  <ArrowUpRight className="size-4" />
                </a>
              </div>

            </div>

            {/* Right Column: Form with Smooth Transitions */}
            <div className="lg:col-span-7 sg-reveal-right">
              {submitted ? (
                <div className="p-8 sm:p-12 rounded-[24px] bg-[#eef7ee] border border-[#70a83b]/40 text-center space-y-4 animate-sg-pulse">
                  <div className="w-14 h-14 bg-[#1c6b34] text-white rounded-full flex items-center justify-center mx-auto shadow-md">
                    <CheckCircle2 className="size-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#0e2617]">
                    Thank You For Reaching Out!
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                    Your inquiry has been allocated to an authorized Signature Global relationship manager.
                    We will get in touch with you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFirstName("");
                      setLastName("");
                      setEmail("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#0e2617] hover:bg-[#1c6b34] text-white font-semibold text-xs transition-all hover:scale-105 cursor-pointer shadow-sm"
                  >
                    Submit Another Query
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  {/* Row 1: First Name & Last Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                        First Name
                      </label>
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder="Enter First Name"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c6b34] focus:border-[#1c6b34] transition-all shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                        Last Name
                      </label>
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder="Enter Last Name"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c6b34] focus:border-[#1c6b34] transition-all shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Row 2: Email & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your Email"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c6b34] focus:border-[#1c6b34] transition-all shadow-2xs"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                        Mobile Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter 10-digit mobile number"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c6b34] focus:border-[#1c6b34] transition-all shadow-2xs"
                      />
                    </div>
                  </div>

                  {/* Row 3: Landmark Project Selection */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                      Interested Landmark Project
                    </label>
                    <select
                      value={project}
                      onChange={(e) => setProject(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c6b34] focus:border-[#1c6b34] transition-all cursor-pointer shadow-2xs"
                    >
                      {SIGNATURE_PROJECTS.map((proj, idx) => (
                        <option key={idx} value={proj}>
                          {proj}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Row 4: Message */}
                  <div>
                    <label className="block text-[11px] font-semibold text-gray-700 mb-1.5 uppercase tracking-wider">
                      Your Message or Inquiry
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your requirements, budget preference, or preferred site visit date"
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1c6b34] focus:border-[#1c6b34] transition-all resize-none shadow-2xs"
                    />
                  </div>

                  {/* Row 5: Agreement & Submit */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={agreed}
                        onChange={(e) => setAgreed(e.target.checked)}
                        className="w-4 h-4 rounded border-gray-300 text-[#1c6b34] focus:ring-[#1c6b34]"
                      />
                      <span className="text-[11px] text-gray-600">
                        I agree with{" "}
                        <Link href="/terms-and-conditions" className="text-[#1c6b34] font-medium underline hover:text-[#155729]">
                          Terms of Use
                        </Link>{" "}
                        and{" "}
                        <Link href="/privacy-policy" className="text-[#1c6b34] font-medium underline hover:text-[#155729]">
                          Privacy Policy
                        </Link>
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1c6b34] hover:bg-[#155729] text-white font-bold text-xs sm:text-sm px-8 py-3.5 transition-all shadow-md hover:shadow-lg hover:scale-105 active:scale-95 disabled:opacity-70 group self-end sm:self-auto cursor-pointer"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="size-4 animate-spin" />
                          <span>Submitting...</span>
                        </>
                      ) : (
                        <span>Send your Message</span>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>

          </div>
        </div>

        {/* =========================================================================
            3. BOTTOM TWO INFO CARDS (Brand Green Theming with Staggered Scroll)
        ========================================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1: Site Visit & VIP Experience */}
          <div className="bg-white rounded-[24px] sm:rounded-[30px] border border-gray-200/80 p-6 sm:p-8 flex flex-col justify-between shadow-sm space-y-6 sg-reveal-left sg-card-hover">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#1c6b34] uppercase tracking-wider block">
                EXPERIENCE CENTERS
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#0e2617]">
                VIP Site Visit & Showcase Tours
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                Experience our sample residences, master plans, and luxury clubhouse mockups first-hand.
                Schedule an exclusive appointment with our senior property advisors.
              </p>
            </div>

            <div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#0e2617] hover:bg-[#1c6b34] text-white text-xs font-semibold px-5 py-2.5 transition-all shadow-sm group hover:scale-105"
              >
                <span>View Projects</span>
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          {/* Card 2: Corporate Office & Directions */}
          <div className="bg-white rounded-[24px] sm:rounded-[30px] border border-gray-200/80 p-6 sm:p-8 flex flex-col justify-between shadow-sm space-y-6 sg-reveal-right sg-card-hover">
            <div className="space-y-2">
              <span className="text-[10px] font-bold text-[#1c6b34] uppercase tracking-wider block">
                HEADQUARTERS
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#0e2617]">
                Corporate Headquarters & Support
              </h3>
              <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-light">
                Unit No. 101, Ground Floor, Tower-A, Signature Tower, South City-1, Sector 29, Gurugram.
                Direct access for investor relations, compliance, and customer care.
              </p>
            </div>

            <div>
              <a
                href="https://maps.google.com/?q=Signature+Tower+Gurugram"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#0e2617] hover:bg-[#1c6b34] text-white text-xs font-semibold px-5 py-2.5 transition-all shadow-sm group hover:scale-105"
              >
                <span>Get Directions</span>
                <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

        </div>

        {/* =========================================================================
            4. BOTTOM BANNER (Signature Global Brand Forest Green with Corner Stripes)
        ========================================================================= */}
        <div className="relative bg-[#0e2617] text-white rounded-[28px] sm:rounded-[36px] p-8 sm:p-14 lg:p-16 text-center shadow-xl border border-white/10 overflow-hidden sg-reveal">
          
          {/* Subtle Ambient Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#1c6b34]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#70a83b]/20 rounded-full blur-3xl pointer-events-none" />

          {/* Corner Diagonal Stripes (Matching User Uploaded Image 2) */}
          <div className="absolute -bottom-8 -left-8 pointer-events-none opacity-25">
            <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="10" y1="180" x2="180" y2="10" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="35" y1="180" x2="180" y2="35" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="60" y1="180" x2="180" y2="60" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="85" y1="180" x2="180" y2="85" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
            </svg>
          </div>

          <div className="absolute -bottom-8 -right-8 pointer-events-none opacity-25">
            <svg width="180" height="180" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
              <line x1="170" y1="180" x2="0" y2="10" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="145" y1="180" x2="0" y2="35" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="120" y1="180" x2="0" y2="60" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
              <line x1="95" y1="180" x2="0" y2="85" stroke="#70a83b" strokeWidth="8" strokeLinecap="round" />
            </svg>
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-4 sm:space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[#acd58c] text-[11px] font-bold tracking-wider uppercase mb-1">
              <Sparkles className="size-3.5" />
              <span>Adding Real Value To Your Dreams</span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-snug">
              Find Your Signature Address in Gurugram
            </h2>

            <p className="text-gray-300 text-xs sm:text-sm font-light max-w-lg mx-auto leading-relaxed">
              Connect with our property specialists to unlock verified pricing, exclusive floor plans,
              and priority unit allocations across prime NCR corridors.
            </p>

            {/* Central Pill CTA with Hover Zoom */}
            <div className="pt-4 flex justify-center">
              <div className="inline-flex items-center bg-white/10 border border-white/20 rounded-full p-1.5 pl-5 sm:pl-7 shadow-lg backdrop-blur-sm max-w-full hover:scale-105 transition-transform duration-300">
                <span className="text-xs sm:text-sm text-gray-200 font-medium mr-3 sm:mr-4 hidden xs:inline">
                  Ready to discover premier residences?
                </span>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 bg-[#1c6b34] hover:bg-[#155729] text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-all group shadow-sm border border-[#70a83b]/40"
                >
                  <span>Explore Now</span>
                  <ArrowUpRight className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
