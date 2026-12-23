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
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-[#005cb9] text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-black text-[#005cb9]">
            {site.name.slice(0, 2).toUpperCase()}
          </span>
          <span className="text-lg font-black tracking-tight text-white">
            {site.name}
            <span className="text-[#ffcc00]">.com</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white/90 transition hover:text-white"
            >
              {item.label}
              {item.new ? <span className="ml-1 rounded bg-[#ff0000] px-1.5 py-0.5 text-[10px] font-bold text-white">NEW</span> : null}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="rounded-lg bg-[#ffcc00] px-4 py-2 text-sm font-bold text-[#005cb9] transition hover:bg-[#ffdd33]"
          >
            {site.phoneDisplay}
          </a>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-white/30 p-2 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open ? (
        <nav className="border-t border-white/10 bg-[#004a94] px-4 py-3 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold text-white/90"
            >
              {item.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="mt-2 block rounded-lg bg-[#ffcc00] px-4 py-2 text-center text-sm font-bold text-[#005cb9]">
            Call {site.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
