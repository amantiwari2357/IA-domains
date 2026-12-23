"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { siteContact } from "@/site/lib/site-contact";
import NavigationDrawer from "./NavigationDrawer";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get("search") || "");
  const theme = useSiteTheme();
  const isProjectsPage = pathname === "/projects";
  const isNriPage = pathname === "/nri-desk";
  const isBlogPage = pathname === "/blog" || pathname.startsWith("/blog");
  const logoSrc = "/images/sg-logo-main.svg";

  const contactPhone =
    (typeof theme.contact?.phone === "string" && theme.contact.phone) ||
    siteContact.phone ||
    "+91 99990 00000";
  const phoneTel = contactPhone.startsWith("tel:")
    ? contactPhone
    : `tel:${contactPhone.replace(/\D/g, "")}`;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  if (isNriPage) return null;

  const navItems = [
    { label: "HOME", href: "/" },
    { label: "RESIDENTIAL", href: "/projects?type=residential" },
    { label: "COMMERCIAL", href: "/projects?type=commercial" },
    { label: "BLOG", href: "/blog" },
  ];

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/projects?search=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      router.push("/projects");
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 font-sans ${
        isProjectsPage
          ? "bg-[#6b7280] shadow-md py-2.5"
          : isNriPage
          ? "bg-[#0a1e38] shadow-lg py-2.5"
          : isBlogPage
          ? "bg-[#0e2617] shadow-md py-2.5"
          : scrolled
          ? "bg-black/50 backdrop-blur-md shadow-md py-2.5"
          : "bg-black/25 backdrop-blur-sm py-3.5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between h-14">
          {/* Left: Signature Global Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src={logoSrc}
              alt="Signature Global"
              width={200}
              height={50}
              className="h-8 sm:h-10 w-auto object-contain"
              priority
              loading="eager"
            />
          </Link>

          {/* Right Area */}
          <div className="flex items-center gap-2 sm:gap-6">
            {isProjectsPage ? (
              /* Projects Page Header: Search Box with Green Button */
              <div className="flex items-center gap-2 sm:gap-4">
                <form
                  onSubmit={handleSearchSubmit}
                  className="flex items-stretch h-8 sm:h-9.5 rounded overflow-hidden shadow-sm"
                >
                  <input
                    type="search"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-white text-gray-800 text-xs sm:text-sm px-2.5 sm:px-3.5 w-24 xs:w-36 sm:w-64 focus:outline-none placeholder:text-gray-400 h-full border-0 rounded-none m-0"
                  />
                  <button
                    type="submit"
                    className="bg-[#1c6b34] hover:bg-[#155729] text-white px-2.5 sm:px-4 h-full flex items-center justify-center transition-colors cursor-pointer border-0 rounded-none m-0 shrink-0"
                    aria-label="Search"
                  >
                    <svg
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.2}
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m21 21-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                      />
                    </svg>
                  </button>
                </form>

                <a
                  href="tel:+918059912000"
                  className="hidden md:inline-flex items-center gap-2 h-9 sm:h-9.5 px-4 sm:px-5 rounded-full bg-[#1c6b34] hover:bg-[#155729] text-white text-xs sm:text-sm font-bold tracking-wide border border-white shadow-sm transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer shrink-0"
                  title="Call Signature Global Desk"
                >
                  <svg
                    className="w-3.5 h-3.5 text-[#acd58c]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.12.45 2.33.69 3.48.69a1 1 0 011 1v3.5a1 1 0 01-1 1A19.93 19.93 0 012 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.15.24 2.36.69 3.48a1 1 0 01-.21 1.11l-2.36 2.2z" />
                  </svg>
                  <span>+91 80599 12000</span>
                </a>

                {/* MENU Hamburger Trigger */}
                <button
                  type="button"
                  onClick={() => setOpen(true)}
                  className="flex items-center gap-1.5 sm:gap-2 pl-1 sm:pl-2 text-white hover:text-white/80 transition-colors cursor-pointer group shrink-0"
                  aria-label="Open navigation menu"
                >
                  <span className="text-[11px] sm:text-[12px] font-bold tracking-[0.1em] sm:tracking-[0.14em] uppercase">
                    MENU
                  </span>
                  <div className="flex flex-col gap-[3px] sm:gap-[3.5px] w-4.5 sm:w-5">
                    <span className="w-full h-[2px] bg-white rounded-full" />
                    <span className="w-full h-[2px] bg-white rounded-full" />
                    <span className="w-full h-[2px] bg-white rounded-full" />
                  </div>
                </button>
              </div>
            ) : (
              /* Standard Header (Home etc): Nav Links & MENU */
              <>
                <div className="hidden lg:flex items-center gap-7 xl:gap-8">
                  <nav className="flex items-center gap-7 xl:gap-8">
                    {navItems.map((item) => {
                      const active = isActivePath(pathname, item.href);
                      return (
                        <Link
                          key={item.label}
                          href={item.href}
                          className={`text-[14px] tracking-[0.06em] font-bold transition-colors duration-200 uppercase ${
                            active
                              ? "text-[#dfb76c]"
                              : "text-white hover:text-[#dfb76c]"
                          }`}
                        >
                          {item.label}
                        </Link>
                      );
                    })}
                  </nav>

                  <a
                    href="tel:+918059912000"
                    className="inline-flex items-center gap-2 h-9 sm:h-9.5 px-4 sm:px-5 rounded-full bg-[#1c6b34] hover:bg-[#155729] text-white text-xs sm:text-sm font-bold tracking-wide border border-white shadow-sm transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer"
                    title="Call Signature Global Desk"
                  >
                    <svg
                      className="w-3.5 h-3.5 text-[#acd58c]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.12.45 2.33.69 3.48.69a1 1 0 011 1v3.5a1 1 0 01-1 1A19.93 19.93 0 012 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.15.24 2.36.69 3.48a1 1 0 01-.21 1.11l-2.36 2.2z" />
                    </svg>
                    <span>+91 80599 12000</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="flex items-center gap-2 pl-4 text-white hover:text-[#70a83b] transition-colors cursor-pointer group"
                    aria-label="Open navigation menu"
                  >
                    <span className="text-[12px] font-bold tracking-[0.14em] uppercase">
                      MENU
                    </span>
                    <div className="flex flex-col gap-[3.5px] w-5">
                      <span className="w-5 h-[2px] bg-white group-hover:bg-[#70a83b] transition-colors rounded-full" />
                      <span className="w-5 h-[2px] bg-white group-hover:bg-[#70a83b] transition-colors rounded-full" />
                      <span className="w-5 h-[2px] bg-white group-hover:bg-[#70a83b] transition-colors rounded-full" />
                    </div>
                  </button>
                </div>

                <div className="lg:hidden flex items-center gap-2.5">
                  <a
                    href="tel:+918059912000"
                    className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-[#1c6b34] hover:bg-[#155729] border border-white text-white text-[11px] font-bold tracking-wide shadow-xs transition-all duration-300 hover:shadow-md hover:scale-105 cursor-pointer"
                    title="Call Signature Global Desk"
                  >
                    <svg
                      className="w-3 h-3 text-[#acd58c]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.21c1.12.45 2.33.69 3.48.69a1 1 0 011 1v3.5a1 1 0 01-1 1A19.93 19.93 0 012 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.15.24 2.36.69 3.48a1 1 0 01-.21 1.11l-2.36 2.2z" />
                    </svg>
                    <span>80599 12000</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setOpen(true)}
                    className="flex items-center gap-1.5 text-white p-2"
                    aria-label="Open menu"
                  >
                    <span className="text-[11px] font-bold tracking-widest uppercase">
                      MENU
                    </span>
                    <div className="flex flex-col gap-[3px] w-5">
                      <span className="w-5 h-[2px] bg-white rounded-full" />
                      <span className="w-5 h-[2px] bg-white rounded-full" />
                      <span className="w-5 h-[2px] bg-white rounded-full" />
                    </div>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Slide-out Navigation Drawer Component */}
      <NavigationDrawer
        open={open}
        onClose={() => setOpen(false)}
        logoSrc={logoSrc}
        navItems={navItems}
        contactPhone={contactPhone}
        phoneTel={phoneTel}
      />
    </header>
  );
}
