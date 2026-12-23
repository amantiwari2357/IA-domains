"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";

export default function Verticals() {
  const [active, setActive] = useState(0);
  const theme = useSiteTheme();
  const { title, body, loading } = useDomainContent("verticals");
  const btnBg = theme.colors.button_bg || theme.colors.accent || "#39b54a";
  const btnText = theme.colors.button_text || "#ffffff";
  const verticals = asItems<{
    title: string;
    description: string;
    image?: string;
    href?: string;
  }>(body, [])
    .map((item) => ({
      title: asString(item.title),
      description: asString(item.description),
      image: asString(item.image),
      href: asString(item.href, "/projects") || "/projects",
    }))
    .filter((v) => v.title);
  const heading =
    title || asString(body?.heading, "Crafting Excellence Across Verticals");

  if (loading) return null;
  if (!verticals.length) return null;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium">
            {heading}
          </h2>
        </div>

        <div className="hidden md:flex h-[520px] lg:h-[580px] gap-2 lg:gap-3">
          {verticals.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={`${item.title}-${index}`}
                role="button"
                tabIndex={0}
                onMouseEnter={() => setActive(index)}
                onFocus={() => setActive(index)}
                onClick={() => setActive(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(index);
                  }
                }}
                aria-pressed={isActive}
                className={`relative overflow-hidden rounded-sm text-left cursor-pointer outline-none transition-[flex] duration-500 ease-out ${
                  isActive ? "flex-[3.2]" : "flex-[0.85]"
                }`}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized={item.image.startsWith("http")}
                    className={`object-cover transition-[filter,transform] duration-500 ${
                      isActive ? "grayscale-0 scale-100" : "grayscale scale-105"
                    }`}
                    sizes={isActive ? "45vw" : "15vw"}
                    priority={index === 0}
                  />
                ) : (
                  <div className="absolute inset-0 bg-[#15121a]" />
                )}
                <div
                  className={`absolute inset-0 transition-colors duration-500 ${
                    isActive
                      ? "bg-gradient-to-t from-black/75 via-black/25 to-black/20"
                      : "bg-black/45"
                  }`}
                />

                <div className="absolute inset-0 flex flex-col justify-between p-5 lg:p-6">
                  <h3 className="font-sans text-xs lg:text-sm tracking-[0.18em] uppercase text-white font-semibold">
                    {item.title}
                  </h3>

                  <div
                    className={`transition-all duration-400 ${
                      isActive
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
                  >
                    <p className="font-sans text-sm lg:text-base text-white/95 leading-snug max-w-xs mb-4">
                      {item.description}
                    </p>
                    <Link
                      href={item.href}
                      className="inline-flex items-center justify-center rounded-full text-xs font-semibold tracking-wide uppercase px-5 py-2.5 transition-opacity hover:opacity-90"
                      style={{ background: btnBg, color: btnText }}
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="md:hidden flex flex-col gap-3">
          {verticals.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={`${item.title}-${index}`}
                role="button"
                tabIndex={0}
                onClick={() => setActive(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActive(index);
                  }
                }}
                className={`relative overflow-hidden rounded-sm text-left w-full cursor-pointer outline-none transition-[height] duration-400 ${
                  isActive ? "h-[320px]" : "h-[88px]"
                }`}
              >
                {item.image ? (
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    unoptimized={item.image.startsWith("http")}
                    className={`object-cover transition-[filter] duration-400 ${
                      isActive ? "grayscale-0" : "grayscale"
                    }`}
                    sizes="100vw"
                  />
                ) : (
                  <div className="absolute inset-0 bg-[#15121a]" />
                )}
                <div
                  className={`absolute inset-0 ${
                    isActive
                      ? "bg-gradient-to-t from-black/75 via-black/30 to-black/20"
                      : "bg-black/50"
                  }`}
                />
                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <h3 className="font-sans text-xs tracking-[0.18em] uppercase text-white font-semibold">
                    {item.title}
                  </h3>
                  {isActive && (
                    <div>
                      <p className="font-sans text-sm text-white/95 leading-snug mb-3 max-w-sm">
                        {item.description}
                      </p>
                      <Link
                        href={item.href}
                        className="inline-flex items-center justify-center rounded-full text-xs font-semibold tracking-wide uppercase px-5 py-2.5 transition-opacity hover:opacity-90"
                        style={{ background: btnBg, color: btnText }}
                      >
                        Read More
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
