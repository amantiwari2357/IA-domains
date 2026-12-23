export type ProjectImageSet = {
  cover: string;
  logo?: string;
  hero: string;
  overview: string;
  virtualTour: string;
  pool: string[];
  amenities: string[];
};

const defaultSet: ProjectImageSet = {
  cover: "/images/signature/deluxe-hero.jpg",
  logo: "/images/sg-logo-main.svg",
  hero: "/images/signature/hero-golf.jpg",
  overview: "/images/signature/deluxe-hero.jpg",
  virtualTour: "/images/signature/hero-golf.jpg",
  pool: [
    "/images/signature/deluxe-hero.jpg",
    "/images/signature/hero-golf.jpg",
    "/images/signature/pillar-dwarka.jpg",
    "/images/signature/pillar-spr.jpg",
    "/images/signature/pillar-nh8.jpg",
  ],
  amenities: [
    "/images/signature/deluxe-hero.jpg",
    "/images/signature/hero-golf.jpg",
  ],
};

export const projectImages: Record<string, ProjectImageSet> = {
  "deluxe-dxp": {
    cover: "/images/signature/deluxe-hero.jpg",
    logo: "/images/sg-logo-main.svg",
    hero: "/images/signature/deluxe-hero.jpg",
    overview: "/images/signature/deluxe-hero.jpg",
    virtualTour: "/images/signature/hero-golf.jpg",
    pool: [
      "/images/signature/deluxe-hero.jpg",
      "/images/signature/hero-golf.jpg",
      "/images/signature/pillar-dwarka.jpg",
      "/images/signature/pillar-spr.jpg",
      "/images/signature/pillar-nh8.jpg",
    ],
    amenities: [
      "/images/signature/deluxe-hero.jpg",
      "/images/signature/hero-golf.jpg",
    ],
  },
  "titanium-spr": {
    cover: "/images/signature/hero-golf.jpg",
    logo: "/images/sg-logo-main.svg",
    hero: "/images/signature/hero-golf.jpg",
    overview: "/images/signature/hero-golf.jpg",
    virtualTour: "/images/signature/deluxe-hero.jpg",
    pool: [
      "/images/signature/hero-golf.jpg",
      "/images/signature/deluxe-hero.jpg",
      "/images/signature/pillar-spr.jpg",
    ],
    amenities: [
      "/images/signature/hero-golf.jpg",
      "/images/signature/deluxe-hero.jpg",
    ],
  },
};

export function getProjectImages(slug: string): ProjectImageSet {
  return projectImages[slug] || defaultSet;
}
