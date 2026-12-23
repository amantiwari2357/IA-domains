"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "@/site/components/edge/icons";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { EdgeButton } from "@/site/components/edge/EdgeButton";
import { useEnquire } from "@/site/components/edge/EnquireProvider";

const DEFAULT_NAV = [
  { label: "Pricing", href: "/#pricing" },
  { label: "Floor Plans", href: "/#plans" },
  { label: "Gallery", href: "/#gallery" },
  { label: "Amenities", href: "/#amenities" },
  { label: "Connectivity", href: "/#connectivity" },
  { label: "Virtual Tour", href: "/#tour" },
  { label: "Developer", href: "/#developer" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const theme = useSiteTheme();
  const { enquire } = useEnquire();
  const themeNavLinks = theme.navLinks?.length ? theme.navLinks : [];
  const navLinks = themeNavLinks.length > 0 ? themeNavLinks.filter((item) => item.label !== "Overview") : DEFAULT_NAV;
  const [logoError, setLogoError] = useState(false);
  const rawLogo = theme.logoUrl?.trim() || "/hoabl-logo.jpeg";
  const logoSrc = logoError ? "/hoabl-logo.jpeg" : rawLogo;
  const logoRemote =
    !logoError && (logoSrc.startsWith("http") || logoSrc.includes("/api/v1/media/file"));
  const brand = theme.name?.split("·")[0]?.trim() || "The Edge";
  const ctaLabel =
    (typeof theme.contact?.cta_label === "string" && theme.contact.cta_label.trim()) ||
    "Enquire";

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-transparent backdrop-blur-md">
      <div className="mx-auto grid h-[4.5rem] max-w-[1600px] grid-cols-[minmax(0,1fr)_auto] items-center px-5 lg:px-10">
        <Link href="/#top" className="min-w-0" aria-label="The Edge home">
          {logoSrc && logoSrc.trim() !== "" ? (
            <Image
              src={logoSrc}
              alt={brand}
              width={200}
              height={60}
              unoptimized={logoRemote}
              priority
              onError={() => {
                if (!logoError) setLogoError(true);
              }}
              className="h-12 sm:h-14 w-auto object-contain brightness-105"
            />
          ) : (
            <>
              <span className="block truncate font-display text-2xl leading-none sm:text-3xl text-white font-bold">
                {brand}
              </span>
              <span className="mt-1 block text-[0.55rem] font-semibold uppercase tracking-[0.28em] text-white/80">
                Mashobra · Shimla
              </span>
            </>
          )}
        </Link>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {navLinks.map((item) => (
            <a
              key={`${item.label}-${item.href}`}
              href={item.href}
              className="text-sm font-bold uppercase tracking-[0.08em] text-white transition-colors hover:text-[var(--domain-accent)]"
            >
              {item.label}
            </a>
          ))}
          <a
            href="tel:+918059912000"
            className="text-sm font-bold uppercase tracking-[0.08em] text-white bg-black/60 hover:bg-black/80 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            +91 80599 12000
          </a>
          <button
            className="edge-btn-animated"
            onClick={() => enquire("Header enquiry")}
          >
            <span className="edge-btn-animated-bottom"></span>
            <span className="edge-btn-animated-slide"></span>
            <span className="edge-btn-animated-text">{ctaLabel}</span>
          </button>
        </nav>

        <nav className="flex md:hidden items-center gap-4" aria-label="Mobile navigation">
          <a
            href="tel:+918059912000"
            className="text-sm font-bold uppercase tracking-[0.08em] text-white bg-black/60 hover:bg-black/80 px-4 py-2 rounded-lg transition-all duration-300"
          >
            +91 80599 12000
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-white p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

      
      </div>

      {menuOpen ? (
        <nav className="grid border-t border-transparent px-5 py-4 md:hidden">
          {navLinks.map((item) => (
            <a
              key={`m-${item.label}-${item.href}`}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-transparent py-3 text-sm font-bold uppercase text-white"
            >
              {item.label}
            </a>
          ))}
          <div className="flex gap-3 mt-4">
            <a
              href="tel:+918059912000"
              onClick={() => setMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-black/60 hover:bg-black/80 text-white font-bold uppercase text-xs transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              Call
            </a>
            <a
              href="https://wa.me/918059912000"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold uppercase text-xs transition-all duration-300"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
          </div>
          <button
            className="edge-btn-animated mt-4"
            onClick={() => {
              setMenuOpen(false);
              enquire("Header enquiry");
            }}
          >
            <span className="edge-btn-animated-bottom"></span>
            <span className="edge-btn-animated-slide"></span>
            <span className="edge-btn-animated-text">{ctaLabel}</span>
          </button>
        </nav>
      ) : null}
    </header>
  );
}
