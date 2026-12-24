"use client";

import Link from "next/link";
import { useState } from "react";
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
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 h-[76px]">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between px-4 gap-9 md:gap-9 md:px-4">
        <Link href="/" className="flex items-center gap-1 whitespace-nowrap">
          <b className="text-[55px] leading-none font-extrabold tracking-[-6px] text-[#06347e]">Dwarka</b>
          <span className="font-serif text-[29px] ml-1 text-gray-800">
            Expressway Properties
            <small className="block text-[10px] tracking-[2px] leading-none text-gray-500">Rishton ki Shuruwat</small>
          </span>
          <span className="text-[25px] ml-2.5 mb-3 text-gray-400">⌄</span>
        </Link>
        <nav className="hidden items-center gap-6 flex-1 md:flex font-bold text-[14px] whitespace-nowrap text-gray-700">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-[#06347e] transition relative"
            >
              {item.label}
              {item.new && (
                <span className="absolute -top-[14px] -right-[12px] bg-[#d71318] rounded-[20px] text-[9px] px-1.5 py-0.5 text-white">
                  NEW
                </span>
              )}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-5 md:flex whitespace-nowrap">
          <span className="text-[25px] text-gray-400">◎</span>
          <button className="bg-[#ed5b54] text-white rounded-[9px] px-4 py-2 font-bold">Dubai</button>
          <button className="bg-[#06347e] text-white rounded-[9px] px-4 py-2 font-bold">Post Property</button>
          <span className="text-[24px] text-gray-400">♙</span>
        </div>
        <button
          type="button"
          className="text-[26px] text-gray-600 md:hidden"
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
        >
          ☰
        </button>
      </div>
      {open ? (
        <nav className="border-t border-gray-200 bg-white px-4 py-3 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold text-gray-700"
            >
              {item.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="mt-2 block bg-[#06347e] text-white rounded-lg px-4 py-2 text-center text-sm font-bold">
            Call {site.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
