"use client";

import { siteData } from "@/site/lib/site-data";
import { CountUpValue, useCountUpOnView } from "@/site/components/CountUp";

export default function Stats() {
  const { ref, active } = useCountUpOnView();

  return (
    <section
      ref={ref}
      className="relative bg-burgundy py-10 sm:py-12 lg:py-14 rounded-t-3xl shadow-[0_-24px_60px_rgba(0,0,0,0.35)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 sm:gap-y-10 lg:gap-y-0">
          {siteData.stats.map((stat, index) => {
            return (
              <div
                key={stat.label}
                className={`text-center lg:text-left px-2 sm:px-3 lg:px-6 ${
                  index > 0 ? "lg:border-l lg:border-white/15" : ""
                } ${index === siteData.stats.length - 1 ? "col-span-2 sm:col-span-1 lg:col-span-1" : ""}`}
              >
                <CountUpValue
                  value={stat.value}
                  suffix={
                    "suffix" in stat && typeof stat.suffix === "string"
                      ? stat.suffix
                      : undefined
                  }
                  active={active}
                  align="start"
                  className="font-sans font-normal text-2xl sm:text-4xl lg:text-[2.75rem] text-gold-light"
                  suffixClassName="font-sans font-normal text-xl lg:text-2xl text-gold-light/80"
                />
                <p className="font-sans font-normal text-white/55 text-sm leading-snug">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
