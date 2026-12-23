"use client";

import Image from "next/image";
import Link from "next/link";
import { siteData } from "@/site/lib/site-data";
import { useExploreByLocation, useFooter } from "@/site/services/Footer";

const ELAN_LOGO = "/elanImage/image.png";

const FALLBACK_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "#" },
  { label: "Contact Us", href: "/contact" },
] as const;

export default function Footer() {
  const { data } = useFooter();
  const { data: locationLinks } = useExploreByLocation();

  const description =
    data?.brand_description ||
    "Elan Group redefines luxury in real estate with exclusive residential, commercial & hospitality projects across Gurugram and Delhi NCR.";
  const logo = ELAN_LOGO;
  const isRemoteLogo = logo.startsWith("http");
  const ELAN_FALLBACK_PROJECTS = [
    { label: "Elan The Presidential", href: "/projects/elan-the-presidential" },
    { label: "Elan The Emperor", href: "/projects/elan-the-emperor" },
    { label: "Elan Imperial", href: "/projects/elan-imperial" },
    { label: "Elan Miracle", href: "/projects/elan-miracle" },
    { label: "Elan Epic", href: "/projects/elan-epic" },
    { label: "Elan Paradise", href: "/projects/elan-paradise" },
    { label: "Elan Empire", href: "/projects/elan-empire" },
    { label: "Elan Mercado", href: "/projects/elan-mercado" },
    { label: "Elan Town Centre", href: "/projects/elan-town-centre" },
    { label: "Elan The Mark", href: "/projects/elan-the-mark-sector-106-gurugram" },
    { label: "Elan The Statement", href: "/projects/elan-the-statement" },
  ];

  // Strictly filter to ensure ONLY Elan projects appear under 'Invest With Us' on elangroup.properties
  const rawInvestLinks = data?.investLinks?.length ? data.investLinks : [];
  const elanInvestLinks = rawInvestLinks.filter((item) => {
    const label = (item.label || "").trim().toLowerCase();
    const href = (item.href || "").trim().toLowerCase();
    if (
      label.includes("whiteland") ||
      href.includes("whiteland") ||
      label.includes("primeland") ||
      href.includes("primeland")
    ) {
      return false;
    }
    return (
      label.startsWith("elan ") ||
      label === "elan" ||
      href.includes("/elan-") ||
      href.includes("/elan/")
    );
  });

  const properties =
    elanInvestLinks.length > 0
      ? elanInvestLinks
      : ELAN_FALLBACK_PROJECTS.map((item, idx) => ({
          id: `elan-prop-${idx}`,
          label: item.label,
          href: item.href,
        }));
  const locations = locationLinks?.length
    ? locationLinks
    : siteData.footerLocations.map((loc) => ({
        id: loc,
        label: loc,
        href: "/projects",
      }));
  const offices = (data?.reachUsItems?.length ? data.reachUsItems : siteData.offices).filter(
    (office) =>
      !office.title?.toLowerCase().includes("investorsavenue") &&
      !office.address?.toLowerCase().includes("investorsavenue")
  );
  const email =
    data?.media_email && !data.media_email.includes("investorsavenue")
      ? data.media_email
      : "info@elanlimited.com";
  const links = [...FALLBACK_LINKS];
  const copyright =
    data?.copyright_text ||
    `© ${new Date().getFullYear()} Elan Group. All Rights Reserved.`;

  return (
    <footer className="relative z-10 bg-burgundy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <Link href="/" className="inline-flex mb-5">
              <Image
                src={logo}
                alt="Elan"
                width={140}
                height={70}
                unoptimized={isRemoteLogo}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-white/50 text-sm leading-relaxed">{description}</p>
          </div>

          <div>
            <h4 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-4">
              Invest With Us
            </h4>
            <ul className="space-y-2">
              {properties.map((item) => (
                <li key={item.id ?? `${item.href}-${item.label}`}>
                  <Link
                    href={item.href}
                    className="text-white/50 text-sm hover:text-gold-light transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-4">
              Explore by Location
            </h4>
            <ul className="space-y-2">
              {locations.map((loc) => (
                <li key={loc.id ?? loc.label}>
                  <Link
                    href={loc.href}
                    className="text-white/50 text-sm hover:text-gold-light transition-colors"
                  >
                    {loc.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-4">
              Reach Us
            </h4>
            <ul className="space-y-4">
              {offices.map((office, index) => (
                <li
                  key={
                    "id" in office && typeof office.id === "string"
                      ? office.id
                      : `${office.title}-${index}`
                  }
                >
                  <p className="text-white/70 text-xs font-semibold mb-1">
                    {office.title}
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed">
                    {office.address}
                  </p>
                </li>
              ))}
            </ul>
            {email ? (
              <p className="mt-4 text-white/40 text-xs">
                Email:{" "}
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
            {links.map((link) => (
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
