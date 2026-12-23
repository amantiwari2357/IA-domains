const CDN = "https://d2dy9w7mmecm6m.cloudfront.net";

function local(path: string) {
  return `/images/m3m/${path}`;
}

function cdn(path: string) {
  return `${CDN}/${path}`;
}

// Local paths — run `npm run download-images` to fetch from M3M CDN
export const m3mImages = {
  hero: {
    poster: local("hero/poster.avif"),
    video: local("hero/hero-desktop.mp4"),
    posterCdn: cdn("assets/videos/image-poster-home-page.avif"),
    videoCdn: cdn("assets/videos/hero-desktop_1.mp4"),
  },
  iconic: {
    jewel: local("iconic/jewel.jpg"),
    jewelLogo: local("iconic/jewel-logo.png"),
    mansion: local("iconic/mansion.webp"),
    mansionLogo: local("iconic/mansion-logo.png"),
    altitude: local("iconic/altitude.webp"),
    altitudeLogo: local("iconic/altitude-logo.png"),
    cullinan: local("iconic/cullinan.webp"),
    cullinanLogo: local("iconic/cullinan-logo.png"),
  },
  verticals: {
    residential: local("verticals/residential.webp"),
    retail: local("verticals/retail.webp"),
    office: local("verticals/office.webp"),
    serviceApartments: local("verticals/service-apartments.webp"),
    leasing: local("verticals/leasing.webp"),
  },
  trending: {
    yogaDay: local("trending/yoga-day.webp"),
    elleImpact: local("trending/elle-impact.webp"),
    prc2026: local("trending/prc-2026.png"),
    oneAtmosphere: local("trending/one-atmosphere.jpg"),
    antalyaHills: local("trending/antalya-hills.jpg"),
    pickleball: local("trending/pickleball.jpg"),
    deepotsav: local("trending/deepotsav.png"),
    dandiya: local("trending/dandiya.jpg"),
    picklePros: local("trending/pickle-pros.png"),
  },
  testimonials: {
    seemaKhurana: local("testimonials/seema-khurana.webp"),
    soniyaDutta: local("testimonials/soniya-dutta.webp"),
    sunnyKapoor: local("testimonials/sunny-kapoor.webp"),
    mrRajan: local("testimonials/mr-rajan.webp"),
    manishGupta: local("testimonials/manish-gupta.webp"),
    mrMinhas: local("testimonials/mr-minhas.webp"),
    sharmaFamily: local("testimonials/sharma-family.webp"),
  },
  assets: {
    logo: local("assets/m3m-logo-mark.png"),
    logoMark: local("assets/m3m-logo-mark.png"),
    footerLogo: local("assets/m3m-logo-mark.png"),
    career: local("assets/career.webp"),
    mediaHub: local("assets/media-hub.webp"),
    blog: local("assets/blog.webp"),
  },
  about: {
    behindMovement: local("about/behind-movement.jpg"),
    ourStory: local("about/about-us.png"),
    basantBansal: local("about/mr-basant.jpg"),
    roopBansal: local("about/mr-roop.jpg"),
    pankajBansal: local("about/mr-pankaj.png"),
  },
} as const;
