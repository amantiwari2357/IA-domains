"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import logo from "@assets/elan-logo.png";
import { PUBLIC_PROPERTY_LISTING_DEFAULT_PATH } from "@/lib/property-listing";
import AppInfo from "@/utils/web-meta";

export type NotFoundPageProps = {
  variant?: "public" | "admin";
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  
  embedded?: boolean;
};

export default function NotFoundPage({
  variant: variantProp,
  title,
  description,
  primaryHref: primaryHrefProp,
  primaryLabel: primaryLabelProp,
  secondaryHref: secondaryHrefProp,
  secondaryLabel: secondaryLabelProp,
  embedded = false,
}: NotFoundPageProps) {
  const pathname = usePathname();
  const isAdmin =
    variantProp === "admin" || (!variantProp && pathname?.startsWith("/admin"));

  const headline = title ?? (isAdmin ? "Page not found" : "This page could not be found");
  const body =
    description ??
    (isAdmin
      ? "The admin page you requested does not exist or may have been moved."
      : "The link may be broken, or the page may have been removed. Try searching for a property or return to the homepage.");

  const primaryHref = primaryHrefProp ?? (isAdmin ? "/admin/properties" : "/");
  const primaryLabel =
    primaryLabelProp ?? (isAdmin ? "Back to properties" : "Go to homepage");
  const secondaryHref =
    secondaryHrefProp ??
    (isAdmin ? "/admin/developers" : PUBLIC_PROPERTY_LISTING_DEFAULT_PATH);
  const secondaryLabel =
    secondaryLabelProp ??
    (isAdmin ? "View developers" : "Browse properties");

  const shellClass = embedded
    ? "flex w-full flex-col items-center px-4 pb-10 md:pb-12"
    : "flex min-h-screen flex-col bg-gradient-to-b from-[#F8FAFF] via-white to-[#FFF7F3]";

  return (
    <div className={shellClass}>
      {!embedded ? (
        <header className="border-b border-[#E5E7EB]/80 bg-white/90 px-4 py-3 backdrop-blur-sm">
          <div className="container mx-auto flex max-w-6xl items-center justify-between">
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src={logo}
                alt={AppInfo.name}
                width={120}
                height={48}
                className="h-9 w-auto md:h-10"
                priority
              />
            </Link>
            <Link
              href={isAdmin ? "/admin/properties" : PUBLIC_PROPERTY_LISTING_DEFAULT_PATH}
              className="hidden rounded-lg border border-[#E5E7EB] px-4 py-2 font-poppins text-[13px] font-[500] text-[#1A1F36] transition-colors hover:bg-[#F8FAFC] sm:inline-flex"
            >
              {isAdmin ? "Agent dashboard" : "Browse properties"}
            </Link>
          </div>
        </header>
      ) : null}

      <main
        className={`flex w-full flex-col items-center px-4 pb-10 pt-[clamp(2.5rem,11vh,6.5rem)] md:pb-12 md:pt-[clamp(3rem,13vh,7.5rem)] ${
          embedded ? "min-h-[55vh]" : "min-h-0 flex-1"
        }`}
      >
        <div className="w-full max-w-xl text-center">
          <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center md:h-32 md:w-32">
            <span
              className="absolute inset-0 rounded-full bg-[#E6EFFF]"
              aria-hidden
            />
            <span
              className="absolute -right-1 -top-1 flex h-9 w-9 items-center justify-center rounded-full bg-[#FF6B35] font-poppins text-[11px] font-[700] text-white shadow-md"
              aria-hidden
            >
              404
            </span>
            <span className="relative font-poppins text-[56px] font-[700] leading-none text-[#1A407D] md:text-[64px]">
              404
            </span>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-[0_12px_40px_rgba(15,23,42,0.08)] md:p-10">
            <p className="font-poppins text-[12px] font-[600] uppercase tracking-[0.2em] text-[#FF6B35]">
              Page not found
            </p>
            <h1 className="mt-3 font-poppins text-[22px] font-[600] text-[#1A1F36] md:text-[28px]">
              {headline}
            </h1>
            <p className="mt-3 font-poppins text-[14px] font-[400] leading-relaxed text-[#6B7280] md:text-[15px]">
              {body}
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
              <Link
                href={primaryHref}
                className="inline-flex h-11 items-center justify-center rounded-lg bg-[#1A1F36] px-6 font-poppins text-[14px] font-[600] text-white transition-colors hover:bg-[#2a3f56]"
              >
                {primaryLabel}
              </Link>
              <Link
                href={secondaryHref}
                className="inline-flex h-11 items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-6 font-poppins text-[14px] font-[600] text-[#374151] transition-colors hover:bg-[#F8FAFC]"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>

          <p className="mt-6 font-poppins text-[13px] text-[#9CA3AF]">
            Need help?{" "}
            <a
              href={`tel:${AppInfo.phone.replace(/\s/g, "")}`}
              className="font-[500] text-[#1A407D] hover:underline"
            >
              {AppInfo.phone}
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
