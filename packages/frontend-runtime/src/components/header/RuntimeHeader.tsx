"use client";

import React, { useState } from "react";
import type { HeaderArchitecture } from "@investoravenue/theme-types";
import { useDomainRuntime } from "../../context/domain-context";
import { PhoneIcon, MailIcon, MenuIcon, XIcon, ShieldCheckIcon } from "../icons";

export function RuntimeHeader({ config }: { config?: HeaderArchitecture }) {
  const { domain, dispatchAction } = useDomainRuntime();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const variant = config?.variant || "minimal-floating";
  const navLinks = domain.navLinks || [
    { label: "Home", href: "/" },
    { label: "Projects", href: "/projects" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
  ];

  const contactPhone = (domain.contact?.phone as string) || "+91 99999 00000";
  const contactEmail = (domain.contact?.email as string) || "info@domain.com";

  if (variant === "corporate-topbar") {
    return (
      <header className="w-full z-40 sticky top-0 bg-[#090d16] border-b border-white/10 text-white shadow-xl">
        {/* Top Utility Bar */}
        <div className="hidden md:flex items-center justify-between px-6 lg:px-12 py-2 bg-[#04070e] text-xs text-slate-400 border-b border-white/5">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <PhoneIcon className="size-3.5 text-[var(--theme-accent,#2563eb)]" />
              <a href={`tel:${contactPhone}`} className="hover:text-white transition">
                {contactPhone}
              </a>
            </span>
            <span className="flex items-center gap-1.5">
              <MailIcon className="size-3.5 text-[var(--theme-accent,#2563eb)]" />
              <a href={`mailto:${contactEmail}`} className="hover:text-white transition">
                {contactEmail}
              </a>
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="flex items-center gap-1 text-emerald-400">
              <ShieldCheckIcon className="size-3.5" />
              Official Developer Portal
            </span>
            <span className="text-white/40">|</span>
            <span>Mon - Sun: 9:00 AM - 8:00 PM</span>
          </div>
        </div>

        {/* Main Corporate Navigation */}
        <div className="flex items-center justify-between px-6 lg:px-12 py-4">
          <a href="/" className="flex items-center gap-3">
            {domain.logoUrl ? (
              <img src={domain.logoUrl} alt={domain.name} className="h-9 w-auto object-contain" />
            ) : null}
            <span className="font-sans font-bold text-lg tracking-tight uppercase text-white">
              {domain.name}
            </span>
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-medium text-slate-300">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-[var(--theme-accent,#2563eb)] transition py-1 relative"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden sm:flex items-center gap-4">
            <button
              onClick={() => dispatchAction({ type: "open-inquiry" })}
              className="px-5 py-2.5 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[var(--theme-button-bg,#2563eb)] text-[var(--theme-button-text,#ffffff)] hover:brightness-110 shadow-md transition"
            >
              {config?.ctaButton?.label || "Schedule Site Visit"}
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-white/80 hover:text-white"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <XIcon className="size-6" /> : <MenuIcon className="size-6" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0c1322] border-t border-white/10 px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium py-2 text-white/80 hover:text-white border-b border-white/5"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  dispatchAction({ type: "open-inquiry" });
                }}
                className="w-full py-3 rounded-lg text-xs font-semibold uppercase tracking-wider bg-[var(--theme-button-bg,#2563eb)] text-white text-center"
              >
                {config?.ctaButton?.label || "Schedule Site Visit"}
              </button>
            </div>
          </div>
        )}
      </header>
    );
  }

  // Default: minimal-floating (Theme A / Luxury Editorial)
  return (
    <header className="fixed top-5 left-0 right-0 z-40 px-4 sm:px-8 max-w-6xl mx-auto">
      <div className="flex items-center justify-between px-5 sm:px-8 py-3.5 rounded-full bg-[#0a0310]/70 backdrop-blur-xl border border-white/15 text-white shadow-2xl transition">
        {/* Brand */}
        <a href="/" className="flex items-center gap-3">
          {domain.logoUrl ? (
            <img src={domain.logoUrl} alt={domain.name} className="h-7 w-auto object-contain" />
          ) : null}
          <span className="font-serif text-base tracking-widest uppercase font-light text-white">
            {domain.name}
          </span>
        </a>

        {/* Centered Minimal Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs font-light tracking-wider uppercase text-white/80">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[var(--theme-accent,#c9a227)] transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Minimal CTA */}
        <div className="hidden sm:flex items-center gap-3">
          <button
            onClick={() => dispatchAction({ type: "open-inquiry" })}
            className="px-5 py-2 rounded-full text-xs font-medium tracking-wide transition bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-95"
          >
            {config?.ctaButton?.label || "Enquire"}
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-1.5 text-white/80 hover:text-white"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="mt-2 p-5 rounded-2xl bg-[#140e1b]/95 backdrop-blur-xl border border-white/15 text-white space-y-3 shadow-2xl md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-xs uppercase tracking-wider font-light py-2 text-white/80 hover:text-white border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              dispatchAction({ type: "open-inquiry" });
            }}
            className="w-full mt-2 py-3 rounded-full text-xs font-medium uppercase tracking-wider bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)]"
          >
            {config?.ctaButton?.label || "Enquire"}
          </button>
        </div>
      )}
    </header>
  );
}
