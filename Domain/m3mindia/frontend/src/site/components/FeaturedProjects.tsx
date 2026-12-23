"use client";

import Link from "next/link";
import ProjectsListingCard from "@/site/components/project/ProjectsListingCard";
import {
  landingLocation,
  landingPrice,
  useFeaturedLandingProperties,
} from "@/site/services/LandingPage";
import type { LandingPageItem } from "@/site/types/type";

function landingItemToListingCard(item: LandingPageItem) {
  const location = landingLocation(item);

  return {
    slug: item.slug || item.id,
    name: item.title,
    location: location || item.address || item.locality || "",
    city: item.address || item.locality || "",
    image: item.main_image || "",
    tagline: item.description,
    pricePerSqft: landingPrice(item.price_per_sqft),
    featured: Boolean(item.is_featured || item.flagship),
  };
}

export default function FeaturedProjects() {
  const { data: projects = [], isLoading, isError } = useFeaturedLandingProperties();

  return (
    <section id="projects" data-track-section="featured_projects" className="py-14 sm:py-20 lg:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="text-gold text-xs tracking-[0.25em] uppercase mb-3 font-semibold">
              Featured Landmarks
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium">
              Iconic Masterpieces
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 text-sm font-semibold bg-gold-light text-burgundy-dark rounded-full hover:bg-gold transition-colors self-start"
          >
            View all projects →
          </Link>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-80 rounded-2xl border border-white/[0.06] bg-[#15121a] animate-pulse"
              />
            ))}
          </div>
        ) : isError ? (
          <p className="text-red-400 text-sm">Could not load featured landmarks.</p>
        ) : projects.length === 0 ? (
          <p className="text-muted text-sm">No featured landmarks yet.</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6">
            {projects.map((item) => (
              <ProjectsListingCard
                key={item.id}
                project={landingItemToListingCard(item)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
