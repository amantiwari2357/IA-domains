"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import AppInfo from "@/utils/web-meta";
import { openEnquiryModal } from "@/site/components/AutoEnquiryModal";
import ElanSideMenu from "@/site/components/ElanSideMenu";

const ELAN_LOGO = "/elanImage/image.png";
const HEADER_PHONE_DISPLAY = AppInfo.phone;
const HEADER_PHONE_HREF = `tel:${AppInfo.phone.replace(/\s/g, "")}`;

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isActivePath(href: string, pathname: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function PhoneIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
      />
    </svg>
  );
}

export default function Header() {
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setSideMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#08000FA6] backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-2 h-16 lg:h-[72px]">
            <Link href="/" className="relative flex items-center shrink-0 min-w-0">
              <Image
                src={ELAN_LOGO}
                alt="Elan"
                width={140}
                height={70}
                className="h-8 sm:h-10 lg:h-12 w-auto max-w-[112px] sm:max-w-none object-contain"
                priority
              />
            </Link>

            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => {
                const active = isActivePath(link.href, pathname);
                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm transition-colors ${
                      active
                        ? "text-gold-light font-semibold"
                        : "text-white/70 hover:text-gold-light"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <a
                href={HEADER_PHONE_HREF}
                className="hidden lg:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-sm text-white/90 hover:text-gold-light hover:border-gold/40 transition-colors"
                aria-label={`Call ${HEADER_PHONE_DISPLAY}`}
              >
                <PhoneIcon className="w-4 h-4 shrink-0" />
                <span className="whitespace-nowrap tabular-nums">{HEADER_PHONE_DISPLAY}</span>
              </a>

              {/* Desktop Enquire Button */}
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="hidden lg:inline-flex px-5 py-2 text-sm font-semibold bg-gold-light text-burgundy-dark rounded-full hover:bg-gold transition-colors"
              >
                Enquire Now
              </button>

              {/* Mobile Enquire Button */}
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="lg:hidden px-3.5 py-1.5 text-xs font-semibold bg-gold-light text-burgundy-dark rounded-full hover:bg-gold transition-colors"
              >
                Enquire
              </button>

              {/* Side Menu Trigger (Desktop & Mobile) placed after Enquire Button */}
              <button
                type="button"
                onClick={() => setSideMenuOpen(true)}
                className="flex items-center justify-center h-9 w-9 sm:h-10 sm:w-10 rounded-full border border-[#ddbd81]/30 text-white/90 hover:text-gold-light hover:border-gold-light hover:bg-[#ddbd81]/10 transition-all p-2 focus:outline-none"
                aria-label="Open side menu"
                title="Menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 sm:w-5 sm:h-5 fill-current">
                  <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-over Drawer */}
      <ElanSideMenu
        isOpen={sideMenuOpen}
        onClose={() => setSideMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
