"use client";

import Image from "next/image";
import Link from "next/link";
import { siteData } from "@/site/lib/site-data";
import { m3mImages } from "@/site/lib/m3m-images";
import { siteContact } from "@/site/lib/site-contact";
import { useExploreByLocation, useFooter } from "@/site/services/Footer";

const FALLBACK_LINKS = [
  { label: "Decoding Land", href: "/decoding-land" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Disclaimer", href: "#" },
  { label: "Contact Us", href: "/contact" },
] as const;

export default function Footer() {
  const { data } = useFooter();
  const { data: locationLinks } = useExploreByLocation();

  const description =
    data?.brand_description ||
    "One of the fastest growing real estate conglomerates, M3M has customer delight at the very core of its vision.";
  const logo = data?.logo || m3mImages.assets.footerLogo;
  const isRemoteLogo = logo.startsWith("http");
  const properties = data?.investLinks?.length
    ? data.investLinks
    : siteData.footerProjects.map((name) => ({
        id: name,
        label: name,
        href: "/projects",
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
      : "media@m3mindia.com";
  const links = [...FALLBACK_LINKS];
  const copyright =
    data?.copyright_text ||
    `© ${new Date().getFullYear()} M3M India Pvt. Ltd. All Rights Reserved.`;

  return (
    <footer className="relative z-10 bg-burgundy-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <Link href="/" className="inline-flex mb-5">
              <Image
                src={logo}
                alt="M3M India"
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
              {offices.map((office) => (
                <li key={"id" in office ? String((office as { id?: unknown }).id ?? office.title) : office.title}>
                  <p className="text-white/70 text-xs font-semibold mb-1">
                    {office.title}
                  </p>
                  <p className="text-white/40 text-xs leading-relaxed">
                    {office.address}
                  </p>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-white/40 text-xs">
              Phone:{" "}
              <a
                href={siteContact.phoneTel}
                className="hover:text-gold-light transition-colors"
              >
                {siteContact.phone}
              </a>
            </p>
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
