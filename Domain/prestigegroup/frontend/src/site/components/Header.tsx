"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import DesktopSignupButton from "@/components/common/DesktopSignupButton";
import { siteContact } from "@/site/lib/site-contact";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";

function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function PhoneLink({
  phone,
  phoneTel,
  className = "",
}: {
  phone: string;
  phoneTel: string;
  className?: string;
}) {
  return (
    <a
      href={phoneTel}
      className={`items-center gap-2.5 text-[13px] font-normal tracking-[0.02em] text-white/90 hover:opacity-90 transition-colors ${className}`}
      style={{ ["--tw-text-opacity" as string]: 1 }}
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
      {phone}
    </a>
  );
}

export default function Header({
  showAdminLogin = false,
}: {
  showAdminLogin?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const theme = useSiteTheme();
  const accent = theme.colors.accent || "#E8C547";
  const navLinks =
    theme.navLinks?.length > 0
      ? theme.navLinks
      : [
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: "About Us", href: "/about" },
          { label: "Contact", href: "/contact" },
        ];
  const contactPhone =
    (typeof theme.contact?.phone === "string" && theme.contact.phone) || siteContact.phone;
  const phoneTel = contactPhone.startsWith("tel:")
    ? contactPhone
    : `tel:${contactPhone.replace(/\D/g, "")}`;
  const logoSrc = theme.logoUrl?.trim() || "";
  // Media proxy URLs include ?key=… — skip next/image optimizer for those.
  const logoRemote =
    logoSrc.startsWith("http") || logoSrc.includes("/api/v1/media/file");
  const ctaLabel =
    (typeof theme.contact?.cta_label === "string" && theme.contact.cta_label.trim()) ||
    "Enquire Now";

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

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md font-euclid"
      style={{ background: `${theme.colors.primary || "#0C0612"}f2` }}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-[1fr_auto] lg:grid-cols-[1fr_auto_1fr] items-center h-16 lg:h-[72px] gap-4">
          <div className="flex items-center min-w-0">
            <Link href="/" className="relative flex items-center shrink-0 min-w-0">
              {logoSrc && logoSrc.trim() !== "" ? (
                <Image
                  src={logoSrc}
                  alt={theme.name || "Brand"}
                  width={140}
                  height={70}
                  unoptimized={logoRemote}
                  className="h-8 sm:h-10 lg:h-11 w-auto object-contain"
                  priority
                />
              ) : (
                <span className="font-serif text-white text-lg sm:text-xl font-medium truncate max-w-[10rem] sm:max-w-none">
                  {theme.name || "Brand"}
                </span>
              )}
            </Link>
            <span className="hidden lg:block mx-4 lg:mx-5 h-8 w-px bg-white/25" aria-hidden />
            <PhoneLink phone={contactPhone} phoneTel={phoneTel} className="hidden lg:inline-flex" />
          </div>

          <nav className="hidden lg:flex items-center gap-10 xl:gap-12">
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  className="relative text-[14px] font-normal tracking-[0.04em] pb-1.5 transition-colors text-white/90"
                  style={active ? { color: accent } : undefined}
                >
                  {link.label}
                  {active ? (
                    <span
                      className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full"
                      style={{ background: accent }}
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center justify-end gap-3">
            {showAdminLogin ? (
              <DesktopSignupButton loginType="agent" variant="dark" />
            ) : null}
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-[13px] font-medium tracking-[0.02em] rounded-full transition-colors"
              style={{
                background: theme.colors.button_bg || accent,
                color: theme.colors.button_text || "#1a1408",
              }}
            >
              {ctaLabel}
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="lg:hidden justify-self-end flex items-center gap-2">
            {showAdminLogin ? (
              <DesktopSignupButton loginType="agent" variant="dark" />
            ) : null}
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="text-white p-2"
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {open ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {open ? (
          <nav className="lg:hidden max-h-[min(70dvh,calc(100dvh-4rem))] overflow-y-auto overscroll-contain pb-5 border-t border-white/10 pt-3">
            <PhoneLink phone={contactPhone} phoneTel={phoneTel} className="inline-flex mb-3 py-2" />
            {navLinks.map((link) => {
              const active = isActivePath(pathname, link.href);
              return (
                <Link
                  key={`${link.label}-${link.href}`}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-[14px] font-normal tracking-[0.04em] text-white/80"
                  style={active ? { color: accent } : undefined}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 mb-2 inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-[13px] font-medium tracking-[0.02em] rounded-full"
              style={{
                background: theme.colors.button_bg || accent,
                color: theme.colors.button_text || "#1a1408",
              }}
            >
              {ctaLabel}
              <span aria-hidden>→</span>
            </Link>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
