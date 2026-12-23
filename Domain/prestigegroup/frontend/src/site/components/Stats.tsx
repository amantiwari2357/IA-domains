"use client";

import { CountUpValue, useCountUpOnView } from "@/site/components/CountUp";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";

type StatItem = { value: string; label: string; suffix?: string };

export default function Stats() {
  const { ref, active } = useCountUpOnView();
  const theme = useSiteTheme();
  const { body, loading } = useDomainContent("stats");
  const stats = asItems<StatItem>(body, []).filter(
    (s) => asString(s.value) || asString(s.label),
  );

  if (loading) return null;
  if (!stats.length) return null;

  return (
    <section
      ref={ref}
      className="relative py-10 sm:py-12 lg:py-14 rounded-t-3xl shadow-[0_-24px_60px_rgba(0,0,0,0.35)]"
      style={{ background: theme.colors.primary || undefined }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-8 sm:gap-y-10 lg:gap-y-0">
          {stats.map((stat, index) => (
            <div
              key={`${asString(stat.label)}-${index}`}
              className={`text-center lg:text-left px-2 sm:px-3 lg:px-6 ${
                index > 0 ? "lg:border-l lg:border-white/15" : ""
              } ${index === stats.length - 1 ? "col-span-2 sm:col-span-1 lg:col-span-1" : ""}`}
            >
              <CountUpValue
                value={asString(stat.value)}
                suffix={asString(stat.suffix) || undefined}
                active={active}
                align="start"
                className="font-sans font-normal text-2xl sm:text-4xl lg:text-[2.75rem] text-gold-light"
                suffixClassName="font-sans font-normal text-xl lg:text-2xl text-gold-light/80"
              />
              <p className="font-sans font-normal text-white/55 text-sm leading-snug">
                {asString(stat.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
