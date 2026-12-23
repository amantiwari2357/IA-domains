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

export const projectImages: Record<string, ProjectImageSet> = {
  "m3m-jewel": buildSet("m3m-jewel", {
    cover: "cover.jpg",
    logo: "logo.png",
    hero: "hero.jpg",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-1.webp", "gallery-cover.jpg"],
    amenities: ["amenity-1.webp", "amenity-2.webp"],
  }),
  "m3m-mansion": buildSet("m3m-mansion", {
    cover: "cover.webp",
    logo: "logo.png",
    hero: "hero.webp",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-1.webp", "gallery-cover.webp"],
    amenities: ["amenity-1.webp", "amenity-2.webp"],
  }),
  "m3m-altitude": buildSet("m3m-altitude", {
    cover: "cover.webp",
    logo: "logo.png",
    hero: "hero.webp",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-cover.webp"],
    amenities: ["amenity-1.webp", "amenity-2.webp"],
  }),
  "m3m-the-cullinan": buildSet("m3m-the-cullinan", {
    cover: "cover.webp",
    logo: "logo.png",
    hero: "hero.webp",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-cover.webp"],
    amenities: ["amenity-1.webp", "amenity-2.webp"],
  }),
  "m3m-golf-hills": buildSet("m3m-golf-hills", {
    cover: "cover.webp",
    hero: "hero.webp",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-1.webp", "gallery-cover.webp"],
    amenities: ["amenity-1.webp", "amenity-2.webp"],
  }),
  "m3m-antalya-hills": buildSet("m3m-antalya-hills", {
    cover: "cover.jpg",
    hero: "hero.jpg",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-1.webp", "gallery-cover.jpg"],
    amenities: ["amenity-1.webp"],
  }),
  "m3m-crown": buildSet("m3m-crown", {
    cover: "cover.webp",
    hero: "hero.webp",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-1.webp", "gallery-cover.webp"],
    amenities: ["amenity-1.webp"],
  }),
  "m3m-broadway": buildSet("m3m-broadway", {
    cover: "cover.webp",
    hero: "hero.webp",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-1.webp", "gallery-2.webp", "gallery-cover.webp"],
    amenities: ["amenity-1.webp"],
  }),
  "m3m-city-of-dreams": buildSet("m3m-city-of-dreams", {
    cover: "cover.jpg",
    hero: "hero.jpg",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: ["gallery-1.webp", "gallery-2.webp", "gallery-cover.jpg"],
    amenities: ["amenity-1.webp"],
  }),
  "m3m-brabus": buildSet("m3m-brabus", {
    cover: "cover.webp",
    logo: "logo.png",
    hero: "hero.webp",
    overview: "overview.webp",
    virtualTour: "virtual-tour.webp",
    gallery: [
      "gallery-1.webp",
      "gallery-2.webp",
      "gallery-3.webp",
      "gallery-cover.webp",
    ],
    amenities: ["amenity-1.webp", "amenity-2.webp"],
  }),
};

export function getProjectImages(slug: string): ProjectImageSet {
  const set = projectImages[slug];
  if (!set) {
    throw new Error(`Missing project images for slug: ${slug}`);
  }
  return set;
}
