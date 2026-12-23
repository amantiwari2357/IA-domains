"use client";

import Link from "next/link";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";

type JourneyItem = { step: string; time?: string; title: string; description: string };

export default function Journey() {
  const theme = useSiteTheme();
  const { title, body, loading } = useDomainContent("journey");
  const items = asItems<JourneyItem>(body, []).filter((j) => asString(j.title));
  const heading = title || asString(body?.heading, "Property Ownership Made Simple");
  const subtitle = asString(body?.subtitle, "Start Your Journey");
  const ctaLabel = asString(body?.cta_label, "Start Your Journey") || "Start Your Journey";
  const ctaHref = asString(body?.cta_href, "/contact") || "/contact";
  const btnBg = theme.colors.button_bg || theme.colors.accent;
  const btnText = theme.colors.button_text || theme.colors.primary;

  if (loading) return null;
  if (!items.length) return null;

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-3">{heading}</h2>
          <p className="text-muted text-sm">{subtitle}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-px bg-border" />
          {items.map((item, index) => (
            <div key={`${asString(item.step)}-${index}`} className="text-center relative">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cream border-2 border-gold/40 mb-5 relative z-10">
                <span className="font-serif text-gold text-xl font-semibold">
                  {asString(item.step, String(index + 1).padStart(2, "0"))}
                </span>
              </div>
              {item.time ? (
                <p className="text-gold text-xs font-semibold tracking-wider uppercase mb-2">
                  {asString(item.time)}
                </p>
              ) : null}
              <h3 className="font-serif text-lg text-white font-medium mb-2">{asString(item.title)}</h3>
              <p className="text-muted text-sm leading-relaxed px-2">{asString(item.description)}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href={ctaHref}
            className="inline-flex items-center gap-2 px-8 py-3.5 font-semibold text-sm rounded-full transition-opacity hover:opacity-90"
            style={{ background: btnBg, color: btnText }}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
