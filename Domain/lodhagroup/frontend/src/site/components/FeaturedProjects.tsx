"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import ProjectsListingCard from "@/site/components/project/ProjectsListingCard";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { API_BASE_URL, API_VERSION, DOMAIN_SLUG } from "@/site/api/env";

type DomainProject = {
  id: number;
  name?: string;
  slug?: string;
  city_name?: string;
  main_image?: string | null;
  description?: string | null;
  domain_theme?: Record<string, unknown> | null;
};

function apiOrigin() {
  const base = (API_BASE_URL || "http://localhost:8000").replace(/\/+$/, "");
  return base.replace(/\/api$/i, "");
}

export default function FeaturedProjects() {
  const theme = useSiteTheme();
  const accent = theme.colors.accent || "#E8C547";
  const [projects, setProjects] = useState<DomainProject[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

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
        const ordered = [...results].sort((a, b) => {
          const af = featuredSet.has(a.id) ? 0 : 1;
          const bf = featuredSet.has(b.id) ? 0 : 1;
          return af - bf || a.id - b.id;
        });
        setProjects(
          (featured.length ? ordered.filter((p) => featuredSet.has(p.id)) : ordered).slice(0, 6),
        );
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

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p
              className="text-xs tracking-[0.25em] uppercase mb-3 font-semibold"
              style={{ color: accent }}
            >
              Featured Landmarks
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium">
              {theme.name || "Iconic Masterpieces"}
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 text-sm font-semibold rounded-full transition-colors self-start"
            style={{
              background: theme.colors.button_bg || accent,
              color: theme.colors.button_text || "#1a1408",
            }}
          >
            View all projects →
          </Link>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl border border-white/[0.06] bg-[#15121a] animate-pulse"
              />
            ))}
          </div>
        ) : error ? (
          <p className="text-red-400 text-sm">Could not load featured projects.</p>
        ) : projects.length === 0 ? (
          <p className="text-muted text-sm">
            No featured projects yet. Set featured order in Workspace → Domain → Projects.
          </p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {projects.map((item) => (
              <ProjectsListingCard
                key={item.id}
                project={{
                  slug: item.slug || String(item.id),
                  name: item.name || "Project",
                  location: item.city_name || "",
                  city: item.city_name || "",
                  image: item.main_image || "",
                  tagline:
                    (typeof item.domain_theme?.cta_label === "string" &&
                      item.domain_theme.cta_label) ||
                    item.description ||
                    "",
                  featured: true,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
