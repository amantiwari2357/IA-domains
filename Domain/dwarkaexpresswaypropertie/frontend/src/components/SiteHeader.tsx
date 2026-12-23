"use client";

import Link from "next/link";
import { useState } from "react";
import { site, siteUrl } from "@/lib/site";

const nav = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects/" },
  { label: "About", href: "/about/" },
  { label: "Contact", href: "/contact/" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#16305c] text-sm font-black text-white">
            {site.name.slice(0, 2).toUpperCase()}
          </span>
          <span className="text-lg font-extrabold tracking-tight text-[#16305c]">
            {site.name}
            <span className="text-[#249f62]">.com</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-slate-600 transition hover:text-[#16305c]"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={site.phoneHref}
            className="rounded-lg bg-[#249f62] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#1d8a52]"
          >
            {site.phoneDisplay}
          </a>
        </nav>
        <button
          type="button"
          className="rounded-lg border border-slate-200 p-2 md:hidden"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open ? (
        <nav className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm font-semibold text-slate-700"
            >
              {item.label}
            </Link>
          ))}
          <a href={site.phoneHref} className="mt-2 block rounded-lg bg-[#249f62] px-4 py-2 text-center text-sm font-bold text-white">
            Call {site.phoneDisplay}
          </a>
        </nav>
      ) : null}
    </header>
  );
}
