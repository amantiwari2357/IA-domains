"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { asString, useDomainContent } from "@/site/hooks/useDomainContent";
import { API_BASE_URL, API_VERSION, DOMAIN_SLUG } from "@/site/api/env";

type DomainProject = {
  id: number;
  name?: string;
  slug?: string;
  city_name?: string;
  main_image?: string | null;
  description?: string | null;
};

function apiOrigin() {
  const base = (API_BASE_URL || "http://localhost:8000").replace(/\/+$/, "");
  return base.replace(/\/api$/i, "");
}

export default function FlagshipLandmarks() {
  const theme = useSiteTheme();
  const { title, body } = useDomainContent("flagship");
  const accent = theme.colors.accent || "#E8C547";
  const trackRef = useRef<HTMLDivElement>(null);
  const [flagship, setFlagship] = useState<DomainProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const heading =
    title || asString(body?.heading, "Our Flagship Landmarks") || "Our Flagship Landmarks";
  const subtitle = asString(
    body?.subtitle,
    `Each project is a testament to ${theme.name || "our"} promise to deliver premium developments across residential, retail, and commercial verticals.`,
  );

  useEffect(() => {
    let cancelled = false;
    const url = `${apiOrigin()}/api/${API_VERSION}/public/domains/${DOMAIN_SLUG}/projects/`;
    fetch(url, { headers: { Accept: "application/json" } })
      .then(async (res) => {
        if (!res.ok) throw new Error("fail");
        return res.json();
      })
      .then((data) => {
        if (cancelled) return;
        const featured: number[] = data.featured_project_ids || [];
        const results: DomainProject[] = Array.isArray(data.results) ? data.results : [];
        const featuredSet = new Set(featured);
        const ordered =
          featured.length > 0
            ? results.filter((p) => featuredSet.has(p.id))
            : results;
        setFlagship(ordered.slice(0, 8));
      })
      .catch(() => {
        if (!cancelled) setError(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el || flagship.length <= 1) return;

    const id = window.setInterval(() => {
      const card = el.querySelector<HTMLElement>("a");
      const step = card ? card.offsetWidth + 20 : 300;
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft + step >= maxScroll - 8) {
        el.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        el.scrollBy({ left: step, behavior: "smooth" });
      }
    }, 4000);

    return () => window.clearInterval(id);
  }, [flagship.length]);

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-3">{heading}</h2>
          {subtitle ? (
            <p className="text-muted text-sm leading-relaxed">{subtitle}</p>
          ) : null}
        </div>

        {loading ? (
          <p className="text-muted text-sm text-center">Loading landmarks...</p>
        ) : error ? (
          <p className="text-red-400 text-sm text-center">Could not load landmarks.</p>
        ) : flagship.length === 0 ? (
          <p className="text-muted text-sm text-center">
            No flagship landmarks yet. Set featured projects in Workspace → Domain → Projects.
          </p>
        ) : (
          <div ref={trackRef} className="flex gap-5 overflow-x-auto scrollbar-hide pb-4">
            {flagship.map((item) => {
              const image = item.main_image?.trim() ?? "";
              const location = item.city_name || "";
              const href = `/projects/${item.slug || item.id}`;
              return (
                <Link
                  key={item.id}
                  href={href}
                  className="flex-shrink-0 w-[min(80vw,20rem)] sm:w-80 group"
                >
                  <div className="relative h-52 rounded-2xl overflow-hidden mb-4 bg-[#0d0d12]">
                    {image ? (
                      <Image
                        src={image}
                        alt={item.name || "Project"}
                        fill
                        unoptimized={image.startsWith("http")}
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="320px"
                      />
                    ) : null}
                    <div className="absolute inset-0 bg-gradient-to-t from-burgundy-dark/70 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4">
                      {location ? (
                        <p className="text-white/70 text-xs mb-1">{location}</p>
                      ) : null}
                      <h3
                        className="font-serif text-lg text-white font-medium group-hover:opacity-90 transition-opacity"
                        style={{ ["--accent" as string]: accent }}
                      >
                        {item.name || "Project"}
                      </h3>
                    </div>
                  </div>
                  <p className="text-muted text-sm leading-relaxed px-1 group-hover:text-gold-light transition-colors line-clamp-2">
                    {item.description || ""}
                  </p>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
