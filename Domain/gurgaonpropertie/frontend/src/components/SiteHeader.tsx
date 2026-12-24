"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { site, siteUrl } from "@/lib/site";

const nav = [
  { label: "Cities", href: "/projects/", dropdown: ["Gurgaon", "Delhi NCR", "Mumbai", "Bangalore"] },
  { label: "Budget", href: "/projects/", dropdown: ["Under ₹50L", "₹50L - ₹1Cr", "₹1Cr - ₹2Cr", "Above ₹2Cr"] },
  { label: "Property Type", href: "/projects/", dropdown: ["Apartments", "Villas", "Plots", "Commercial"] },
  { label: "Project Status", href: "/projects/", dropdown: ["New Launch", "Under Construction", "Ready to Move"] },
  { label: "Resale", href: "/projects/", dropdown: ["Resale Properties", "Pre-owned"] },
  { label: "Location", href: "/projects/", new: true, dropdown: ["Dwarka Expressway", "Golf Course Rd", "Sector 49", "MG Road"] },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-transparent'}`}>
      {/* Main Header - compact on scroll */}
      <div className={`transition-all duration-300 ${scrolled ? 'bg-white h-[60px]' : 'bg-transparent h-[80px]'}`}>
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 gap-8 md:gap-12 md:px-6">
          <Link href="/" className="flex items-center gap-1 whitespace-nowrap group">
            <b className={`group-hover:text-white/80 transition-all duration-300 ${scrolled ? 'text-blue-600 text-[40px] leading-none font-extrabold tracking-[-4px]' : 'text-white text-[50px] leading-none font-extrabold tracking-[-5px] drop-shadow-lg'}`}>Gurgaon</b>
            <span className={`font-serif ml-1 transition-all duration-300 ${scrolled ? 'text-gray-800 text-[22px]' : 'text-white text-[26px] drop-shadow-md'}`}>
              Properties
              <small className={`block tracking-[2px] leading-none transition-all duration-300 ${scrolled ? 'text-gray-500 text-[8px]' : 'text-white/90 text-[9px] drop-shadow-sm'}`}>Rishton ki Shuruwat</small>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 flex-1 md:flex font-semibold text-[14px] whitespace-nowrap">
            {nav.map((item, index) => (
              <div
                key={item.href}
                className="relative"
                onMouseEnter={() => setHoveredNav(index)}
                onMouseLeave={() => setHoveredNav(null)}
              >
                <Link
                  href={item.href}
                  className={`${scrolled ? 'text-gray-900 hover:text-blue-600' : 'text-white hover:text-white/80'} transition relative py-2 flex items-center gap-1 drop-shadow-md`}
                >
                  {item.label}
                  {item.dropdown && (
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  )}
                  {item.new && (
                    <span className="absolute -top-[12px] -right-[10px] bg-orange-500 rounded-full text-[8px] px-1.5 py-0.5 text-white font-bold">
                      NEW
                    </span>
                  )}
                </Link>
                {item.dropdown && hoveredNav === index && (
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-lg shadow-xl py-2 z-50">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem}
                        href={item.href}
                        className="block px-4 py-2 text-sm text-gray-900 hover:bg-gray-100 transition"
                      >
                        {subItem}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
          <div className="hidden items-center gap-4 md:flex whitespace-nowrap">
            <Link href="/projects/" className={`flex items-center gap-2 transition ${scrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white hover:text-white/80'} drop-shadow-md`}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span className="text-sm font-medium">Search</span>
            </Link>
            <button className="bg-orange-500 text-white rounded-[8px] px-4 py-2 font-semibold text-sm hover:bg-orange-600 transition shadow-md flex items-center gap-2">
              Post Property
              <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">FREE</span>
            </button>
            <button className={`${scrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white hover:text-white/80'} transition`} aria-label="Support">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1l-7 4v-4H5a2 2 0 0 1-2-2z" />
                <line x1="12" y1="2" x2="12" y2="3" />
              </svg>
            </button>
            <div className="relative">
              <button className={`${scrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white hover:text-white/80'} transition`} aria-label="Account">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              </button>
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-white"></span>
            </div>
            <button
              type="button"
              className={`${scrolled ? 'text-gray-600 hover:text-blue-600' : 'text-white hover:text-white/80'} transition`}
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Sidebar Menu */}
      {open && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={() => setOpen(false)}></div>
          <nav className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-50 transform transition-transform duration-300">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">Menu</h2>
                <button
                  onClick={() => setOpen(false)}
                  className="text-gray-500 hover:text-gray-700 transition"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            <div className="p-6 overflow-y-auto h-full">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-sm font-semibold text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg px-3 transition mb-2"
                >
                  {item.label}
                  {item.new && (
                    <span className="ml-2 bg-blue-600 rounded-full text-[8px] px-2 py-0.5 text-white font-bold">
                      NEW
                    </span>
                  )}
                </Link>
              ))}
              <Link href="/projects/" className="flex items-center gap-2 py-3 text-sm font-semibold text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-lg px-3 transition mb-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                Search
              </Link>
              <button className="mt-4 w-full bg-orange-500 text-white rounded-lg px-4 py-2 text-center text-sm font-semibold flex items-center justify-center gap-2">
                Post Property
                <span className="bg-green-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">FREE</span>
              </button>
              <a href={site.phoneHref} className="mt-4 block bg-gray-100 text-gray-800 rounded-lg px-4 py-3 text-center text-sm font-semibold hover:bg-gray-200 transition">
                📞 Call {site.phoneDisplay}
              </a>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
