"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteData } from "@/site/lib/site-data";
import { siteContact } from "@/site/lib/site-contact";
import { useExploreByLocation, useFooter } from "@/site/services/Footer";
import { usePropertyLists } from "@/site/services/PropertyLists";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";

const FALLBACK_LINKS = [
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "NRI Desk", href: "/nri-desk" },
] as const;

const DEFAULT_PROPERTIES = [
  { id: "1", label: "Signature Global Titanium SPR", href: "/signature-global-titanium-spr", location: "Sector 71" },
  { id: "2", label: "Signature Global Sarvam Sector 37D", href: "/signature-global-sarvam-sector-37d-gurugram", location: "Sector 37D" },
  { id: "3", label: "Signature Global Tonino Lamborghini", href: "/signature-global-tonino-lamborghini-residences", location: "Sector 71" },
  { id: "4", label: "Signature Global De-Luxe DXP", href: "/projects?search=deluxe", location: "Dwarka Expressway" },
  { id: "5", label: "Signature Global Daxin Vistas", href: "/projects?search=daxin", location: "Sohna" },
  { id: "6", label: "Signature Global City 93", href: "/projects?search=93", location: "New Gurugram" },
];

const DEFAULT_LOCATIONS = [
  { id: "1", label: "Projects on Dwarka Expressway", href: "/projects?search=Dwarka+Expressway" },
  { id: "2", label: "Projects on Southern Peripheral Road (SPR)", href: "/projects?search=SPR" },
  { id: "3", label: "Projects in Sector 37D Gurugram", href: "/projects?search=37D" },
  { id: "4", label: "Luxury Developments in Sector 71", href: "/projects?search=Sector+71" },
  { id: "5", label: "Projects in Sohna / South Gurugram", href: "/projects?search=Sohna" },
  { id: "6", label: "Projects on Golf Course Extension", href: "/projects?search=Golf+Course+Extension" },
];

