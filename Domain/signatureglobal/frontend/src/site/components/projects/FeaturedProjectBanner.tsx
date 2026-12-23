"use client";

import Image from "next/image";
import Link from "next/link";

export interface FeaturedProjectBannerItem {
  id: string;
  name: string;
  developer?: string;
  city: string;
  locality: string;
  address?: string;
  priceRange?: string;
  image: string;
  typology?: string;
  possession?: string;
}

export interface FeaturedProjectBannerProps {
  project?: FeaturedProjectBannerItem | null;
  className?: string;
}

export default function FeaturedProjectBanner({
  project,
  className = "",
}: FeaturedProjectBannerProps) {
  if (!project) return null;

  const locationText = [project.locality, project.city].filter(Boolean).join(", ") || "Gurugram";

  return (
    <div className={`mb-12 sm:mb-16 select-none ${className}`}>
      <Link
        href={`/${project.id}`}
        className="group block overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 border border-black/5 bg-[#23753b]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left 67%: High-Res Building Image */}
          <div className="lg:col-span-8 relative min-h-[240px] sm:min-h-[300px] md:min-h-[340px] lg:min-h-[380px] xl:min-h-[400px] bg-gray-900 overflow-hidden">
            <Image
              src={project.image}
              alt={project.name}
              fill
              unoptimized
              priority
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              sizes="(max-width: 1024px) 100vw, 68vw"
            />
            {/* Subtle soft vignette on hover */}
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 pointer-events-none" />
          </div>

          {/* Right 33%: Signature Green Info Box */}
          <div className="lg:col-span-4 bg-[#23753b] text-white p-5 sm:p-7 lg:p-8 xl:p-9 flex flex-col justify-center items-start text-left">
            {/* Project Name (Luxury Serif typography matching brand showcase) */}
            <h2 className="text-lg sm:text-xl lg:text-[24px] xl:text-[26px] font-serif font-normal text-white leading-tight mb-2 tracking-normal">
              {project.name}
            </h2>

            {/* Address / Location */}
            <p className="text-white/85 text-xs sm:text-sm font-light mb-3 flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5 shrink-0 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>{project.address || locationText}</span>
            </p>

            {/* Price Range */}
            {project.priceRange && (
              <div className="text-xs sm:text-sm font-extrabold text-white mb-4">
                {project.priceRange}
              </div>
            )}

            {/* Explore Project Button */}
            <div>
              <span className="inline-flex items-center gap-2 px-5 py-2 bg-white text-[#23753b] font-bold text-xs uppercase tracking-wider shadow-sm group-hover:bg-gray-100 group-hover:shadow-md transition-all duration-300">
                <span>Explore Project</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
