"use client";

import Image from "next/image";
import Link from "next/link";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";

type FooterLink = { label: string; href: string };
type OfficeRow = { title: string; address: string };

function asLinks(value: unknown): FooterLink[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === "object")
    .map((x) => ({
      label: String(x.label || x.title || x.name || "").trim(),
      href: String(x.href || x.url || "/projects").trim() || "/projects",
    }))
    .filter((x) => x.label);
}

function asOffices(value: unknown): OfficeRow[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((x): x is Record<string, unknown> => Boolean(x) && typeof x === "object")
    .map((x) => ({
      title: String(x.title || "").trim(),
      address: String(x.address || "").trim(),
    }))
    .filter((x) => x.title || x.address);
}

const LEGAL_LINKS = [
  { label: "Decoding Land", href: "/decoding-land" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Contact Us", href: "/contact" },
] as const;

export default function Footer() {
  const theme = useSiteTheme();
  const footerTheme = (theme.footer || {}) as Record<string, unknown>;

  const description =
    (typeof footerTheme.text === "string" && footerTheme.text.trim()) ||
    theme.meta.description ||
    "";
  const logo = (theme.logoUrl || "").trim();
  const isRemoteLogo =
    logo.startsWith("http") || logo.includes("/api/v1/media/file");

  const properties = asLinks(footerTheme.invest ?? footerTheme.invest_with_us);
  const locations = asLinks(footerTheme.locations ?? footerTheme.explore_by_location);
  const offices = asOffices(footerTheme.offices ?? footerTheme.reach_us);

  const email =
    (typeof theme.contact?.email === "string" && theme.contact.email.trim()) || "";
  const phone =
    (typeof theme.contact?.phone === "string" && theme.contact.phone.trim()) || "";
  const phoneTel = phone
    ? phone.startsWith("tel:")
      ? phone
      : `tel:${phone.replace(/\D/g, "")}`
    : "";
  const brandName = theme.name || "Brand";
  const copyright = `© ${new Date().getFullYear()} ${brandName}. All Rights Reserved.`;

  return (
    <footer
      className="relative z-10 text-white"
      style={{ background: theme.colors.primary || undefined }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <Link href="/" className="inline-flex mb-5 items-center">
              {logo ? (
                <Image
                  src={logo}
                  alt={brandName}
                  width={140}
                  height={70}
                  unoptimized={isRemoteLogo}
                  className="h-11 w-auto object-contain"
                />
              ) : (
                <span className="font-serif text-white text-xl font-medium">{brandName}</span>
              )}
            </Link>
            {description ? (
              <p className="text-white/50 text-sm leading-relaxed">{description}</p>
            ) : null}
          </div>

          <div>
            <h4 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-4">
              Invest With Us
            </h4>
            {properties.length ? (
              <ul className="space-y-2">
                {properties.map((item) => (
                  <li key={`${item.href}-${item.label}`}>
                    <Link
                      href={item.href}
                      className="text-white/50 text-sm hover:text-gold-light transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-white/30 text-xs">Add links in Workspace → Home → Footer</p>
            )}
          </div>

          <div>
            <h4 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-4">
              Explore by Location
            </h4>
            {locations.length ? (
              <ul className="space-y-2">
                {locations.map((loc) => (
                  <li key={`${loc.href}-${loc.label}`}>
                    <Link
                      href={loc.href}
                      className="text-white/50 text-sm hover:text-gold-light transition-colors"
                    >
                      {loc.label}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-white/30 text-xs">Add links in Workspace → Home → Footer</p>
            )}
          </div>

          <div>
            <h4 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-4">
              Reach Us
            </h4>
            {offices.length ? (
              <ul className="space-y-4">
                {offices.map((office) => (
                  <li key={`${office.title}-${office.address}`}>
                    {office.title ? (
                      <p className="text-white/70 text-xs font-semibold mb-1">{office.title}</p>
                    ) : null}
                    {office.address ? (
                      <p className="text-white/40 text-xs leading-relaxed">{office.address}</p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-white/30 text-xs">Add offices in Workspace → Home → Footer</p>
            )}
            {phone ? (
              <p className="mt-4 text-white/40 text-xs">
                Phone:{" "}
                <a href={phoneTel} className="hover:text-gold-light transition-colors">
                  {phone}
                </a>
              </p>
            ) : null}
            {email ? (
              <p className="mt-2 text-white/40 text-xs">
                Media:{" "}
                <a
                  href={`mailto:${email}`}
                  className="hover:text-gold-light transition-colors"
                >
                  {email}
                </a>
              </p>
            ) : null}
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-white/30 text-xs">{copyright}</p>
          <div className="flex flex-wrap gap-4">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/40 text-xs hover:text-gold-light transition-colors"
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
