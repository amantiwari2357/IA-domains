"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import AppInfo from "@/utils/web-meta";
import { openEnquiryModal } from "@/site/components/AutoEnquiryModal";

type ElanSideMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
};

const ELAN_LOGO = "/elanImage/image.png";

const menuItems = [
  { label: "Home", href: "/", subtitle: "Sanctuary & Flagship Portal" },
  { label: "Portfolio", href: "/projects", subtitle: "Iconic Residential & Commercial Landmarks" },
  { label: "About Elan", href: "/about", subtitle: "Craftsmanship, Vision & Global Consultants" },
  { label: "Journal & Press", href: "/blog", subtitle: "Editorial Features & Market Insights" },
  { label: "Private Concierge", href: "/contact", subtitle: "Direct Line to Portfolio Specialists" },
];

const portfolioPills = [
  { label: "The Presidential", href: "/projects/elan-the-presidential" },
  { label: "Elan Mercado", href: "/projects/elan-mercado" },
  { label: "Elan Miracle", href: "/projects" },
  { label: "Sector 106, Gurugram", href: "/projects" },
];

export default function ElanSideMenu({ isOpen, onClose, pathname }: ElanSideMenuProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 z-[100] bg-black/75 backdrop-blur-md transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Drawer (Royal Burgundy & Champagne Gold theme) */}
      <aside
        className={`fixed top-0 right-0 z-[101] h-full w-full max-w-[460px] bg-gradient-to-b from-[#19041d] via-[#0d0112] to-[#07000a] text-white shadow-2xl border-l border-[#ddbd81]/25 flex flex-col justify-between transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Navigation Side Menu"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-[#ddbd81]/15 shrink-0 bg-black/25">
          <Link href="/" onClick={onClose} className="inline-flex items-center">
            <Image
              src={ELAN_LOGO}
              alt="Elan Group"
              width={130}
              height={60}
              className="h-8 sm:h-10 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-9 h-9 rounded-full border border-[#ddbd81]/30 text-white/80 hover:text-gold-light hover:border-gold-light hover:bg-[#ddbd81]/10 transition-colors focus:outline-none"
            aria-label="Close menu"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-7">
          {/* Brand Tagline */}
          <div className="pb-4 border-b border-[#ddbd81]/15">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gold-light font-medium block">
              Architecting The Extraordinary
            </span>
            <p className="text-white/60 text-xs mt-1.5 leading-relaxed font-light">
              Crafting landmark residences, state-of-the-art commercial hubs, and world-class experiential spaces in Delhi NCR.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {menuItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`group block py-3 px-3.5 rounded-xl transition-all border ${
                    active
                      ? "bg-[#ddbd81]/10 border-[#ddbd81]/40 text-gold-light shadow-sm"
                      : "border-transparent hover:border-[#ddbd81]/25 hover:bg-white/[0.03] text-white/90 hover:text-gold-light"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-medium tracking-[0.03em] uppercase">{item.label}</span>
                    <span className="text-xs text-gold-light/60 group-hover:text-gold-light group-hover:translate-x-1 transition-all">
                      ✦
                    </span>
                  </div>
                  <p className="text-[11px] text-white/45 group-hover:text-white/70 transition-colors mt-0.5 line-clamp-1">
                    {item.subtitle}
                  </p>
                </Link>
              );
            })}
          </nav>

          {/* Highlight Collections */}
          <div>
            <span className="text-[10px] tracking-[0.25em] uppercase text-gold-light/60 block mb-2 font-medium">
              Featured Addresses
            </span>
            <div className="flex flex-wrap gap-2">
              {portfolioPills.map((pill) => (
                <Link
                  key={pill.label}
                  href={pill.href}
                  onClick={onClose}
                  className="px-3.5 py-1.5 rounded-full border border-[#ddbd81]/20 bg-[#ddbd81]/5 text-white/85 text-[11px] hover:border-gold-light hover:text-gold-light hover:bg-[#ddbd81]/15 transition-all"
                >
                  {pill.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Concierge Box */}
          <div className="p-4 rounded-xl bg-gradient-to-br from-[#2a082b] to-[#120117] border border-[#ddbd81]/30 space-y-3 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-[0.1em] font-semibold text-gold-light">
                Private Client Concierge
              </span>
              <span className="h-2 w-2 rounded-full bg-gold-light animate-pulse" />
            </div>
            <p className="text-[11px] text-white/60">
              Two Horizon Center, Golf Course Road, Sector 43, Gurugram
            </p>
            <a
              href={`tel:${AppInfo.phone.replace(/\s/g, "")}`}
              className="flex items-center gap-2 text-sm text-gold-light font-medium hover:underline"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              <span>{AppInfo.phone}</span>
            </a>
            <button
              type="button"
              onClick={() => {
                onClose();
                openEnquiryModal();
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 text-xs font-bold tracking-[0.08em] uppercase bg-gradient-to-r from-gold-light to-gold text-burgundy-dark rounded-full hover:brightness-110 transition-all shadow-md"
            >
              Request Private Tour
              <span>→</span>
            </button>
          </div>
        </div>

        {/* Bottom Details */}
        <div className="px-6 sm:px-8 py-4 border-t border-[#ddbd81]/15 shrink-0 bg-black/40 text-[11px] text-white/50 flex flex-wrap items-center justify-between gap-2">
          <span>RERA Verified Real Estate Developments</span>
          <span>© {new Date().getFullYear()} Elan Group</span>
        </div>
      </aside>
    </>
  );
}
