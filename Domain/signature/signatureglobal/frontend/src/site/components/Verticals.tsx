"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { m3mImages } from "@/site/lib/m3m-images";

const verticals = [
  {
    title: "Residential",
    description: "Elegant living spaces designed for modern families.",
    image: m3mImages.verticals.residential,
    href: "/projects",
  },
  {
    title: "Retail",
    description: "Spaces where businesses and customers seamlessly connect.",
    image: m3mImages.verticals.retail,
    href: "/projects",
  },
  {
    title: "Offices",
    description: "Business environments that inspire success and productivity.",
    image: m3mImages.verticals.office,
    href: "/projects",
  },
  {
    title: "Serviced Apartments",
    description: "Comfortable living spaces for modern lifestyles on the go.",
    image: m3mImages.verticals.serviceApartments,
    href: "/projects",
  },
  {
    title: "Leasing",
    description: "Smart leasing options for smart business decisions.",
    image: m3mImages.verticals.leasing,
    href: "/projects",
  },
];

export default function Verticals() {
  const [active, setActive] = useState(0);

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium">
            Crafting Excellence Across Verticals
          </h2>
        </div>

        {/* Desktop / tablet accordion */}
        <div className="hidden md:flex h-[520px] lg:h-[580px] gap-2 lg:gap-3">
          {verticals.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={item.title}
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
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={`object-cover transition-[filter,transform] duration-500 ${
                    isActive ? "grayscale-0 scale-100" : "grayscale scale-105"
                  }`}
                  sizes={isActive ? "45vw" : "15vw"}
                  priority={index === 0}
                />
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
                      className="inline-flex items-center justify-center rounded-full bg-[#39b54a] hover:bg-[#2fa03f] text-white text-xs font-semibold tracking-wide uppercase px-5 py-2.5 transition-colors"
                    >
                      Read More
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile stacked cards */}
        <div className="md:hidden flex flex-col gap-3">
          {verticals.map((item, index) => {
            const isActive = active === index;
            return (
              <div
                key={item.title}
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
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className={`object-cover transition-[filter] duration-400 ${
                    isActive ? "grayscale-0" : "grayscale"
                  }`}
                  sizes="100vw"
                />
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
                        className="inline-flex items-center justify-center rounded-full bg-[#39b54a] hover:bg-[#2fa03f] text-white text-xs font-semibold tracking-wide uppercase px-5 py-2.5 transition-colors"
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
