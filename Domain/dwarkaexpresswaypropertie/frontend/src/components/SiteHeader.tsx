"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { site, siteUrl } from "@/lib/site";

const nav = [
  { label: "Cities", href: "/projects/" },
  { label: "Budget", href: "/projects/" },
  { label: "Property Type", href: "/projects/" },
  { label: "Project Status", href: "/projects/" },
  { label: "Resale", href: "/projects/" },
  { label: "Location", href: "/projects/", new: true },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 bg-white border-b border-gray-100 transition-all duration-300 ${scrolled ? 'shadow-lg' : ''}`}>
      {/* Top Bar - orange gradient */}
      <div className={`bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs py-1 transition-all duration-300 ${scrolled ? 'h-0 overflow-hidden opacity-0' : ''}`}>
        <div className="mx-auto max-w-[1440px] px-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href={`tel:${site.phoneHref.replace('tel:', '')}`} className="flex items-center gap-1 hover:text-orange-100 transition">
              <span>📞</span>
              <span>{site.phoneDisplay}</span>
            </a>
            <a href={`mailto:${site.email}`} className="flex items-center gap-1 hover:text-orange-100 transition">
              <span>✉️</span>
              <span>{site.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-orange-100">📍 {site.areaLabel}</span>
          </div>
        </div>
      </div>

      {/* Main Header - compact on scroll */}
      <div className={`bg-white transition-all duration-300 ${scrolled ? 'h-[60px]' : 'h-[80px]'}`}>
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 gap-8 md:gap-12 md:px-6">
          <Link href="/" className="flex items-center gap-1 whitespace-nowrap group">
            <b className={`text-orange-600 group-hover:text-orange-700 transition-all duration-300 ${scrolled ? 'text-[40px] leading-none font-extrabold tracking-[-4px]' : 'text-[50px] leading-none font-extrabold tracking-[-5px]'}`}>Dwarka</b>
            <span className={`font-serif ml-1 text-gray-800 transition-all duration-300 ${scrolled ? 'text-[22px]' : 'text-[26px]'}`}>
              Expressway Properties
              <small className={`block tracking-[2px] leading-none text-gray-500 transition-all duration-300 ${scrolled ? 'text-[8px]' : 'text-[9px]'}`}>Rishton ki Shuruwat</small>
            </span>
          </Link>
          <nav className="hidden items-center gap-7 flex-1 md:flex font-semibold text-[14px] whitespace-nowrap text-gray-700">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="hover:text-orange-600 transition relative py-2 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-orange-600 after:transition-all hover:after:w-full"
              >
                {item.label}
                {item.new && (
                  <span className="absolute -top-[12px] -right-[10px] bg-orange-600 rounded-full text-[8px] px-1.5 py-0.5 text-white font-bold">
                    NEW
                  </span>
                )}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-4 md:flex whitespace-nowrap">
            <Link href="/projects/" className="flex items-center gap-2 text-gray-600 hover:text-orange-600 transition">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.35-4.35" />
              </svg>
              <span className="text-sm font-medium">Search</span>
            </Link>
            <button className="bg-orange-500 text-white rounded-[8px] px-4 py-2 font-semibold text-sm hover:bg-orange-600 transition shadow-md">
              Dubai
            </button>
            <button className="bg-blue-600 text-white rounded-[8px] px-4 py-2 font-semibold text-sm hover:bg-blue-700 transition shadow-md">
              Post Property
            </button>
          </div>
          <button
            type="button"
            className="text-[28px] text-gray-600 md:hidden hover:text-orange-600 transition"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open ? (
        <nav className="border-t border-gray-200 bg-white px-4 py-4 md:hidden shadow-lg">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-semibold text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-lg px-3 transition"
            >
              {item.label}
              {item.new && (
                <span className="ml-2 bg-orange-600 rounded-full text-[8px] px-2 py-0.5 text-white font-bold">
                  NEW
                </span>
              )}
            </Link>
          ))}
          <Link href="/projects/" className="mt-2 flex items-center gap-2 py-3 text-sm font-semibold text-gray-700 hover:text-orange-600 hover:bg-gray-50 rounded-lg px-3 transition">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            Search
          </Link>
          <div className="mt-4 pt-4 border-t border-gray-200 flex gap-2">
            <button className="flex-1 bg-orange-500 text-white rounded-lg px-4 py-2 text-center text-sm font-semibold">
              Dubai
            </button>
            <button className="flex-1 bg-blue-600 text-white rounded-lg px-4 py-2 text-center text-sm font-semibold">
              Post Property
            </button>
          </div>
          <a href={site.phoneHref} className="mt-4 block bg-gray-100 text-gray-800 rounded-lg px-4 py-3 text-center text-sm font-semibold hover:bg-gray-200 transition">
            📞 Call {site.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
