"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { openEnquiryModal } from "@/site/components/AutoEnquiryModal";
import M3MSideMenu from "@/site/components/M3MSideMenu";
import { m3mImages } from "@/site/lib/m3m-images";
import { siteContact } from "@/site/lib/site-contact";
import {
  PROJECT_TYPES_DATA,
  getAvailableSubtypesForType,
} from "@/site/lib/project-filters";
import { projects as staticProjects } from "@/site/lib/projects";
import { usePropertyLists } from "@/site/services/PropertyLists";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function PhoneLink({ className = "" }: { className?: string }) {
  return (
    <a
      href={siteContact.phoneTel}
      className={`items-center gap-2.5 text-[13px] font-normal tracking-[0.02em] text-white/90 hover:text-[#E8C547] transition-colors ${className}`}
    >
      <span className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full border border-white/45">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
          />
        </svg>
      </span>
      {siteContact.phone}
    </a>
  );
}

export default function Header() {
  const [sideMenuOpen, setSideMenuOpen] = useState(false);
  const pathname = usePathname();
  const { data } = usePropertyLists({ page_size: 100 });

  const projectNavCategories = useMemo(() => {
    const source = data?.data && data.data.length > 0 ? data.data : staticProjects;
    return PROJECT_TYPES_DATA.map((cat) => {
      const available = getAvailableSubtypesForType(source, cat.key);
      return {
        type: cat.label,
        href: `/projects?type=${cat.key}`,
        tag: cat.badge,
        totalCount: available.find((s) => s.key === "all")?.count ?? 0,
        subtypes: available
          .filter((sub) => sub.key !== "all")
          .map((sub) => ({
            label: sub.label,
            count: sub.count,
            href: `/projects?type=${cat.key}&subtype=${sub.key}`,
          })),
      };
    });
  }, [data]);

  useEffect(() => {
    setSideMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0C0612]/95 backdrop-blur-md font-euclid border-b border-white/10">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center h-16 lg:h-[72px] gap-4">
            <div className="flex items-center min-w-0">
              <Link href="/" className="relative flex items-center shrink-0">
                <Image
                  src={m3mImages.assets.logo}
                  alt="M3M India"
                  width={140}
                  height={70}
                  className="h-8 sm:h-10 lg:h-11 w-auto object-contain"
                  priority
                />
              </Link>
              <span className="hidden lg:block mx-4 lg:mx-5 h-8 w-px bg-white/25" aria-hidden />
              <PhoneLink className="hidden lg:inline-flex" />
            </div>

            <nav className="hidden lg:flex items-center gap-10 xl:gap-12">
              {navLinks.map((link) => {
                const active = isActivePath(pathname, link.href);

                if (link.label === "Projects") {
                  return (
                    <div key={link.label} className="relative group py-2">
                      <Link
                        href={link.href}
                        className={`relative inline-flex items-center gap-1.5 text-[14px] font-normal tracking-[0.04em] pb-1.5 transition-colors ${
                          active
                            ? "text-[#E8C547]"
                            : "text-white/90 hover:text-[#E8C547]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <svg
                          className="w-3 h-3 transition-transform duration-200 group-hover:rotate-180 opacity-70"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                        </svg>
                        {active ? (
                          <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E8C547] rounded-full" />
                        ) : null}
                      </Link>

                      {/* Dropdown menu on hover with 2 Project Types (Residential & Commercial) & active Subtypes */}
                      <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[580px] opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all duration-300 z-50">
                        <div className="rounded-2xl bg-[#0C0612]/98 backdrop-blur-xl border border-[#E8C547]/30 p-5 shadow-2xl shadow-black/90">
                          {/* 2 Columns for Residential & Commercial */}
                          <div className="grid grid-cols-2 gap-5">
                            {projectNavCategories.map((cat) => (
                              <div
                                key={cat.type}
                                className="rounded-xl p-4 bg-gradient-to-b from-white/[0.05] to-white/[0.02] border border-white/10 hover:border-[#E8C547]/40 hover:shadow-lg hover:shadow-[#E8C547]/10 transition-all flex flex-col justify-between"
                              >
                                <div>
                                  <Link
                                    href={cat.href}
                                    className="flex items-center justify-between group/title pb-3 mb-3 border-b border-white/10"
                                  >
                                    <span className="font-semibold text-sm text-white group-hover/title:text-[#E8C547] transition-colors">
                                      {cat.type}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#E8C547] bg-[#E8C547]/15 px-2 py-1 rounded-full">
                                      {cat.tag}
                                    </span>
                                  </Link>

                                  {/* Dynamic Subtypes Links (only existing ones) */}
                                  <div className="space-y-1.5">
                                    {cat.subtypes.map((sub) => (
                                      <Link
                                        key={sub.href}
                                        href={sub.href}
                                        className="flex items-center justify-between gap-2 py-1.5 px-2.5 rounded-lg text-xs text-white/70 hover:text-white hover:bg-[#E8C547]/10 transition-all"
                                      >
                                        <span className="flex items-center gap-2">
                                          <span className="h-1.5 w-1.5 rounded-full bg-[#E8C547]/60" />
                                          <span>{sub.label}</span>
                                        </span>
                                        <span className="text-[10px] text-white/40 tabular-nums">
                                          {sub.count}
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>

                                <Link
                                  href={cat.href}
                                  className="mt-4 pt-3 border-t border-white/5 text-[11px] font-medium text-[#E8C547] hover:text-white hover:bg-[#E8C547]/10 rounded-lg px-2.5 py-1.5 transition-all flex items-center justify-center gap-1"
                                >
                                  <span>View All {cat.type} ({cat.totalCount})</span>
                                  <span aria-hidden>→</span>
                                </Link>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={`relative text-[14px] font-normal tracking-[0.04em] pb-1.5 transition-colors ${
                      active
                        ? "text-[#E8C547]"
                        : "text-white/90 hover:text-[#E8C547]"
                    }`}
                  >
                    {link.label}
                    {active ? (
                      <span className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#E8C547] rounded-full" />
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="hidden lg:flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-[13px] font-medium tracking-[0.02em] bg-[#E8C547] text-[#1a1408] rounded-full hover:bg-[#f0d06a] transition-colors"
              >
                Enquire Now
                <span aria-hidden>→</span>
              </button>

              <button
                type="button"
                onClick={() => setSideMenuOpen(true)}
                className="flex items-center justify-center h-10 w-10 rounded-full border border-white/20 text-white/90 hover:text-[#E8C547] hover:border-[#E8C547] hover:bg-white/5 transition-all p-2.5 focus:outline-none"
                aria-label="Open side menu"
                title="Menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-5 h-5 fill-current">
                  <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z"/>
                </svg>
              </button>
            </div>

            <div className="lg:hidden justify-self-end flex items-center gap-2">
              <button
                type="button"
                onClick={() => openEnquiryModal()}
                className="inline-flex items-center px-3.5 py-1.5 text-xs font-medium tracking-[0.02em] bg-[#E8C547] text-[#1a1408] rounded-full hover:bg-[#f0d06a] transition-colors"
              >
                Enquire
              </button>

              <button
                type="button"
                onClick={() => setSideMenuOpen(true)}
                className="flex items-center justify-center h-9 w-9 rounded-full border border-white/20 text-white/90 hover:text-[#E8C547] hover:border-[#E8C547] hover:bg-white/5 transition-all p-2 focus:outline-none"
                aria-label="Open side menu"
                title="Menu"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640" className="w-4 h-4 fill-current">
                  <path d="M96 160C96 142.3 110.3 128 128 128L512 128C529.7 128 544 142.3 544 160C544 177.7 529.7 192 512 192L128 192C110.3 192 96 177.7 96 160zM96 320C96 302.3 110.3 288 128 288L512 288C529.7 288 544 302.3 544 320C544 337.7 529.7 352 512 352L128 352C110.3 352 96 337.7 96 320zM544 480C544 497.7 529.7 512 512 512L128 512C110.3 512 96 497.7 96 480C96 462.3 110.3 448 128 448L512 448C529.7 448 544 462.3 544 480z"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Slide-over Drawer */}
      <M3MSideMenu
        isOpen={sideMenuOpen}
        onClose={() => setSideMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
