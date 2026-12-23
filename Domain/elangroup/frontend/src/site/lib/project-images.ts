/** Per-project image folders under /public/images/projects/{slug}/ */

function p(slug: string, file: string) {
  return `/images/projects/${slug}/${file}`;
}

export type ProjectImageSet = {
  cover: string;
  logo?: string;
  hero: string;
  overview: string;
  virtualTour: string;
  /** All project-owned images for pillars / investment / amenity cycling */
  pool: string[];
  amenities: string[];
};

function buildSet(
  slug: string,
  files: {
    cover: string;
    logo?: string;
    hero?: string;
    overview: string;
    virtualTour: string;
    gallery?: string[];
    amenities: string[];
  }
): ProjectImageSet {
  const cover = p(slug, files.cover);
  const hero = p(slug, files.hero ?? files.cover);
  const overview = p(slug, files.overview);
  const virtualTour = p(slug, files.virtualTour);
  const gallery = (files.gallery ?? []).map((f) => p(slug, f));
  const amenities = files.amenities.map((f) => p(slug, f));
  const logo = files.logo ? p(slug, files.logo) : undefined;

  // Unique pool — only this project's folder
  const pool = Array.from(
    new Set([cover, hero, overview, virtualTour, ...gallery, ...amenities])
  );

  return { cover, logo, hero, overview, virtualTour, pool, amenities };
}

export const projectImages: Record<string, ProjectImageSet> = {};

const defaultImageSet: ProjectImageSet = {
  cover: "/elanImage/home/featured/presidential.jpg",
  hero: "/elanImage/home/hero-poster.jpg",
  overview: "/elanImage/home/about-elan.jpg",
  virtualTour: "/elanImage/home/featured/presidential.jpg",
  pool: [
    "/elanImage/home/featured/presidential.jpg",
    "/elanImage/home/hero-poster.jpg",
    "/elanImage/home/about-elan.jpg",
  ],
  amenities: [
    "/elanImage/home/featured/presidential.jpg",
  ],
};

export function getProjectImages(slug: string): ProjectImageSet {
  const set = projectImages[slug];
  if (!set) {
    return defaultImageSet;
  }
  return set;
}
