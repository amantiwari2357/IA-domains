"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { DOMAIN_SLUG } from "@/site/api/env";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";

type Currency = "INR" | "USD" | "AED" | "GBP" | "EUR";

interface ProjectItem {
  id: string;
  name: string;
  location: string;
  priceInr: string;
  priceUsd: string;
  priceAed: string;
  typology: string;
  badge: string;
  badgeColor: string;
  isRera?: boolean;
  image: string;
  link: string;
}

const TIMELINE_ACTIVITIES = [
  {
    id: "act-1",
    type: "document",
    title: "Project Brochure Downloaded",
    subtitle: "Signature Global Titanium SPR",
    time: "2 hrs ago",
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "act-2",
    type: "call",
    title: "NRI Advisory Call Scheduled",
    subtitle: "Tomorrow, 6:00 PM (IST)",
    time: "1 day ago",
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "act-3",
    type: "enquiry",
    title: "Enquiry Submitted",
    subtitle: "Signature Global City 93",
    time: "3 days ago",
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "act-4",
    type: "visit",
    title: "Site Visit Request",
    subtitle: "Sector 71, Gurugram",
    time: "4 days ago",
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
  {
    id: "act-5",
    type: "plan",
    title: "Investment Plan Generated",
    subtitle: "Shared on Email",
    time: "5 days ago",
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200",
  },
];

function mapRawToProjectItem(p: any, idx: number): ProjectItem {
  const badgeMap = [
    { label: "Featured", color: "bg-[#0e2617]" },
    { label: "New Launch", color: "bg-[#0284c7]" },
    { label: "Limited Units", color: "bg-[#d97706]" },
  ];
  const b = badgeMap[idx % badgeMap.length];
  const location =
    [p.sector_name, p.locality, p.city_name || "Gurugram"]
      .filter(Boolean)
      .join(", ") || "Gurugram";

  let rawPrice = "";
  if (typeof p.pricing === "string") {
    rawPrice = p.pricing.trim();
  } else if (p.pricing && typeof p.pricing === "object") {
    rawPrice = String(p.pricing.display || p.pricing.range || p.pricing.price || "").trim();
  } else if (typeof p.price_range === "string") {
    rawPrice = p.price_range.trim();
  } else if (p.price != null) {
    rawPrice = String(p.price).trim();
  }

  const priceInr = rawPrice
    ? rawPrice.startsWith("₹")
      ? rawPrice
      : `₹${rawPrice}`
    : "₹1.8 Cr – ₹3.5 Cr";

  return {
    id: p.slug || String(p.id),
    name: p.name || p.title || "Signature Global Project",
    location: location,
    priceInr: priceInr,
    priceUsd: "$220K – $450K",
    priceAed: "AED 810K – 1.6M",
    typology:
      p.bhk_name ||
      p.property_subtype_name ||
      p.project_type_name ||
      "3 & 4 BHK Luxury Residences",
    badge: p.is_featured ? "Featured" : b.label,
    badgeColor: b.color,
    isRera: Boolean(p.is_rera_approved),
    image: p.main_image || "/images/signature/hero-golf.jpg",
    link: `/projects/${p.slug || p.id}`,
  };
}

export default function NriDashboard({
  initialProjects,
}: {
  initialProjects?: any[];
} = {}) {
  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    if (Array.isArray(initialProjects) && initialProjects.length > 0) {
      return initialProjects.map(mapRawToProjectItem);
    }
    return [];
  });

  useEffect(() => {
    if (Array.isArray(initialProjects) && initialProjects.length > 0) {
      setProjects(initialProjects.map(mapRawToProjectItem));
      return;
    }
    const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000")
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");
    fetch(`${base}/api/v1/public/domains/${DOMAIN_SLUG}/projects/`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.results) && data.results.length > 0) {
          setProjects(data.results.map(mapRawToProjectItem));
        }
      })
      .catch(() => {});
  }, [initialProjects]);

  const [activeNav, setActiveNav] = useState("dashboard");
  const [currency, setCurrency] = useState<Currency>("INR");
  const [showCurrencyMenu, setShowCurrencyMenu] = useState(false);
  const [timeRange, setTimeRange] = useState("6m");
  const [shortlisted, setShortlisted] = useState<Record<string, boolean>>({});
  const [showContactModal, setShowContactModal] = useState(false);
  const [modalTitle, setModalTitle] = useState("Talk to NRI Investment Desk");
  const [submittedMessage, setSubmittedMessage] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // NRI Contact Form integration with public enquiry API
  const {
    mutate: submitNriEnquiry,
    isPending: isSubmittingNri,
    isError: nriSubmitError,
    error: nriErrorObj,
    reset: resetNriEnquiry,
  } = useSubmitEnquiry();
  const [nriName, setNriName] = useState("");
  const [nriPhone, setNriPhone] = useState("");
  const [nriEmail, setNriEmail] = useState("");

  const toggleShortlist = (id: string) => {
    setShortlisted((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleOpenContact = (title = "Talk to NRI Investment Desk") => {
    setModalTitle(title);
    setShowContactModal(true);
    setSubmittedMessage(false);
    resetNriEnquiry();
  };

  const handleNriSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    resetNriEnquiry();
    const cleanPhone = nriPhone.trim();
    if (!nriName.trim() || cleanPhone.length < 7) return;

    submitNriEnquiry(
      {
        name: nriName.trim(),
        phone: cleanPhone,
        email: nriEmail.trim() || undefined,
        budget: `NRI Dashboard: ${modalTitle}${nriEmail.trim() ? ` | Email: ${nriEmail.trim()}` : ""}`,
      },
      {
        onSuccess: () => {
          setSubmittedMessage(true);
          setNriName("");
          setNriPhone("");
          setNriEmail("");
        },
      }
    );
  };

  const getDisplayPrice = (project: ProjectItem) => {
    if (currency === "USD") return project.priceUsd;
    if (currency === "AED") return project.priceAed;
    return project.priceInr;
  };

  return (
    <div className="min-h-screen bg-[#f8faf9] flex text-gray-900 font-sans antialiased selection:bg-[#15803d] selection:text-white">
      {/* 1. LEFT SIDEBAR (Fixed - Does not scroll with page) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 sm:w-64 max-w-[85vw] bg-white border-r border-gray-200/90 flex flex-col justify-between py-6 px-4 transition-transform duration-300 lg:translate-x-0 overflow-y-auto ${
          mobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        <div>
          {/* Logo & Mobile Close */}
          <div className="flex items-center justify-between px-2 mb-6 sm:mb-8">
            <Link href="/" className="flex items-center gap-2" title="Return to Home">
              <span className="text-sm font-extrabold text-[#15803d] tracking-wide uppercase">
                SIGNATURE GLOBAL
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="lg:hidden p-2 -mr-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 cursor-pointer"
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1">
            {[
              {
                id: "dashboard",
                label: "Dashboard",
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                ),
              },
              {
                id: "shortlist",
                label: "Property Shortlist",
                badge: Object.values(shortlisted).filter(Boolean).length,
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                ),
              },
              {
                id: "investment",
                label: "Investment Plan",
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                ),
              },
              {
                id: "support",
                label: "NRI Support",
                icon: (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
              },
            ].map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs transition-all cursor-pointer ${
                    active
                      ? "bg-[#e8f5e9] text-[#15803d] font-bold shadow-xs"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900 font-medium"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className={active ? "text-[#15803d]" : "text-gray-500"}>
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </div>
                  {item.badge !== undefined && item.badge > 0 && (
                    <span
                      className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                        active ? "bg-[#15803d] text-white" : "bg-gray-200 text-gray-700"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Concierge Card (Clean White Background) */}
        <div className="rounded-2xl bg-white p-4 text-gray-900 shadow-xs border border-gray-200">
          {/* Header Row */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-[#15803d]/10 text-[#15803d] flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
             
            </div>

            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
              <span className="text-[10px] font-semibold text-emerald-700">24x7</span>
            </div>
          </div>

          {/* Direct Hotline Number Box */}
          <a
            href="tel:+918059912000"
            className="flex items-center justify-between py-2 px-3 rounded-xl bg-gray-50 hover:bg-gray-100 border border-gray-200/90 transition-colors my-2.5 group"
            title="Call NRI Concierge Hotline"
          >
            <div>
              <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-semibold">
                Direct Hotline
              </span>
              <span className="font-extrabold text-xs sm:text-[13px] text-gray-900 tracking-wide group-hover:text-[#15803d] transition-colors block">
                +91 80599 12000
              </span>
            </div>
            <span className="w-6 h-6 rounded-lg bg-emerald-50 group-hover:bg-[#15803d] text-[#15803d] group-hover:text-white flex items-center justify-center text-xs transition-all shrink-0">
              📞
            </span>
          </a>

          {/* Request a Call CTA */}
          <button
            type="button"
            onClick={() => handleOpenContact("Request NRI Concierge Callback")}
            className="w-full py-2.5 px-3 rounded-xl bg-white hover:bg-gray-50 text-gray-800 hover:text-[#15803d] text-xs font-bold transition-all shadow-xs border border-gray-200/90 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98]"
          >
            <svg className="w-3.5 h-3.5 text-[#15803d]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>Request a Call</span>
            <span className="text-gray-400 font-bold transition-transform">→</span>
          </button>
        </div>
      </aside>

      {/* Backdrop for Mobile Menu */}
      {mobileMenuOpen && (
        <div
          onClick={() => setMobileMenuOpen(false)}
          className="fixed inset-0 bg-black/40 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      {/* 2. RIGHT MAIN VIEW (Offset by fixed 64 sidebar on desktop) */}
      <div className="flex-1 min-w-0 flex flex-col lg:pl-64">
        {/* Top Header Bar */}
        <header className="sticky top-0 z-30 bg-white border-b border-gray-200/90 px-3.5 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-2 sm:gap-4 shadow-2xs">
          {/* Left: Mobile hamburger + NRI DESK branding */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-1.5 -ml-1 rounded-lg text-gray-600 hover:bg-gray-100 cursor-pointer"
              aria-label="Open menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <Link
              href="/"
              title="Return to Home"
              className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center text-xs font-bold transition-colors shrink-0"
            >
              ←
            </Link>

            <div>
              <h1 className="text-xs sm:text-base font-extrabold text-[#15803d] tracking-wide uppercase leading-none">
                NRI DESK
              </h1>
              <p className="text-[10px] sm:text-[11px] text-gray-500 font-medium hidden sm:block mt-0.5">
                Global Investors. Trusted Homes.
              </p>
            </div>
          </div>

          {/* Center: Search Box */}
          <div className="relative w-full max-w-xs md:max-w-md hidden md:block">
            <input
              type="text"
              placeholder="Search projects, locations or support..."
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 placeholder:text-gray-400 focus:bg-white focus:outline-none focus:border-[#15803d] transition-all"
            />
            <svg
              className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          {/* Right: Currency + Notifications + Profile */}
          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            {/* Currency Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowCurrencyMenu(!showCurrencyMenu)}
                className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white text-[11px] sm:text-xs font-bold text-gray-700 hover:bg-gray-50 transition-colors shadow-2xs cursor-pointer"
              >
                <span className="text-xs sm:text-sm">🌐</span>
                <span>{currency}</span>
                <span className="text-[9px] sm:text-[10px] text-gray-400">⌵</span>
              </button>

              {showCurrencyMenu && (
                <div className="absolute right-0 mt-1.5 w-32 bg-white rounded-xl shadow-xl border border-gray-200 py-1 z-50 animate-fadeIn text-xs">
                  {(["INR", "USD", "AED", "GBP", "EUR"] as Currency[]).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => {
                        setCurrency(c);
                        setShowCurrencyMenu(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 font-semibold hover:bg-[#e8f5e9] transition-colors flex items-center justify-between cursor-pointer ${
                        currency === c ? "text-[#15803d] font-bold bg-[#e8f5e9]/50" : "text-gray-700"
                      }`}
                    >
                      <span>{c}</span>
                      {currency === c && <span>✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                type="button"
                className="relative w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-gray-200 bg-white hover:bg-gray-50 text-gray-600 flex items-center justify-center transition-colors shadow-2xs cursor-pointer"
                aria-label="Notifications"
              >
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 ring-2 ring-white" />
              </button>
            </div>

            {/* Profile Icon Only (Opens Enquiry Modal) */}
            <button
              type="button"
              onClick={() => handleOpenContact("NRI Desk Enquiry & Consultation")}
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0e2617] hover:bg-[#15803d] text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer ml-0.5 sm:ml-1"
              title="NRI Investor Profile"
              aria-label="NRI Investor Profile"
            >
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </button>
          </div>
        </header>

        {/* 3. MAIN DASHBOARD CONTENT */}
        <main className="p-3.5 sm:p-6 lg:p-8 space-y-5 sm:space-y-8 max-w-[1400px] mx-auto w-full">
          {/* Greeting & Connecting Global Indians Banner */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-gray-900 tracking-tight">
                Welcome to NRI Desk
              </h2>
              <p className="text-xs sm:text-sm text-gray-500 mt-1">
                Your dedicated gateway to luxury real estate investments with Signature Global.
              </p>
            </div>

            {/* Top Right Connecting Banner */}
            <div className="bg-[#e8f5e9]/70 border border-[#15803d]/25 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 sm:gap-4 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#15803d]/15 text-[#15803d] flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-xs sm:text-sm text-gray-900 leading-tight">
                    Connecting Global Indians
                  </h4>
                  <p className="text-[11px] text-gray-600 mt-0.5 max-w-xs sm:max-w-sm line-clamp-2 sm:line-clamp-1">
                    Personalized real estate investment support from anywhere in the world.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleOpenContact("Talk to Dedicated NRI Advisor")}
                className="w-full sm:w-auto px-3.5 py-2 bg-white hover:bg-gray-50 text-gray-900 text-xs font-bold rounded-lg border border-gray-200/90 shadow-2xs text-center transition-colors cursor-pointer shrink-0"
              >
                Talk to NRI Desk →
              </button>
            </div>
          </div>

          {/* 4 KPI Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5 sm:gap-5">
            {/* Card 1: Active NRI Investors */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex items-center gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#e8f5e9] text-[#15803d] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-gray-500 block leading-tight">
                  Active NRI Investors
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                    12,460
                  </span>
                  <span className="text-[11px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <span>↑</span> 18%
                  </span>
                </div>
                <span className="text-[11px] text-gray-400 block mt-0.5">from 40+ countries</span>
              </div>
            </div>

            {/* Card 2: Total NRI Enquiries */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex items-center gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#e8f5e9] text-[#15803d] flex items-center justify-center shrink-0 text-xl font-black">
                ₹
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-gray-500 block leading-tight">
                  Total NRI Enquiries
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                    3,215
                  </span>
                  <span className="text-[11px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <span>↑</span> 27%
                  </span>
                </div>
                <span className="text-[11px] text-gray-400 block mt-0.5">This year</span>
              </div>
            </div>

            {/* Card 3: Scheduled Calls */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex items-center gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#e8f5e9] text-[#15803d] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-gray-500 block leading-tight">
                  Scheduled Calls
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                    486
                  </span>
                  <span className="text-[11px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <span>↑</span> 12%
                  </span>
                </div>
                <span className="text-[11px] text-gray-400 block mt-0.5">This month</span>
              </div>
            </div>

            {/* Card 4: Converted Bookings */}
            <div className="bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-5 shadow-xs flex items-center gap-3.5 sm:gap-4">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#e8f5e9] text-[#15803d] flex items-center justify-center shrink-0">
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                </svg>
              </div>
              <div className="flex-1">
                <span className="text-xs font-semibold text-gray-500 block leading-tight">
                  Converted Bookings
                </span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xl sm:text-2xl font-black text-gray-900 tracking-tight">
                    134
                  </span>
                  <span className="text-[11px] font-bold text-green-700 bg-green-50 px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <span>↑</span> 22%
                  </span>
                </div>
                <span className="text-[11px] text-gray-400 block mt-0.5">From NRI investors</span>
              </div>
            </div>
          </div>

          {/* Middle Row: Global Map + Trend Chart */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-stretch">
            {/* Left 60%: Our NRI Investors World Hub Map */}
            <div className="lg:col-span-7 bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col justify-between">
              <div className="mb-4">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  Our NRI Investors
                </h3>
                <p className="text-xs text-gray-500">Active investors from 40+ countries</p>
              </div>

              {/* Map & Country Stats Container */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                {/* SVG World Map with Arced Flight Lines */}
                <div className="md:col-span-8 relative w-full aspect-[16/9] min-h-[190px] sm:min-h-[220px] flex items-center justify-center overflow-hidden">
                  <svg className="w-full h-full" viewBox="0 0 640 320" fill="none">
                    {/* Landmass Outlines in soft mint green */}
                    <path
                      d="M60 80 Q100 50 160 70 Q220 90 200 150 Q180 180 120 160 Q80 150 60 80 Z"
                      fill="#e2efe3"
                    />
                    <path
                      d="M130 180 Q160 170 180 200 Q200 250 170 290 Q140 280 130 180 Z"
                      fill="#e2efe3"
                    />
                    <path
                      d="M260 70 Q320 50 360 80 Q380 120 330 140 Q290 120 260 70 Z"
                      fill="#e2efe3"
                    />
                    <path
                      d="M270 140 Q340 130 360 180 Q360 260 310 270 Q270 230 270 140 Z"
                      fill="#e2efe3"
                    />
                    <path
                      d="M360 60 Q480 40 560 70 Q580 140 500 160 Q440 140 360 60 Z"
                      fill="#e2efe3"
                    />
                    {/* India Subcontinent Focus */}
                    <path
                      d="M440 140 Q470 130 480 160 Q470 200 450 200 Q430 170 440 140 Z"
                      fill="#cbe3cd"
                    />
                    {/* Australia */}
                    <path
                      d="M500 220 Q560 200 570 240 Q550 280 500 260 Z"
                      fill="#e2efe3"
                    />

                    {/* Dotted Connections radiating from India (x=455, y=165) */}
                    {/* India to UAE */}
                    <path
                      d="M455 165 Q430 145 405 155"
                      stroke="#15803d"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    {/* India to UK */}
                    <path
                      d="M455 165 Q370 100 310 90"
                      stroke="#15803d"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    {/* India to USA (East) */}
                    <path
                      d="M455 165 Q290 50 160 100"
                      stroke="#15803d"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    {/* India to Singapore */}
                    <path
                      d="M455 165 Q480 180 505 195"
                      stroke="#15803d"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />
                    {/* India to Canada */}
                    <path
                      d="M455 165 Q280 40 140 80"
                      stroke="#15803d"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                    />

                    {/* Nodes (Green Dots) */}
                    {/* India Center Point (Pulse) */}
                    <circle cx="455" cy="165" r="7" fill="#15803d" fillOpacity="0.25" />
                    <circle cx="455" cy="165" r="4.5" fill="#15803d" />

                    {/* UAE Point */}
                    <circle cx="405" cy="155" r="3.5" fill="#15803d" />
                    {/* UK Point */}
                    <circle cx="310" cy="90" r="3.5" fill="#15803d" />
                    {/* USA Point */}
                    <circle cx="160" cy="100" r="3.5" fill="#15803d" />
                    {/* Canada Point */}
                    <circle cx="140" cy="80" r="3" fill="#15803d" />
                    {/* Singapore Point */}
                    <circle cx="505" cy="195" r="3" fill="#15803d" />
                  </svg>
                </div>

                {/* Top Countries Side Stats */}
                <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-gray-100 pt-4 md:pt-0 md:pl-4">
                  <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-2.5 sm:mb-3">
                    Top Countries
                  </h4>
                  <ul className="grid grid-cols-2 md:grid-cols-1 gap-2 md:space-y-2.5 md:gap-0 text-xs">
                    {[
                      { flag: "🇦🇪", name: "UAE", count: "2,540" },
                      { flag: "🇺🇸", name: "USA", count: "1,980" },
                      { flag: "🇬🇧", name: "UK", count: "1,120" },
                      { flag: "🇨🇦", name: "Canada", count: "680" },
                      { flag: "🇸🇬", name: "Singapore", count: "560" },
                    ].map((c) => (
                      <li key={c.name} className="flex items-center justify-between p-1.5 md:p-0 bg-gray-50 md:bg-transparent rounded-lg md:rounded-none">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          <span className="text-base">{c.flag}</span>
                          <span className="font-semibold text-gray-700">{c.name}</span>
                        </div>
                        <span className="font-mono font-bold text-gray-900">{c.count}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => handleOpenContact("View Full NRI Investor Demographics")}
                    className="text-[11px] font-bold text-[#15803d] hover:text-[#0e2617] mt-3 sm:mt-3.5 inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>View All Countries</span>
                    <span>→</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right 40%: NRI Enquiries Trend Line Chart */}
            <div className="lg:col-span-5 bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  NRI Enquiries Trend
                </h3>
                <select
                  value={timeRange}
                  onChange={(e) => setTimeRange(e.target.value)}
                  className="text-xs font-semibold text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-2 sm:px-2.5 py-1 focus:outline-none focus:border-[#15803d] cursor-pointer"
                >
                  <option value="6m">Last 6 Months</option>
                  <option value="3m">Last 3 Months</option>
                  <option value="1y">Last 1 Year</option>
                </select>
              </div>

              {/* Chart SVG */}
              <div className="relative w-full aspect-[16/11] min-h-[190px] sm:min-h-[220px] flex items-center justify-center">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 380 200">
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#15803d" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#15803d" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid Lines */}
                  {[0, 50, 100, 150].map((y, idx) => (
                    <line
                      key={idx}
                      x1="45"
                      y1={y + 15}
                      x2="365"
                      y2={y + 15}
                      stroke="#f3f4f6"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Y Axis Labels */}
                  <text x="10" y="20" fill="#9ca3af" fontSize="10" fontFamily="sans-serif">1,000</text>
                  <text x="18" y="70" fill="#9ca3af" fontSize="10" fontFamily="sans-serif">750</text>
                  <text x="18" y="120" fill="#9ca3af" fontSize="10" fontFamily="sans-serif">500</text>
                  <text x="18" y="165" fill="#9ca3af" fontSize="10" fontFamily="sans-serif">250</text>
                  <text x="32" y="195" fill="#9ca3af" fontSize="10" fontFamily="sans-serif">0</text>

                  {/* Area Fill */}
                  <path
                    d="M 50 170 L 100 155 L 160 130 L 220 100 L 285 75 L 350 40 L 350 190 L 50 190 Z"
                    fill="url(#chartGradient)"
                  />

                  {/* Trend Line */}
                  <path
                    d="M 50 170 L 100 155 L 160 130 L 220 100 L 285 75 L 350 40"
                    fill="none"
                    stroke="#15803d"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Points */}
                  {[
                    { cx: 50, cy: 170 },
                    { cx: 100, cy: 155 },
                    { cx: 160, cy: 130 },
                    { cx: 220, cy: 100 },
                    { cx: 285, cy: 75 },
                  ].map((pt, i) => (
                    <circle key={i} cx={pt.cx} cy={pt.cy} r="3.5" fill="#15803d" stroke="#ffffff" strokeWidth="1.5" />
                  ))}

                  {/* Final Peak Point on Oct */}
                  <circle cx="350" cy="40" r="5" fill="#15803d" stroke="#ffffff" strokeWidth="2" />
                </svg>

                {/* Floating Tooltip Box over Oct */}
                <div className="absolute top-2 right-2 sm:right-4 bg-white border border-gray-200/90 rounded-xl px-2.5 py-1 sm:px-3 sm:py-1.5 shadow-md pointer-events-none text-left">
                  <span className="text-[10px] text-gray-400 block font-medium">Oct 2026</span>
                  <span className="text-xs font-bold text-gray-900 block leading-tight">
                    920 enquiries
                  </span>
                </div>
              </div>

              {/* X Axis Months */}
              <div className="flex items-center justify-between pl-6 sm:pl-8 pr-1 sm:pr-2 text-[10px] sm:text-[11px] text-gray-500 font-medium pt-2 border-t border-gray-100">
                <span>May</span>
                <span>Jun</span>
                <span>Jul</span>
                <span>Aug</span>
                <span>Sep</span>
                <span className="font-bold text-gray-900">Oct</span>
              </div>
            </div>
          </div>

          {/* Bottom Row: Recommended Projects + Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 items-start">
            {/* Left 65%: Recommended Projects */}
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  Recommended Projects for You
                </h3>
                <Link
                  href="/projects"
                  className="text-xs font-bold text-[#15803d] hover:text-[#0e2617] inline-flex items-center gap-1 transition-colors shrink-0"
                >
                  <span>View All Projects</span>
                  <span>→</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
                {projects.length === 0 ? (
                  Array.from({ length: 2 }).map((_, i) => (
                    <div
                      key={i}
                      className="h-80 rounded-2xl bg-white border border-gray-200/90 animate-pulse"
                    />
                  ))
                ) : (
                  projects.map((proj) => {
                    const isSaved = Boolean(shortlisted[proj.id]);
                  return (
                    <div
                      key={proj.id}
                      className="bg-white border border-gray-200/90 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between group"
                    >
                      {/* Image + Badges */}
                      <div className="relative aspect-[16/11] w-full bg-gray-100 overflow-hidden">
                        <Image
                          src={proj.image}
                          alt={proj.name}
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                        {/* Top Badges */}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10 flex-wrap max-w-[80%]">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold text-white shadow-xs ${proj.badgeColor}`}
                          >
                            {proj.badge}
                          </span>
                          {proj.isRera && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-bold text-white bg-black/60 backdrop-blur-xs shadow-xs">
                              RERA Approved
                            </span>
                          )}
                        </div>

                        {/* Heart Wishlist Button */}
                        <button
                          type="button"
                          onClick={() => toggleShortlist(proj.id)}
                          aria-label="Save to shortlist"
                          className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 flex items-center justify-center transition-colors shadow-xs z-10 cursor-pointer"
                        >
                          <svg
                            className={`w-4 h-4 ${isSaved ? "fill-red-500 text-red-500" : "fill-none"}`}
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </button>
                      </div>

                      {/* Content */}
                      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
                        <div>
                          <h4 className="font-bold text-sm text-gray-900 group-hover:text-[#15803d] transition-colors line-clamp-1 leading-snug">
                            {proj.name}
                          </h4>
                          <p className="text-xs text-gray-500 mt-0.5">{proj.location}</p>

                          <div className="mt-2.5 flex items-baseline justify-between">
                            <span className="font-extrabold text-sm text-gray-900 tracking-tight">
                              {getDisplayPrice(proj)}
                            </span>
                          </div>
                          <span className="text-[11px] text-gray-500 block">{proj.typology}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="grid grid-cols-2 gap-2 mt-3.5 pt-3 border-t border-gray-100">
                          <Link
                            href={proj.link}
                            className="w-full py-1.5 px-2 bg-[#15803d] hover:bg-[#0e2617] text-white text-xs font-bold rounded-lg text-center transition-colors shadow-2xs"
                          >
                            View Details
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleOpenContact(`Download Brochure - ${proj.name}`)}
                            className="w-full py-1.5 px-2 bg-white hover:bg-gray-50 text-gray-700 text-xs font-bold rounded-lg border border-gray-200 transition-colors text-center cursor-pointer"
                          >
                            Get Brochure
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              </div>
            </div>

            {/* Right 35%: Recent Activity Timeline */}
            <div className="lg:col-span-4 bg-white border border-gray-200/80 rounded-2xl p-4 sm:p-6 shadow-xs flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4 sm:mb-5">
                <h3 className="text-base sm:text-lg font-bold text-gray-900">
                  Recent Activity
                </h3>
                <button
                  type="button"
                  onClick={() => handleOpenContact("View All Activity History")}
                  className="text-xs font-bold text-[#15803d] hover:text-[#0e2617] transition-colors cursor-pointer"
                >
                  View All →
                </button>
              </div>

              {/* Vertical Connected Timeline */}
              <div className="relative pl-5 sm:pl-6 space-y-4 sm:space-y-5 before:absolute before:left-2 sm:before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gray-100">
                {TIMELINE_ACTIVITIES.map((act) => (
                  <div key={act.id} className="relative flex items-start gap-3">
                    {/* Circle Node on Timeline */}
                    <div className="absolute -left-5 sm:-left-6 mt-0.5 w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-xs font-bold text-gray-900 leading-snug line-clamp-1">
                          {act.title}
                        </span>
                        <span className="text-[10px] text-gray-400 shrink-0">{act.time}</span>
                      </div>
                      <span className="text-[11px] text-gray-500 block truncate mt-0.5">
                        {act.subtitle}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* 5. NRI CONSULTATION / BROCHURE MODAL */}
      {showContactModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl sm:rounded-3xl max-w-md w-full p-5 sm:p-7 shadow-2xl relative border border-gray-200 max-h-[92vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setShowContactModal(false)}
              className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 flex items-center justify-center text-sm font-bold cursor-pointer"
            >
              ✕
            </button>

            {submittedMessage ? (
              <div className="text-center py-6">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-3">
                  ✓
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-1">Request Received!</h4>
                <p className="text-xs text-gray-600 max-w-xs mx-auto mb-4">
                  Our Senior NRI Concierge advisor will contact you on your preferred time and international number.
                </p>
                <button
                  type="button"
                  onClick={() => setShowContactModal(false)}
                  className="px-5 py-2 bg-[#15803d] text-white text-xs font-bold rounded-xl"
                >
                  Done
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-xs font-bold text-[#15803d] uppercase tracking-wider mb-1">
                  <span>🌐</span> NRI Priority Desk
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-1">{modalTitle}</h3>
                <p className="text-xs text-gray-500 mb-4">
                  Share your contact details. Our Dubai &amp; India NRI advisory desk will call you shortly.
                </p>

                <form onSubmit={handleNriSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={nriName}
                      onChange={(e) => setNriName(e.target.value)}
                      placeholder="Enter your full name"
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-[#15803d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">
                      International Mobile (with Country Code)
                    </label>
                    <input
                      type="tel"
                      required
                      value={nriPhone}
                      onChange={(e) => setNriPhone(e.target.value)}
                      placeholder="+91 80599 12000 or international number"
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-[#15803d]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={nriEmail}
                      onChange={(e) => setNriEmail(e.target.value)}
                      placeholder="name@example.com (optional)"
                      className="w-full px-3 py-2 bg-white border border-gray-300 rounded-lg text-xs text-gray-900 focus:outline-none focus:border-[#15803d]"
                    />
                  </div>

                  {nriSubmitError && (
                    <p className="text-xs text-red-600">
                      {nriErrorObj instanceof Error
                        ? nriErrorObj.message
                        : "Failed to submit request. Please try again."}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmittingNri || !nriName.trim() || nriPhone.trim().length < 7}
                    className="w-full py-2.5 bg-[#15803d] hover:bg-[#0e2617] disabled:opacity-50 text-white font-bold text-xs rounded-xl transition-colors shadow-xs mt-2 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmittingNri ? (
                      <>
                        <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      "Submit Request"
                    )}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
