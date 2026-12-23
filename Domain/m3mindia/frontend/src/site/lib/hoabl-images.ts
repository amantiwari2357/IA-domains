/** Local HoABL asset paths under /public/images/hoabl */

const brandedLand = {
  chart: "/images/hoabl/branded-land/chart.webp",
  key: "/images/hoabl/branded-land/key.webp",
  infinity: "/images/hoabl/branded-land/infinity.webp",
  lock: "/images/hoabl/branded-land/lock.webp",
  scales: "/images/hoabl/branded-land/scales.webp",
};

const imperialGoa = {
  hero: "/images/hoabl/imperial-goa/hero.webp",
  heroAlt: "/images/hoabl/imperial-goa/hero-alt.webp",
  overview: "/images/hoabl/imperial-goa/overview.webp",
  pool: "/images/hoabl/imperial-goa/pool.webp",
  clubAerial: "/images/hoabl/imperial-goa/club-aerial.webp",
  amenities: [
    "/images/hoabl/imperial-goa/amenity-miros.webp",
    "/images/hoabl/imperial-goa/amenity-fado.webp",
    "/images/hoabl/imperial-goa/amenity-sports-1.webp",
    "/images/hoabl/imperial-goa/amenity-sports-2.webp",
    "/images/hoabl/imperial-goa/amenity-club.webp",
    "/images/hoabl/imperial-goa/amenity-resort.webp",
  ],
  investAccessibility: [
    "/images/hoabl/imperial-goa/invest-highway.webp",
    "/images/hoabl/imperial-goa/invest-waterway.webp",
    "/images/hoabl/imperial-goa/invest-bridge.webp",
    "/images/hoabl/imperial-goa/invest-port-road.webp",
  ],
  investTourism: [
    "/images/hoabl/imperial-goa/invest-fort.webp",
    "/images/hoabl/imperial-goa/invest-cruise.webp",
  ],
};

const trustedBy = {
  kritiSanon: "/images/hoabl/trusted-by/kriti-sanon.webp",
  kartikAaryan: "/images/hoabl/trusted-by/kartik-aaryan.webp",
  ranbirKapoor: "/images/hoabl/trusted-by/ranbir-kapoor.webp",
  amitabh: "/images/hoabl/trusted-by/amitabh.avif",
};

const about = {
  visionIcon: "/images/hoabl/about/vision.webp",
  missionIcon: "/images/hoabl/about/mission.webp",
  heroVideo:
    "https://hoabl-bucket.s3.ap-south-1.amazonaws.com/website_b54ecc0468.mp4",
  heroVideoLocal: "/images/hoabl/about/hero.mp4",
};

export const hoablImages = {
  brandedLand,
  imperialGoa,
  trustedBy,
  about,
};

/** Default HoABL-style visuals for project detail sections */
export const hoablDetailImages = {
  heroShowcase: imperialGoa.hero,
  overview: imperialGoa.overview,
  virtualTour: imperialGoa.pool,
  amenityPool: imperialGoa.amenities,
  pillarPool: [
    ...imperialGoa.investAccessibility,
    ...imperialGoa.investTourism,
    imperialGoa.clubAerial,
    imperialGoa.hero,
  ],
  investment: [imperialGoa.clubAerial, imperialGoa.pool],
};
