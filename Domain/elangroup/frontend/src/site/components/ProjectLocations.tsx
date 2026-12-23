"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { homeData } from "@/site/lib/home-data";

/** Convert Elan right-% anchors to left-% so every pin uses one coordinate system */
function pinStyle(item: {
  top: string;
  left?: string;
  right?: string;
}): CSSProperties {
  const top = item.top;
  if (item.left) {
    return { top, left: item.left };
  }
  const rightNum = Number.parseFloat(item.right ?? "0");
  return { top, left: `${100 - rightNum}%` };
}

export default function ProjectLocations() {
  const { locations } = homeData;
  const [active, setActive] = useState(0);
  const current = locations.items[active]!;

  function selectProject(index: number) {
    setActive(index);
  }

  return (
    <section className="pt-16 lg:pt-24 pb-20 lg:pb-28 bg-[#fefaf2] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-6 lg:mb-2 relative z-10">
        <p className="text-[#ac8336] text-xs tracking-[0.25em] uppercase mb-3 font-semibold">
          {locations.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1b1b1b] font-medium">
          {locations.title}
        </h2>
      </div>

      <div className="relative w-full max-w-[1920px] mx-auto lg:-mt-8">
        <div className="relative w-full">
          {/* Native img — no Next wrapper stealing clicks */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={locations.map}
            alt="Elan project locations map"
            className="block w-full h-auto select-none pointer-events-none"
            draggable={false}
          />

          {/* Clickable project logos on top of map (Elan style) */}
          {locations.items.map((item, i) => {
            const isActive = active === i;
            return (
              <button
                key={item.name}
                type="button"
                onClick={() => selectProject(i)}
                aria-label={item.name}
                aria-pressed={isActive}
                className={`absolute z-20 -translate-x-1/2 cursor-pointer rounded-full transition-transform duration-300 ${
                  isActive ? "z-30 scale-110" : "hover:scale-105"
                }`}
                style={{
                  ...pinStyle(item),
                  width: "clamp(40px, 11vw, 105px)",
                  height: "clamp(40px, 11vw, 105px)",
                }}
              >
                <span
                  className={`relative block h-full w-full overflow-hidden rounded-full bg-white shadow-md transition-shadow ${
                    isActive
                      ? "ring-2 ring-[#ac8336] ring-offset-2 shadow-[0_0_20px_rgba(172,131,54,0.45)]"
                      : "ring-1 ring-black/10"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    className="object-contain p-1 pointer-events-none"
                    sizes="105px"
                  />
                </span>
              </button>
            );
          })}

          {/* Floating card — sibling, not full-bleed overlay */}
          <aside
            key={current.name}
            className="absolute z-40 left-1/2 -translate-x-1/2 bottom-3 w-[min(307px,88%)] sm:bottom-6 lg:bottom-auto lg:top-1/2 lg:left-auto lg:right-[4%] lg:translate-x-0 lg:-translate-y-1/2"
          >
            <div className="bg-white rounded-2xl shadow-[rgba(0,0,0,0.12)_-4px_9px_25px_-6px] px-6 py-5 sm:px-8 sm:py-6 text-center">
              <div className="relative w-[72px] h-[72px] sm:w-[100px] sm:h-[100px] mx-auto mb-3 sm:mb-4">
                <Image
                  src={current.image}
                  alt={current.name}
                  fill
                  className="object-contain"
                  sizes="100px"
                />
              </div>
              <h3 className="font-serif text-2xl sm:text-[2rem] leading-tight text-[#1b1b1b] mb-2">
                {current.name}
              </h3>
              <p className="text-[#737373] text-sm uppercase tracking-wide mb-5">
                {current.address}
              </p>
              <div className="flex flex-col gap-2.5">
                <Link
                  href={current.href}
                  className="block w-full rounded-full bg-[#1b1b1b] text-white text-[11px] sm:text-[13px] tracking-[0.2em] uppercase py-3.5 hover:bg-[#333] transition-colors"
                >
                  {current.cta}
                </Link>
                <a
                  href={current.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full rounded-full border border-[#1b1b1b] text-[#1b1b1b] text-[11px] sm:text-[13px] tracking-[0.2em] uppercase py-3.5 hover:bg-[#1b1b1b] hover:text-white transition-colors"
                >
                  Locate Us
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Always-visible project strip (desktop + mobile) so selection always works */}
        <div className="mt-8 px-4 sm:px-6 lg:px-10">
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {locations.items.map((item, i) => (
              <button
                key={item.name}
                type="button"
                onClick={() => selectProject(i)}
                className={`flex items-center gap-2 rounded-full border bg-white px-3 py-2 text-left transition-all ${
                  active === i
                    ? "border-[#ac8336] shadow-[0_0_0_2px_rgba(172,131,54,0.25)]"
                    : "border-black/10 hover:border-[#ac8336]/50"
                }`}
              >
                <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-full bg-[#f5f0e8]">
                  <Image src={item.image} alt="" fill className="object-contain p-1" />
                </span>
                <span className="pr-1 text-xs font-medium text-[#1b1b1b] max-w-[110px] leading-tight">
                  {item.name}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
