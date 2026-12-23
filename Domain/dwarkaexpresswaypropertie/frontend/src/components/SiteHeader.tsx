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
    <header className="sticky top-0 z-50 bg-[#005cb9]">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-extrabold tracking-tight text-white">
            {site.name}
            <span className="text-[#ffcc00]">.com</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-white transition hover:text-[#ffcc00] flex items-center gap-1"
            >
              {item.label}
              {item.new && (
                <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded">
                  NEW
                </span>
              )}
            </Link>
          ))}
          <button className="rounded-lg bg-[#ffcc00] px-4 py-2 text-sm font-bold text-gray-900 transition hover:bg-yellow-400">
            Post Property
          </button>
        </nav>
        <button
          type="button"
          className="rounded-lg p-2 md:hidden text-white"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open ? (
        <nav className="border-t border-blue-400 bg-[#005cb9] px-4 py-3 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold text-white flex items-center gap-2"
            >
              {item.label}
              {item.new && (
                <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded">
                  NEW
                </span>
              )}
            </Link>
          ))}
          <button className="mt-2 block w-full rounded-lg bg-[#ffcc00] px-4 py-2 text-center text-sm font-bold text-gray-900">
            Post Property
          </button>
        </nav>
      ) : null}
    </header>
  );
}