export default function Footer() {
  const pathname = usePathname();
  const { data } = useFooter();
  const { data: locationLinks } = useExploreByLocation();
  const { data: propertyListData } = usePropertyLists({ page_size: 20 });
  const theme = useSiteTheme();

  if (pathname === "/nri-desk") return null;
  const footerTheme = theme.footer || {};

  const description =
    (typeof footerTheme.text === "string" && footerTheme.text) ||
    data?.brand_description ||
    "Signature Global is a leading real estate development company in India, reshaping the housing market with sustainable, IGBC Gold certified residential and commercial landmarks.";
  const logo = "/images/sg-logo-main.svg";

  // Dynamic projects from backend database (strictly for Signature Global)
  const dynamicProjects = (
    Array.isArray(propertyListData?.data) && propertyListData.data.length > 0
      ? propertyListData.data
      : []
  ).filter((p) => {
    const name = (p.name || "").toLowerCase();
    const slug = (p.slug || "").toLowerCase();
    const dev = ((p as any).developer || "").toLowerCase();
    return (
      !name.includes("m3m") &&
      !name.includes("elan") &&
      !slug.includes("m3m") &&
      !slug.includes("elan") &&
      (!dev || dev.includes("signature"))
    );
  });

  // 1. Dynamic Flagship Developments
  const properties = dynamicProjects.length > 0
    ? dynamicProjects.slice(0, 6).map((p, idx) => ({
        id: String(p.id || idx),
        label: p.name || "Signature Landmark",
        href: `/${p.slug}`,
        location: p.location || "Gurugram",
      }))
    : DEFAULT_PROPERTIES;

  // 2. Dynamic Locations extracted from active projects or curated corridors
  const locations = DEFAULT_LOCATIONS;

  const offices = [
    {
      title: "Corporate Office",
      address:
        "Unit No. 101, Ground Floor, Tower-A, Signature Tower, South City-1, Gurugram, Haryana 122001",
      mapUrl: "https://www.google.com/search?kgmid=%2Fg%2F11wjhjs1hj",
    },
    {
      title: "Registered Office - New Delhi",
      address:
        "13th Floor, Dr. Gopal Das Bhawan, 28 Barakhamba Road, Connaught Place, New Delhi - 110001",
    },
  ];

  const email =
    (typeof theme.contact?.email === "string" && theme.contact.email) ||
    "customercare@signatureglobal.in";
  const phone =
    (typeof theme.contact?.phone === "string" && theme.contact.phone) ||
    siteContact.phone ||
    "+91 80599 12000";
  const phoneTel = phone.startsWith("tel:") ? phone : `tel:${phone.replace(/\D/g, "")}`;
  const links = [...FALLBACK_LINKS];
  const rawCopyright = data?.copyright_text || "";
  const copyright =
    rawCopyright && !rawCopyright.toLowerCase().includes("investor")
      ? rawCopyright
      : `© ${new Date().getFullYear()} Signature Global (India) Limited. All Rights Reserved.`;

  return (
    <footer className="relative z-10 text-white bg-[#0e2617] border-t border-white/10 select-none">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-14 sm:py-16">
        
        {/* Main 4-Column Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand & Identity */}
          <div>
            <Link href="/" className="inline-flex mb-5">
              <Image
                src={logo}
                alt="Signature Global"
                width={160}
                height={45}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-white/70 text-xs sm:text-sm leading-relaxed mb-4">
              {description}
            </p>
            <div className="flex items-center gap-2 mb-5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#70a83b]" />
              <span className="text-[11px] font-semibold tracking-wider text-[#70a83b] uppercase">
                IGBC Gold &amp; EDGE-Certified Developer
              </span>
            </div>

            {/* Dedicated NRI Desk Button */}
            <div>
              <Link
                href="/nri-desk"
                className="inline-flex items-center gap-2 h-9 px-3.5 rounded bg-[#1c6b34] hover:bg-[#155729] text-white text-xs font-bold tracking-wider uppercase border border-white/10 shadow-sm transition-all duration-300 hover:shadow-md cursor-pointer"
              >
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#70a83b] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#70a83b]" />
                </span>
                <span>NRI Desk</span>
                <span className="text-[9px] font-extrabold tracking-wider bg-white/20 text-white px-1.5 py-0.5 rounded-xs uppercase">
                  Global Investors →
                </span>
              </Link>
            </div>
          </div>

          {/* Column 2: Flagship Developments (Dynamic) */}
          <div>
            <h4 className="text-[#70a83b] text-xs font-bold tracking-widest uppercase mb-4">
              Flagship Developments
            </h4>
            <ul className="space-y-2.5">
              {properties.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-white/70 text-xs sm:text-sm hover:text-[#70a83b] transition-colors inline-block"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Strategic Locations */}
          <div>
            <h4 className="text-[#70a83b] text-xs font-bold tracking-widest uppercase mb-4">
              Strategic Locations
            </h4>
            <ul className="space-y-2.5">
              {locations.map((loc) => (
                <li key={loc.id}>
                  <Link
                    href={loc.href}
                    className="text-white/70 text-xs sm:text-sm hover:text-[#70a83b] transition-colors inline-block"
                  >
                    {loc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact & Helpdesk */}
          <div>
            <h4 className="text-[#70a83b] text-xs font-bold tracking-widest uppercase mb-4">
              Contact &amp; Helpdesk
            </h4>
            <ul className="space-y-3.5">
              {offices.map((office) => (
                <li key={office.title}>
                  <p className="text-white/90 text-xs font-semibold mb-0.5">
                    {office.title}
                  </p>
                  {"mapUrl" in office && office.mapUrl ? (
                    <a
                      href={office.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-[#70a83b] text-xs leading-relaxed transition-colors inline-block"
                      title="Open in Google Maps"
                    >
                      {office.address} ↗
                    </a>
                  ) : (
                    <p className="text-white/60 text-xs leading-relaxed">
                      {office.address}
                    </p>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-3 border-t border-white/10 space-y-1">
              <p className="text-white/70 text-xs">
                Phone:{" "}
                <a href={phoneTel} className="text-white hover:text-[#70a83b] font-medium transition-colors">
                  {phone}
                </a>
              </p>
              <p className="text-white/70 text-xs">
                Email:{" "}
                <a
                  href={`mailto:${email}`}
                  className="text-white hover:text-[#70a83b] font-medium transition-colors"
                >
                  {email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* =========================================================================
            HIGH-CTR SEO & DYNAMIC INTERLINKING ENGINE
            As projects are added, this dynamically links high-converting keywords
        ========================================================================= */}
        <div className="border-t border-white/10 pt-10 pb-8 space-y-6">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#70a83b] animate-ping" />
            <h4 className="text-white text-xs sm:text-sm font-bold tracking-wider uppercase font-sans">
              Popular Searches &amp; Real Estate Interlinks
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-xs text-white/60">
            
            {/* 1. Dynamic Project Anchors with High CTR */}
            <div>
              <p className="text-[#70a83b] font-semibold mb-2.5 uppercase tracking-wider text-[11px]">
                High-Demand Projects
              </p>
              <ul className="space-y-2">
                {dynamicProjects.length > 0 ? (
                  dynamicProjects.slice(0, 6).map((proj) => (
                    <li key={proj.id || proj.slug}>
                      <Link
                        href={`/${proj.slug}`}
                        className="hover:text-white transition-colors block leading-snug"
                        title={`View ${proj.name} floor plans and prices`}
                      >
                        {proj.name} — Floor Plans &amp; Price
                      </Link>
                    </li>
                  ))
                ) : (
                  <>
                    <li>
                      <Link href="/signature-global-titanium-spr" className="hover:text-white transition-colors block">
                        Titanium SPR Sector 71 — Brochure &amp; Price
                      </Link>
                    </li>
                    <li>
                      <Link href="/signature-global-sarvam-sector-37d-gurugram" className="hover:text-white transition-colors block">
                        Sarvam Sector 37D — Luxury 3 BHK &amp; 4 BHK
                      </Link>
                    </li>
                    <li>
                      <Link href="/signature-global-tonino-lamborghini-residences" className="hover:text-white transition-colors block">
                        Tonino Lamborghini Residences SPR
                      </Link>
                    </li>
                    <li>
                      <Link href="/projects?search=deluxe" className="hover:text-white transition-colors block">
                        De-Luxe DXP Dwarka Expressway
                      </Link>
                    </li>
                    <li>
                      <Link href="/projects?search=daxin" className="hover:text-white transition-colors block">
                        Daxin Vistas Sohna Luxury Villas
                      </Link>
                    </li>
                    <li>
                      <Link href="/projects?search=93" className="hover:text-white transition-colors block">
                        Signature Global City 93 Floors
                      </Link>
                    </li>
                  </>
                )}
              </ul>
            </div>

            {/* 2. Key Investment Corridors (High CTR Anchors) */}
            <div>
              <p className="text-[#70a83b] font-semibold mb-2.5 uppercase tracking-wider text-[11px]">
                High-Growth Corridors
              </p>
              <ul className="space-y-2">
                <li>
                  <Link href="/projects?search=Dwarka+Expressway" className="hover:text-white transition-colors block leading-snug">
                    Luxury Flats on Dwarka Expressway Gurugram
                  </Link>
                </li>
                <li>
                  <Link href="/projects?search=SPR" className="hover:text-white transition-colors block leading-snug">
                    Southern Peripheral Road (SPR) Premium Homes
                  </Link>
                </li>
                <li>
                  <Link href="/projects?search=37D" className="hover:text-white transition-colors block leading-snug">
                    Residential Enclaves in Sector 37D
                  </Link>
                </li>
                <li>
                  <Link href="/projects?search=Sector+71" className="hover:text-white transition-colors block leading-snug">
                    Sector 71 Gurugram Luxury High-Rise
                  </Link>
                </li>
                <li>
                  <Link href="/projects?search=Sohna" className="hover:text-white transition-colors block leading-snug">
                    Low-Rise Luxury Floors in Sohna
                  </Link>
                </li>
                <li>
                  <Link href="/projects?search=Golf+Course+Extension" className="hover:text-white transition-colors block leading-snug">
                    Golf Course Extension Road Projects
                  </Link>
                </li>
              </ul>
            </div>

            {/* 3. By Typology & Buyer Intent */}
            <div>
              <p className="text-[#70a83b] font-semibold mb-2.5 uppercase tracking-wider text-[11px]">
                Typologies &amp; Buyer Intent
              </p>
              <ul className="space-y-2">
                <li>
                  <Link href="/projects?search=2+BHK" className="hover:text-white transition-colors block leading-snug">
                    2 BHK &amp; 3 BHK Luxury Apartments
                  </Link>
                </li>
                <li>
                  <Link href="/projects?search=3.5+BHK" className="hover:text-white transition-colors block leading-snug">
                    3.5 BHK + Utility Residences with Decks
                  </Link>
                </li>
                <li>
                  <Link href="/projects?search=4+BHK" className="hover:text-white transition-colors block leading-snug">
                    4 BHK Ultra-Luxury Penthouses
                  </Link>
                </li>
                <li>
                  <Link href="/projects?type=residential" className="hover:text-white transition-colors block leading-snug">
                    IGBC Gold Certified Green Living
                  </Link>
                </li>
                <li>
                  <Link href="/projects?type=commercial" className="hover:text-white transition-colors block leading-snug">
                    High-Street Retail Shops &amp; SCO Plots
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors block leading-snug">
                    Pre-Launch Priority Booking &amp; Offers
                  </Link>
                </li>
              </ul>
            </div>

            {/* 4. Quick Portals & NRI Advisory */}
            <div>
              <p className="text-[#70a83b] font-semibold mb-2.5 uppercase tracking-wider text-[11px]">
                Portals &amp; Advisory
              </p>
              <ul className="space-y-2">
                <li>
                  <Link href="/nri-desk" className="hover:text-white transition-colors font-medium text-[#70a83b] block leading-snug">
                    NRI Investment Desk &amp; Concierge →
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-white transition-colors block leading-snug">
                    All Ongoing &amp; Delivered Projects
                  </Link>
                </li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors block leading-snug">
                    Market Research &amp; Property Blog
                  </Link>
                </li>
                <li>
                  <Link href="/disclaimer" className="hover:text-white transition-colors block leading-snug">
                    Haryana RERA Registration &amp; Title Verification
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors block leading-snug">
                    Schedule VIP Guided Sample Flat Visit
                  </Link>
                </li>
                <li>
                  <a href={phoneTel} className="hover:text-white transition-colors font-bold text-white/90 block leading-snug">
                    Priority Helpline: {phone}
                  </a>
                </li>
              </ul>
            </div>

          </div>

          {/* Quick Filter Tag Cloud with High CTR Pills */}
          <div className="pt-4 border-t border-white/5 flex flex-wrap gap-2 text-[11px]">
            <span className="text-white/40 mr-1 self-center">Popular Searches:</span>
            
            {/* Dynamic Project Pills */}
            {dynamicProjects.slice(0, 4).map((p) => (
              <Link
                key={p.id || p.slug}
                href={`/${p.slug}`}
                className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#1c6b34] text-white/70 hover:text-white border border-white/10 hover:border-[#70a83b]/40 transition-all cursor-pointer"
              >
                {p.name}
              </Link>
            ))}

            {/* Standard Popular High CTR Corridor Pills */}
            {[
              { label: "Titanium SPR 71", href: "/signature-global-titanium-spr" },
              { label: "Sarvam 37D", href: "/signature-global-sarvam-sector-37d-gurugram" },
              { label: "Tonino Lamborghini", href: "/signature-global-tonino-lamborghini-residences" },
              { label: "Dwarka Expressway Luxury", href: "/projects?search=Dwarka+Expressway" },
              { label: "SPR Gurugram", href: "/projects?search=SPR" },
              { label: "Sohna Villas", href: "/projects?search=Sohna" },
              { label: "3 BHK High-Rise", href: "/projects?search=3+BHK" },
              { label: "4 BHK Penthouse", href: "/projects?search=4+BHK" },
              { label: "IGBC Gold Certified", href: "/projects" },
              { label: "NRI Investor Desk", href: "/nri-desk" },
            ].map((tag) => (
              <Link
                key={tag.label}
                href={tag.href}
                className="px-2.5 py-1 rounded-md bg-white/5 hover:bg-[#1c6b34] text-white/70 hover:text-white border border-white/10 hover:border-[#70a83b]/40 transition-all cursor-pointer"
              >
                {tag.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Official Statutory Channel Partner Disclaimer */}
        <div className="border-t border-white/10 pt-6 pb-2 text-[11px] text-white/50 leading-relaxed font-light">
          <p>
            <strong className="text-white/80 font-semibold">Disclaimer:</strong> Investors Avenue is an authorized channel partner of Signature Global Group. All project details, prices, offers, and availability are subject to change and should be verified with the developer. <strong className="text-[#86efac] font-semibold">RERA Registration No.: RC/REP/HARERA/GGM/1008/740/2025/111</strong>. Please refer to the applicable project-specific RERA registration for official details.
          </p>
        </div>

        {/* Bottom Legal Copyright & Policy Links */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-white/50 text-xs">{copyright}</p>
          <div className="flex flex-wrap gap-4">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/50 text-xs hover:text-[#70a83b] transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
