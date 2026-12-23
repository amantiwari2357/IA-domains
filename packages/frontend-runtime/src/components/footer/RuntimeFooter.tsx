import React from "react";
import type { FooterArchitecture } from "@investoravenue/theme-types";
import { useDomainRuntime } from "../../context/domain-context";
import { PhoneIcon, MailIcon, MapPinIcon, ShieldCheckIcon } from "../icons";

export function RuntimeFooter({ config }: { config?: FooterArchitecture }) {
  const { domain } = useDomainRuntime();
  const variant = config?.variant || "minimal-editorial";

  const contactPhone = (domain.contact?.phone as string) || "+91 99999 00000";
  const contactEmail = (domain.contact?.email as string) || "info@domain.com";
  const contactAddress = (domain.contact?.address as string) || "Corporate Office, Business District";

  if (variant === "corporate-multi-column") {
    return (
      <footer className="w-full bg-[#050811] border-t border-white/10 text-slate-300 font-sans">
        {/* Main 4-Column Directory */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand & Credentials */}
          <div className="space-y-4">
            <h3 className="text-white text-lg font-bold tracking-tight uppercase">
              {domain.name}
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Official portfolio and sales portal. Explore verified luxury residential, commercial, and mixed-use landmark developments.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs">
              <ShieldCheckIcon className="size-4" />
              <span>RERA Registered Partner</span>
            </div>
          </div>

          {/* Column 2: Portfolios */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">
              Project Verticals
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="/projects" className="hover:text-white transition">Ultra Luxury Residences</a></li>
              <li><a href="/projects" className="hover:text-white transition">Grade-A Commercial Offices</a></li>
              <li><a href="/projects" className="hover:text-white transition">High-Street Retail Marg</a></li>
              <li><a href="/projects" className="hover:text-white transition">Integrated Townships</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">
              Corporate Links
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li><a href="/" className="hover:text-white transition">Home</a></li>
              <li><a href="/about" className="hover:text-white transition">About The Developer</a></li>
              <li><a href="/projects" className="hover:text-white transition">All Developments</a></li>
              <li><a href="/contact" className="hover:text-white transition">Contact & Visits</a></li>
              <li><a href="/privacy-policy" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="/terms-and-conditions" className="hover:text-white transition">Terms & Conditions</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & Site Office */}
          <div className="space-y-4">
            <h4 className="text-white text-xs font-semibold uppercase tracking-wider">
              Corporate Office
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPinIcon className="size-4 text-[var(--theme-accent,#2563eb)] shrink-0 mt-0.5" />
                <span>{contactAddress}</span>
              </p>
              <p className="flex items-center gap-2">
                <PhoneIcon className="size-4 text-[var(--theme-accent,#2563eb)] shrink-0" />
                <a href={`tel:${contactPhone}`} className="hover:text-white transition">{contactPhone}</a>
              </p>
              <p className="flex items-center gap-2">
                <MailIcon className="size-4 text-[var(--theme-accent,#2563eb)] shrink-0" />
                <a href={`mailto:${contactEmail}`} className="hover:text-white transition">{contactEmail}</a>
              </p>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer Box */}
        <div className="max-w-7xl mx-auto px-6 lg:px-12 pb-8">
          <div className="p-4 rounded-xl bg-white/[0.03] border border-white/5 text-[11px] text-slate-500 leading-relaxed space-y-1">
            <p className="font-semibold text-slate-400 uppercase tracking-wider text-[10px]">Disclaimer & Compliance</p>
            <p>
              The images, renders, configurations, and plans displayed on this website are for representational purposes only. All projects are subject to respective state RERA regulations. Please verify registration and project specifications before making an investment.
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 py-6 px-6 lg:px-12 text-center text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {domain.name}. {config?.copyrightNotice || "All rights reserved."}</p>
        </div>
      </footer>
    );
  }

  // Default: minimal-editorial (Theme A / Luxury Editorial)
  return (
    <footer className="w-full bg-[#08020d] border-t border-white/10 text-white font-serif py-16 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 pb-10 border-b border-white/10">
          <div>
            <span className="text-[11px] uppercase tracking-widest text-[var(--theme-accent,#c9a227)] font-sans">
              The Official Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl font-light tracking-wide mt-2">
              {domain.name}
            </h2>
            <p className="text-xs font-sans text-white/50 max-w-md mt-2 leading-relaxed">
              Crafting architectural legacies defined by timeless design, prime locations, and uncompromising craftsmanship.
            </p>
          </div>

          <div className="space-y-2 text-xs font-sans text-white/70">
            <p className="flex items-center gap-2">
              <PhoneIcon className="size-3.5 text-[var(--theme-accent,#c9a227)]" />
              <span>{contactPhone}</span>
            </p>
            <p className="flex items-center gap-2">
              <MailIcon className="size-3.5 text-[var(--theme-accent,#c9a227)]" />
              <span>{contactEmail}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-white/40">
          <p>© {new Date().getFullYear()} {domain.name}. {config?.copyrightNotice || "All rights reserved."}</p>
          <div className="flex items-center gap-6">
            <a href="/privacy-policy" className="hover:text-white transition">Privacy Policy</a>
            <a href="/terms-and-conditions" className="hover:text-white transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
