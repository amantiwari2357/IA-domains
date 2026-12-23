"use client";



import Image from "next/image";

import Link from "next/link";

import { useState, useEffect, useMemo, useRef } from "react";

import { triggerEnquiryModal } from "@/site/components/EnquiryModal";

import { DOMAIN_SLUG } from "@/site/api/env";

import ProjectBannerCard from "./ProjectBannerCard";

import ProjectGallery from "./ProjectGallery";

import ProjectLocation from "./ProjectLocation";

import SimilarProjects from "./SimilarProjects";

import EmiCalculator from "./EmiCalculator";

import NewsArticlesSection from "@/site/components/NewsArticlesSection";



interface ProjectHighlightPoint {

  title: string;

  desc: string;

  tag?: string;

  image?: string;

}



interface ProjectPriceItem {

  bhk: string;

  type: string;

  superArea: string;

  carpetArea?: string;

  price: string;

  status?: string;

  floorPlan?: string;

  masterPlan?: string;

}



interface GrowthPillarItem {

  title: string;

  image: string;

  description: string;

  link?: string;

}



interface OwnershipStepItem {

  step_number: string;

  title: string;

  description: string;

  duration?: string;

}



interface AmenityItem {

  id?: string;

  name: string;

  title: string;

  image: string;

  icon: string;

  description: string;

  category: string;

}



interface FaqItem {

  question: string;

  answer: string;

}



interface ProcessedProject {

  id: string;

  slug: string;

  name: string;

  typology: string;

  location: string;

  city: string;

  priceRange: string;

  rera: string;

  reraDate: string;

  cin: string;

  masterPlanImage?: string;

  asking_price?: number | string;

  possession: string;

  heroImage: string;

  arrivalImage: string;

  mapImage: string;

  googleMapUrl: string;

  planImage: string;

  unitPlanImage: string;

  statementTitle: string;

  statementP1: string;

  statementP2: string;

  plansSubtitle: string;

  gallerySubtitle: string;

  galleryImages: Array<{

    title: string;

    image: string;

    floorPlanImage?: string;

    masterPlanImage?: string;

  }>;

  amenities: AmenityItem[];

  highlights: {

    title: string;

    subtitle: string;

    image: string;

    floorPlanImage?: string;

    masterPlanImage?: string;

    points: ProjectHighlightPoint[];

  };

  pricing: {

    title: string;

    subtitle: string;

    image: string;

    floorPlanImage?: string;

    masterPlanImage?: string;

    table: ProjectPriceItem[];

  };

  growthPillars: {

    title: string;

    subtitle: string;

    pillars: GrowthPillarItem[];

  };

  locationAdvantagesTitle?: string;

  locationAdvantagesSubtitle?: string;

  locationAdvantages: string[];

  ownership: {

    title: string;

    ctaText: string;

    steps: OwnershipStepItem[];

  };

  virtualTour: {

    title: string;

    description: string;

    image: string;

    floorPlanImage?: string;

    masterPlanImage?: string;

    url: string;

    ctaText: string;

  } | null;

  faqs: FaqItem[];

}



function formatPrice(val: any): string {

  if (!val) return "Price on Request";

  const str = String(val).trim();

  if (

    str.toLowerCase().includes("cr") ||

    str.toLowerCase().includes("lac") ||

    str.toLowerCase().includes("request")

  ) {

    return str.startsWith("₹") ? str : `₹ ${str}`;

  }

  const num = Number(str.replace(/[^0-9.]/g, ""));

  if (isNaN(num) || num === 0) return "Price on Request";

  if (num >= 10000000) {

    return `₹ ${(num / 10000000).toFixed(2)} Cr*`;

  }

  if (num >= 100000) {

    return `₹ ${(num / 100000).toFixed(2)} Lacs*`;

  }

  return `₹ ${num.toLocaleString("en-IN")}`;

}



function humanizeSlug(slug: string): string {

  if (!slug) return "";

  return slug

    .split("-")

    .filter(Boolean)

    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))

    .join(" ");

}



function getGoogleMapsEmbedUrl(rawUrl?: string, locationQuery?: string): string {

  if (rawUrl && rawUrl.includes("<iframe")) {

    const srcMatch = rawUrl.match(/src="([^"]+)"/);

    if (srcMatch) return srcMatch[1];

  }

  if (rawUrl && (rawUrl.includes("embed") || rawUrl.includes("output=embed"))) {

    return rawUrl;

  }

  if (rawUrl && rawUrl.includes("query=")) {

    try {

      const q = new URL(rawUrl).searchParams.get("query");

      if (q) return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

    } catch {}

  }

  const q = locationQuery || rawUrl || "Signature Global Gurugram";

  return `https://maps.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

}



export function processProjectData(inputData: any, slug: string): ProcessedProject {

  const data = inputData?.data ? inputData.data : (inputData || {});

  const normalizedSlug = slug || data?.slug || "";

  const name = data?.name || data?.title || data?.project_name || humanizeSlug(normalizedSlug);

  const city = data?.city || data?.city_name || "Gurugram";

  const location = data?.locality || data?.location || data?.sector_name || data?.address || "Gurugram";



  // Gallery

  const rawGallery = Array.isArray(data?.property_images)

    ? data.property_images

    : Array.isArray(data?.gallery_images)

    ? data.gallery_images

    : Array.isArray(data?.images)

    ? data.images

    : [];



  const galleryImages = rawGallery

    .map((img: any) => ({

      title: img.caption || img.title || "",

      image: typeof img === "string" ? img : (img.image || img.url || ""),

    }))

    .filter((img: any) => Boolean(img.image));



  const heroImage =

    data?.hero_image ||

    data?.banner_image ||

    data?.main_image ||

    data?.spotlight_image ||

    galleryImages[0]?.image ||

    "/images/signature/hero-golf.jpg";



  const arrivalImage =

    data?.arrival_image ||

    data?.spotlight_image ||

    data?.master_plan_images ||

    galleryImages[1]?.image ||

    heroImage;



  const firstOverview = Array.isArray(data?.overviews)

    ? data.overviews[0]

    : Array.isArray(data?.overview)

    ? data.overview[0]

    : null;



  const statementTitle =

    data?.statement_title ||

    firstOverview?.overview_title ||

    data?.spotlight_title ||

    data?.overview_title ||

    `Welcome to ${name}`;



  const statementP1 =

    data?.statement_p1 ||

    firstOverview?.overview_description ||

    data?.spotlight_description ||

    data?.description ||

    `Experience refined living at ${name}, strategically located in ${location}, ${city}. Crafted with impeccable architecture, lush green surroundings, and world-class lifestyle amenities.`;



  const statementP2 =

    data?.statement_p2 ||

    firstOverview?.overview_subdescription ||

    "";



  // Amenities

  const rawAmenities = Array.isArray(data?.amenities) ? data.amenities : [];

  const amenities: AmenityItem[] = rawAmenities

    .map((a: any) => ({

      id: a.id ? String(a.id) : undefined,

      name: a.name || a.title || "",

      title: a.title || a.name || "",

      image: a.image || a.icon || "",

      icon: a.icon || a.image || "",

      description: a.description || "",

      category: a.category || "",

    }))

    .filter((a: AmenityItem) => Boolean(a.name || a.title));



  // Highlights

  const faithObj = data?.faith_fuels_fortune || {};

  const rawHl =

    Array.isArray(faithObj.highlights) && faithObj.highlights.length > 0

      ? faithObj.highlights

      : Array.isArray(data?.highlights) && data.highlights.length > 0

      ? data.highlights

      : [];



  const defaultHighlights: ProjectHighlightPoint[] = [

    {

      title: "16.5+ Acres Luxury Gated Enclave",

      desc: "Low-density enclave surrounded by landscaped greens and serene water features.",

      tag: "Signature",

      image: heroImage,

    },

    {

      title: "Iconic High-Rise Architectural Towers",

      desc: "Spectacular towers with double-height air-conditioned entrance reception lobbies.",

      tag: "Signature",

      image: heroImage,

    },

    {

      title: "World-Class Multi-Tier Clubhouse",

      desc: "Features multiple swimming pools including an all-weather temperature-controlled pool.",

      tag: "Signature",

      image: heroImage,

    },

    {

      title: "Expansive Ceiling Heights & Sundecks",

      desc: "Expansive layouts with wrap-around balconies offering breathtaking skyline views.",

      tag: "Signature",

      image: heroImage,

    },

    {

      title: "IGBC Gold Pre-Certified Green Homes",

      desc: "Sustainable eco-friendly design with rainwater harvesting & solar-lit pathways.",

      tag: "Signature",

      image: heroImage,

    },

    {

      title: "5-Tier Advanced Smart Security",

      desc: "Dedicated private elevators, smart card access, and 24x7 biometric surveillance.",

      tag: "Signature",

      image: heroImage,

    },

  ];



  const highlightsPoints: ProjectHighlightPoint[] =

    rawHl.length > 0

      ? rawHl

          .map((h: any) => ({

            title: (h.title || h.name || h.label || (typeof h === "string" ? h : "")).trim(),

            desc: (h.description || h.desc || h.text || "").trim(),

            tag: h.label || h.tag || "Signature",

            image: h.image || faithObj.image || heroImage,

          }))

          .filter((pt) => Boolean(pt.title || pt.desc))

      : defaultHighlights;



  const finalHighlightsPoints =

    highlightsPoints.length > 0 ? highlightsPoints : defaultHighlights;



  const highlights = {

    title: faithObj.title || data?.highlights_title || "Project Highlights",

    subtitle:

      faithObj.subtitle ||

      data?.highlights_subtitle ||

      "Exquisite architectural nuances crafted for grand living.",

    image: faithObj.image || rawHl[0]?.image || heroImage,

    points: finalHighlightsPoints,

  };



  // Configurations / Price Table

  const configs = Array.isArray(data?.configurations) ? data.configurations : [];

  const priceTable: ProjectPriceItem[] = [];

  configs.forEach((cfg: any) => {

    const opts = Array.isArray(cfg.carpet_area_options)

      ? cfg.carpet_area_options

      : [];

    if (opts.length > 0) {

      opts.forEach((opt: any) => {

        let pr = "Price on Request";

        if (opt.asking_price) {

          pr = formatPrice(opt.asking_price);

        } else if (opt.price) {

          pr = formatPrice(opt.price);

        }

        priceTable.push({

          bhk: cfg.configuration || "Luxury Apartment",

          type: opt.type || cfg.configuration || "Luxury Suite",

          superArea:

            opt.super_area && opt.super_area !== "on_request"

              ? opt.super_area

              : "On Request",

          carpetArea:

            opt.carpet_area && opt.carpet_area !== "on_request"

              ? opt.carpet_area

              : undefined,

          price: pr,

          floorPlan: opt.image_2d || opt.image || cfg.image_2d || cfg.image || undefined,

          masterPlan: opt.image_3d || opt.master_plan || cfg.image_3d || cfg.master_plan || undefined,

          status: "Available",

        });

      });

    } else if (cfg.configuration) {

      priceTable.push({

        bhk: cfg.configuration,

        type: cfg.configuration,

        superArea: cfg.super_area || "On Request",

        carpetArea: cfg.carpet_area || undefined,

        price: cfg.asking_price ? formatPrice(cfg.asking_price) : (data?.asking_price ? formatPrice(data.asking_price) : "Price on Request"),

        floorPlan: cfg.image_2d || cfg.image || undefined,

        masterPlan: cfg.image_3d || cfg.master_plan || undefined,

        status: "Available",

      });

    }

  });



  // If no configurations array was provided by Workspace, strictly use the project's OWN real fields from DB (no hardcoded fallbacks)

  if (priceTable.length === 0) {

    const realBhk =

      data?.configuration ||

      data?.property_subtype ||

      data?.property_type ||

      "";

    const realArea = data?.plot_area

      ? `${data.plot_area} ${data.plot_area_unit || "sq.yd"}`

      : data?.built_up_area || data?.carpet_area || "";

    const realPrice = data?.asking_price

      ? formatPrice(data.asking_price)

      : data?.price_range || "";



    if (realBhk || realPrice || realArea) {

      priceTable.push({

        bhk: realBhk || "Unit Layout",

        type: data?.property_subtype || realBhk || "Standard Layout",

        superArea: realArea || "On Request",

        carpetArea: data?.carpet_area || undefined,

        price: realPrice || "Price on Request",

        floorPlan: data?.floor_plan_images || undefined,

        masterPlan: data?.master_plan_images || undefined,

        status: "Available",

      });

    }

  }



  const pricing = {

    title: data?.pricing_title || "Pricing & Unit Layouts",

    subtitle: data?.pricing_subtitle || "Transparent payment structures designed for discerning buyers.",

    image: data?.floor_plan_images || "/images/signature/sarvam-plan.jpg",

    floorPlanImage: data?.floor_plan_images || "/images/signature/sarvam-plan.jpg",

    masterPlanImage: data?.master_plan_images || data?.pricing_image || "/images/signature/sarvam-gate.jpg",

    table: priceTable,

  };



  // Growth Pillars

  const gpObj = data?.growth_pillars || {};

  const rawPillars =

    Array.isArray(gpObj.pillars) && gpObj.pillars.length > 0

      ? gpObj.pillars

      : Array.isArray(data?.growth_pillars) && data.growth_pillars.length > 0

      ? data.growth_pillars

      : [];



  const defaultPillars: GrowthPillarItem[] = [

    {

      title: "DWARKA EXPRESSWAY CORRIDOR",

      image: "/images/signature/pillar-dwarka.jpg",

      description: "An 8-lane, access-controlled expressway connecting New Gurgaon to the national capital, significantly reducing travel time.",

    },

    {

      title: "PROXIMITY TO IGI AIRPORT",

      image: "/images/signature/pillar-airport.jpg",

      description: "Quick expressway access to Indira Gandhi International Airport makes the address highly desirable for frequent flyers.",

    },

    {

      title: "YASHOBHOOMI (DWARKA) MICE HUB",

      image: "/images/signature/pillar-yashobhoomi.jpg",

      description: "World-class convention and exhibition centre nearby drives business tourism, hospitality demand, and corporate footfall.",

    },

    {

      title: "UPCOMING DIPLOMATIC ENCLAVE",

      image: "/images/signature/pillar-dwarka.jpg",

      description: "Second diplomatic district in Delhi NCR after Chanakyapuri enhances security, international stature, and high demand.",

    },

    {

      title: "GLOBAL CITY GURUGRAM",

      image: "/images/signature/pillar-airport.jpg",

      description: "A 1000-acre futuristic mixed-use central business district being developed right alongside Dwarka Expressway.",

    },

    {

      title: "DELHI-MUMBAI INDUSTRIAL CORRIDOR",

      image: "/images/signature/pillar-yashobhoomi.jpg",

      description: "Direct connectivity to the DMIC and Western Peripheral Expressway (KMP) unlocks unprecedented economic growth.",

    },

  ];



  const pillarsList =

    rawPillars.length > 0

      ? rawPillars.map((p: any) => ({

          title: p.title || p.label || "",

          image: p.image || "/images/signature/pillar-dwarka.jpg",

          description: p.description || "",

          link:

            p.link ||

            p.url ||

            p.href ||

            `/projects?search=${encodeURIComponent(p.title || p.label || "")}`,

        }))

      : defaultPillars;



  const growthPillars = {

    title: gpObj.title || data?.growth_story_title || "GROWTH CORRIDOR",

    subtitle: gpObj.subtitle || data?.growth_story_subtitle || "Six Pillars. One Vision.",

    pillars: pillarsList,

  };



  // Location Advantages

  const bookCallObj = data?.book_a_call || {};

  const rawBenefits =

    Array.isArray(bookCallObj.benefits) && bookCallObj.benefits.length > 0

      ? bookCallObj.benefits

      : Array.isArray(data?.location_advantages) && data.location_advantages.length > 0

      ? data.location_advantages

      : [];



  const locationAdvantagesTitle =

    bookCallObj.title ||

    data?.location_advantages_title ||

    "Location Advantages";



  const locationAdvantagesSubtitle =

    bookCallObj.subtitle ||

    data?.location_advantages_subtitle ||

    `Strategic connectivity and prime corridor highlights for ${name}.`;



  const mappedBenefits = rawBenefits

    .map((b: any) =>

      typeof b === "string"

        ? b.trim()

        : (b.text || b.benefit || b.title || b.description || "").trim()

    )

    .filter(Boolean);



  const locationAdvantages =

    mappedBenefits.length > 0

      ? mappedBenefits

      : [

          "Approx. 15 minutes seamless drive to IGI Airport (Terminal 3)",

          "Walking distance / close proximity to proposed Metro Corridor & ISBT",

          "Signal-free commute to Cyber Hub, Golf Course Extension & NH-8",

          "Surrounded by top international schools, multi-specialty hospitals & luxury retail",

          "Located in Gurugram's highest-appreciating luxury residential micro-market",

        ];



  // Ownership

  const ownObj = data?.property_ownership || {};

  const rawSteps = Array.isArray(ownObj.steps) ? ownObj.steps : [];

  const ownership = {

    title: ownObj.title || "Your Journey to Ownership",

    ctaText: ownObj.cta_text || "Enquire Now",

    steps: rawSteps.map((s: any, idx: number) => ({

      step_number: s.step_number || s.step || `0${idx + 1}`,

      title: s.title || "",

      description: s.description || "",

      duration: s.duration || "",

    })),

  };



  // Virtual Tour

  const vtList = Array.isArray(data?.virtual_tour) ? data.virtual_tour : [];

  const firstVt = vtList[0] || {};

  const vtUrl = firstVt.virtual_tour_url || data?.virtual_tour_url || "";

  const vtImage = firstVt.virtual_image || data?.landmark_image || "";

  const vtTitle = firstVt.virtual_title || data?.landmark_title || "";

  const vtDesc = firstVt.virtual_description || data?.landmark_description || "";

  const vtCta = firstVt.cta_text || "Take A Virtual Tour";



  const virtualTour =

    vtUrl || vtImage || vtTitle

      ? {

          title: vtTitle,

          description: vtDesc,

          image: vtImage,

          url: vtUrl,

          ctaText: vtCta,

        }

      : null;



  // FAQs

  const rawFaqs = Array.isArray(data?.faqs)

    ? data.faqs

    : Array.isArray(data?.faqs?.items)

    ? data.faqs.items

    : Array.isArray(data?.faqs?.faqs)

    ? data.faqs.faqs

    : [];

  const faqs: FaqItem[] = rawFaqs

    .map((f: any) => ({

      question: f.question || f.q || "",

      answer: f.answer || f.a || "",

    }))

    .filter((f: FaqItem) => Boolean(f.question && f.answer));



  // Map

  const rawMapUrl =

    data?.google_map_url ||

    data?.map_url ||

    data?.location_map_url ||

    "";

  const mapImage =

    rawMapUrl && !rawMapUrl.includes("<iframe")

      ? rawMapUrl

      : "";



  // Price Range

  let priceRange = "";

  if (data?.price_range && String(data.price_range).trim()) {

    priceRange = String(data.price_range).trim();

  } else if (data?.asking_price && data.asking_price !== "on_request") {

    priceRange = formatPrice(data.asking_price);

  } else if (data?.pricing && typeof data.pricing === "object") {

    if (data.pricing.price_range) {

      priceRange = String(data.pricing.price_range).trim();

    } else if (data.pricing.display) {

      priceRange = String(data.pricing.display).trim();

    }

  }

  if (!priceRange && priceTable.length > 0) {

    const validPrices = priceTable.filter((p) => p.price && !p.price.toLowerCase().includes("request"));

    if (validPrices.length > 0) {

      priceRange = validPrices[0].price;

    }

  }

  if (priceRange && !priceRange.startsWith("₹") && !priceRange.toLowerCase().includes("request")) {

    priceRange = `₹ ${priceRange}`;

  }



  const typology =

    data?.typology ||

    data?.property_subtype ||

    data?.property_subtype_name ||

    "Luxury High-Rise";



  const possession =

    data?.possession ||

    data?.posession ||

    data?.possession_date ||

    "Under Construction";



  return {

    id: data?.id || normalizedSlug,

    slug: data?.slug || normalizedSlug,

    name,

    typology,

    location,

    city,

    priceRange: priceRange || "Price on Request",

    rera: data?.rera_registration_no || data?.rera || data?.rera_number || "",

    reraDate: data?.rera_date || "",

    cin: data?.cin || "",

    possession,

    heroImage,

    arrivalImage,

    mapImage,

    googleMapUrl: rawMapUrl,

    planImage: data?.floor_plan_images || "/images/signature/sarvam-plan.jpg",

    unitPlanImage: data?.master_plan_images || "",

    statementTitle,

    statementP1,

    statementP2,

    plansSubtitle: typology ? `${typology} with bespoke styling.` : "Bespoke styling and architectural plans.",

    gallerySubtitle: name ? `ICONIC LIVING CRAFTED FOR ${name.toUpperCase()}` : "ICONIC LIVING",

    galleryImages,

    amenities,

    highlights,

    pricing,

    growthPillars,

    locationAdvantagesTitle,

    locationAdvantagesSubtitle,

    locationAdvantages,

    ownership,

    virtualTour,

    faqs,

  };

}



async function fetchProjectBySlug(slug: string): Promise<ProcessedProject | null> {

  try {

    const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000")

      .replace(/\/+$/, "")

      .replace(/\/api$/i, "");

    let res = await fetch(`${base}/api/v1/properties/public/property/${slug}/detail-page/`);

    if (!res.ok) {

      res = await fetch(`${base}/api/v1/properties/agent/property/${slug}/detail-page/`);

    }

    if (!res.ok) return null;

    const json = await res.json();

    const data = json?.data || json;

    return processProjectData(data, slug);

  } catch (error) {

    console.error("Error fetching project:", error);

    return null;

  }

}



export default function ProjectDetailClient({

  slug,

  initialData,

}: {

  slug: string;

  initialData?: any;

}) {

  const [data, setData] = useState<ProcessedProject | null>(() => {

    return initialData ? processProjectData(initialData, slug) : null;

  });



  useEffect(() => {

    if (initialData) {

      const p = processProjectData(initialData, slug);

      if (p) setData(p);

      return;

    }

    fetchProjectBySlug(slug).then((res) => {

      if (res) setData(res);

    });

  }, [slug, initialData]);



  const project = useMemo(() => {

    if (!data) return null;

    const fallbackQuery = `${data.name || ""} ${data.location || ""} ${data.city || "Gurugram"}`.trim();

    const embedMapUrl = getGoogleMapsEmbedUrl(data.googleMapUrl, fallbackQuery);

    return {

      ...data,

      embedMapUrl,

      fallbackQuery,

    };

  }, [data]);



  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const [isGalleryHovered, setIsGalleryHovered] = useState(false);

  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [activePlanTab, setActivePlanTab] = useState<"floor" | "master">("floor");

  const [selectedPlanIndex, setSelectedPlanIndex] = useState<number>(0);

  const [isOverviewExpanded, setIsOverviewExpanded] = useState(false);

  const [similarProjects, setSimilarProjects] = useState<any[]>([]);



  useEffect(() => {

    if (!project) return;

    const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000")

      .replace(/\/+$/, "")

      .replace(/\/api$/i, "");

    fetch(`${base}/api/v1/public/domains/${DOMAIN_SLUG}/projects/`)

      .then((res) => (res.ok ? res.json() : null))

      .then((projectsData) => {

        if (Array.isArray(projectsData?.results)) {

          const filtered = projectsData.results.filter(

            (p: any) => p.id !== project.id && (p.main_image || p.banner_image || p.hero_image)

          );

          setSimilarProjects(filtered.slice(0, 3));

        }

      })

      .catch(() => {});

  }, [project]);



  const nextGallery = () => {

    if (!project?.galleryImages?.length) return;

    setActiveGalleryIndex((prev) => (prev + 1) % project.galleryImages.length);

  };



  const prevGallery = () => {

    if (!project?.galleryImages?.length) return;

    setActiveGalleryIndex(

      (prev) => (prev - 1 + project.galleryImages.length) % project.galleryImages.length

    );

  };



  // Automatic gallery transition (auto-slideshow)

  useEffect(() => {

    if (!project || !project.galleryImages || project.galleryImages.length <= 1) return;

    if (isGalleryHovered) return;



    const interval = setInterval(() => {

      setActiveGalleryIndex((prev) => (prev + 1) % (project?.galleryImages?.length || 1));

    }, 3500);



    return () => clearInterval(interval);

  }, [project?.galleryImages, isGalleryHovered]);



  if (!project) {

    return (

      <div className="min-h-screen bg-[#eef2ee] flex items-center justify-center">

        <div className="flex flex-col items-center gap-3">

          <div className="w-10 h-10 border-4 border-[#2c6a3d] border-t-transparent rounded-full animate-spin" />

          <p className="text-xs uppercase tracking-widest text-[#2c6a3d] font-bold">Loading Project...</p>

        </div>

      </div>

    );

  }



  const highlights = project.highlights;

  const pricing = project.pricing;

  const selectedRow = pricing?.table?.[selectedPlanIndex];

  const activeFloorPlan =

    selectedRow?.floorPlan ||

    pricing?.floorPlanImage ||

    project?.planImage ||

    "/images/signature/sarvam-plan.jpg";



  const activeMasterPlan =

    selectedRow?.masterPlan ||

    pricing?.masterPlanImage ||

    project?.unitPlanImage ||

    project?.masterPlanImage ||

    "/images/signature/sarvam-gate.jpg";



  const displayedPlanImage =

    activePlanTab === "floor"

      ? (activeFloorPlan || activeMasterPlan || "/images/signature/sarvam-plan.jpg")

      : (activeMasterPlan || activeFloorPlan || "/images/signature/sarvam-plan.jpg");

  const growthPillars = project.growthPillars;

  const faqs = project.faqs;



  const displayFaqs = useMemo(() => {

    if (Array.isArray(faqs) && faqs.length > 0) {

      return faqs;

    }

    const pName = project.name || "this project";

    return [

      {

        question: `Where is ${pName} located?`,

        answer: `${pName} is strategically positioned in Gurugram, offering seamless connectivity to major arterial roads, Dwarka Expressway, primary business corridors, reputed schools, and premier healthcare centers.`,

      },

      {

        question: `What unit configurations and layouts are available at ${pName}?`,

        answer: `${pName} features thoughtfully planned luxury apartments and configurations designed with expansive floor plans, optimal natural lighting, large balconies, and premium branded fittings.`,

      },

      {

        question: `Is ${pName} approved under RERA?`,

        answer: `Yes, ${pName} is legally approved and registered under Haryana Real Estate Regulatory Authority (HARERA). All sanctioned plans, phase approvals, and compliance records are publicly verifiable.`,

      },

      {

        question: `What lifestyle amenities and facilities are included?`,

        answer: `The property includes a multi-tier luxury clubhouse, swimming pool, fully equipped gymnasium, landscaped open green areas, children's play zones, dedicated parking, and round-the-clock multi-tier security surveillance.`,

      },

      {

        question: `What payment plans and home loan approvals are available?`,

        answer: `Flexible construction-linked (CLP) and possession-linked payment plans are offered. The development is pre-approved for customized home loans with leading nationalized and private banks including SBI, HDFC, ICICI, and Axis Bank.`,

      },

    ];

  }, [faqs, project.name]);

  const amenities = project.amenities;

  const ownership = project.ownership;

  const virtualTour = project.virtualTour;



  const displayTitle =

    (project.name || "").replace(/^Signature Global\s+/i, "") ||

    project.name ||

    "";



  const hasArrivalSection = Boolean(

    project.statementTitle || project.statementP1 || project.arrivalImage

  );



  return (

    <div className="bg-[#eef2ee] min-h-screen flex flex-col text-gray-800">

      {/* 1. HERO SECTION (Under Header with Transparent Blend) */}

      <section className="relative w-full h-[62vh] sm:h-[66vh] lg:h-[70vh] min-h-[460px] sm:min-h-[520px] lg:min-h-[580px] max-h-[680px] overflow-hidden bg-black">

        {project.heroImage ? (

          <Image

            src={project.heroImage}

            alt={`${project.name} - Signature Global`}

            fill

            priority

            loading="eager"

            fetchPriority="high"

            unoptimized

            className="object-cover object-center"

          />

        ) : (

          <div className="w-full h-full bg-gradient-to-br from-gray-900 to-black" />

        )}



        {/* Top Gradient for Transparent Header Readability */}

        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/70 via-black/30 to-transparent pointer-events-none z-10" />



        {/* Subtle Bottom Vignette Gradient */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/15 to-transparent pointer-events-none" />



        {/* Floating Project Banner Card */}

        <ProjectBannerCard project={project} displayTitle={displayTitle} />

      </section>



      {/* 2. BREADCRUMB & ARRIVAL SECTION (Matching User Inspector CSS) */}

      {hasArrivalSection && (

        <section className="bg-white py-6 sm:py-8 lg:py-10 border-b border-gray-200/80">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">

              {/* Left: Arrival Image (40%) */}

              {project.arrivalImage && (

                <div className="lg:col-span-5 relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl border border-gray-200/80 bg-gray-100 group">

                  <Image

                    src={project.arrivalImage}

                    alt={`${project.name} Arrival`}

                    fill

                    unoptimized

                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"

                  />

                </div>

              )}



              {/* Right: Welcome / Statement Content */}

              <div className={`welcome-content ${project.arrivalImage ? "lg:col-span-6" : "max-w-4xl mx-auto"} flex flex-col justify-center`}>

                {project.statementTitle && (

                  <h2 className="title text-2xl sm:text-3xl lg:text-[2.25rem] leading-[2.5rem] font-bold text-[#2c6a3d] mb-6">

                    {project.statementTitle}

                  </h2>

                )}

                {project.statementP1 && (

                  <p className={`font-roboto text-gray-700 text-sm sm:text-base leading-relaxed text-justify ${!isOverviewExpanded ? "line-clamp-4" : ""}`}>

                    {project.statementP1}

                  </p>

                )}

                {project.statementP2 && (

                  <p className={`font-roboto text-gray-700 text-sm sm:text-base leading-relaxed text-justify ${!isOverviewExpanded ? "hidden" : "block mt-3"}`}>

                    {project.statementP2}

                  </p>

                )}

                {Boolean(project.statementP2 || (project.statementP1 && project.statementP1.length > 220)) && (

                  <button

                    type="button"

                    onClick={() => setIsOverviewExpanded(!isOverviewExpanded)}

                    className="inline-flex items-center gap-1.5 mt-2.5 text-sm font-bold text-[#23753b] hover:text-[#1b5d2e] underline cursor-pointer transition-colors w-fit"

                  >

                    <span>{isOverviewExpanded ? "See Less" : "See More"}</span>

                    <svg

                      className={`w-4 h-4 transition-transform duration-200 ${isOverviewExpanded ? "rotate-180" : ""}`}

                      fill="none"

                      stroke="currentColor"

                      strokeWidth={2.5}

                      viewBox="0 0 24 24"

                    >

                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />

                    </svg>

                  </button>

                )}

              </div>

            </div>

          </div>

        </section>

      )}



      {/* 3. AMENITIES SECTION */}
      {amenities.length > 0 && (
        <section className="bg-white py-10 sm:py-14 lg:py-16 border-b border-gray-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-12">
              <span className="text-[11px] sm:text-xs font-bold text-[#23753b] tracking-[0.2em] uppercase bg-[#23753b]/10 px-3.5 py-1.5 rounded-full inline-block mb-3">
                Signature Amenities
              </span>
              <h2
                className="text-3xl sm:text-4xl lg:text-5xl font-serif font-normal text-[#23753b] tracking-tight uppercase"
                style={{ fontFamily: "var(--font-austin), var(--font-playfair), Georgia, serif" }}
              >
                Amenities
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mt-2.5 leading-relaxed">
                Thoughtfully crafted features and lifestyle conveniences for {project.name}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {amenities.map((item, idx) => (
                <div
                  key={item.id || idx}
                  className="group relative flex flex-col justify-between rounded-2xl bg-white border border-gray-100/90 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_32px_-6px_rgba(35,117,59,0.18)] hover:-translate-y-1.5 transition-all duration-300 overflow-hidden hover:border-[#23753b]/30"
                >
                  {/* Image container with full aspect ratio */}
                  <div className="relative w-full aspect-[16/10] sm:aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-50 overflow-hidden">
                    {item.image ? (
                      <>
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none opacity-60 group-hover:opacity-30 transition-opacity" />
                      </>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#23753b]/5 text-[#23753b]">
                        <span className="text-2xl font-serif font-bold opacity-30">
                          {item.name?.charAt(0) || "★"}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Amenity Title */}
                  <div className="p-3.5 sm:p-4 text-center flex-1 flex flex-col items-center justify-center bg-white">
                    <h3
                      className="font-serif text-xs sm:text-sm lg:text-[15px] font-semibold text-gray-900 leading-snug tracking-wide group-hover:text-[#23753b] transition-colors"
                      style={{ fontFamily: "var(--font-austin), var(--font-playfair), Georgia, serif" }}
                    >
                      {item.name}
                    </h3>
                    <div className="mt-2 h-0.5 w-5 rounded-full bg-transparent group-hover:w-10 group-hover:bg-[#23753b] transition-all duration-300" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. PROJECT HIGHLIGHTS (From Workspace Step 3) */}

      {highlights && highlights.points && highlights.points.length > 0 && (

        <section className="bg-white py-6 sm:py-8 lg:py-10 border-y border-gray-200/80">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-6">

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#23753b] tracking-tight uppercase">

                {highlights.title || "Project Highlights"}

              </h2>

              {highlights.subtitle && (

                <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed">

                  {highlights.subtitle}

                </p>

              )}

            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">

              {/* Left: Project Highlights Table */}

              <div className={`${(highlights.image || project.heroImage) ? "lg:col-span-6" : "lg:col-span-12"} flex flex-col justify-center`}>

                <div className="overflow-x-auto rounded-xl border border-gray-200/90 shadow-xs bg-white">

                    <table className="w-full text-left border-collapse">

                      <thead>

                        <tr className="bg-[#f4f8f4] border-b border-gray-200/90">

                          <th className="py-3 px-4 text-xs font-bold text-[#23753b] uppercase tracking-wider w-12 text-center">

                            #

                          </th>

                          <th className="py-3 px-4 text-xs font-bold text-gray-900 uppercase tracking-wider">

                            Highlight

                          </th>

                        </tr>

                      </thead>

                      <tbody className="divide-y divide-gray-100">

                        {highlights.points.map((point, idx) => (

                          <tr key={idx} className="hover:bg-[#f8faf7] transition-colors">

                            <td className="py-3 px-4 text-center text-xs font-bold text-[#23753b]">

                              {idx + 1}

                            </td>

                            <td className="py-3 px-4">

                              <div className="font-bold text-gray-900 text-sm sm:text-base mb-1">

                                {point.title}

                              </div>

                              <div className="text-xs text-gray-600 leading-relaxed">

                                {point.desc}

                              </div>

                            </td>

                          </tr>

                        ))}

                      </tbody>

                    </table>

                </div>

              </div>



              {/* Right: Project Photo matching equal height (50%) */}

              {(highlights.image || project.heroImage) && (

                <div className="lg:col-span-6 relative w-full h-full min-h-[350px] aspect-[4/3] lg:aspect-auto rounded-2xl overflow-hidden shadow-2xl border border-gray-200/80 bg-gray-100 group">

                  <Image

                    src={highlights.image || project.heroImage}

                    alt={`${project.name} Highlights`}

                    fill

                    unoptimized

                    className="object-cover object-center group-hover:scale-105 transition-transform duration-700"

                  />

                </div>

              )}

            </div>

          </div>

        </section>

      )}



      {/* 5. PRICE TABLE & PLANS (Only if configured in Workspace) */}

      {pricing && pricing.table && (pricing.table.length > 0 || project.planImage || project.unitPlanImage) && (

        <section className="bg-white py-6 sm:py-8 lg:py-10 border-y border-gray-200/80">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-2xl mx-auto mb-5 sm:mb-6">

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#23753b] tracking-tight uppercase">

                {pricing.title || "Pricing & Unit Layouts"}

              </h2>

              {pricing.subtitle && (

                <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed">

                  {pricing.subtitle}

                </p>

              )}

            </div>

            <div className={`grid grid-cols-1 ${pricing.table.length > 0 && (project.planImage || project.unitPlanImage) ? "lg:grid-cols-12 gap-6 lg:gap-8 items-center" : ""}`}>

              {/* Price Table Column (50%) */}

              {pricing.table.length > 0 && (

                <div className={`${project.planImage || project.unitPlanImage ? "lg:col-span-6" : "max-w-4xl mx-auto w-full"} flex flex-col justify-center`}>

                  <div className="overflow-x-auto rounded-xl border border-gray-200 shadow-sm bg-white scrollbar-thin">

                      <table className="w-full min-w-[500px] sm:min-w-full text-left text-xs sm:text-sm">

                        <thead className="bg-[#23753b] text-white font-bold text-[11px] sm:text-xs uppercase tracking-wider">

                          <tr>

                            <th className="py-3 px-3 sm:px-4 whitespace-nowrap">Typology</th>

                            <th className="py-3 px-3 sm:px-4 whitespace-nowrap">Super Area</th>

                            <th className="py-3 px-3 sm:px-4 whitespace-nowrap">Starting Price</th>

                            <th className="py-3 px-3 sm:px-4 text-center whitespace-nowrap">Action</th>

                          </tr>

                        </thead>

                        <tbody className="divide-y divide-gray-100">

                          {pricing.table.map((row, idx) => (

                            <tr

                              key={idx}

                              onClick={() => setSelectedPlanIndex(idx)}

                              className={`transition-colors cursor-pointer ${

                                selectedPlanIndex === idx ? "bg-[#eef8f1]" : "hover:bg-[#f8faf7]"

                              }`}

                            >

                              <td className="py-3 px-3 sm:px-4">

                                <div className="font-bold text-gray-900 whitespace-nowrap">{row.bhk}</div>

                                <div className="text-[11px] text-gray-500 font-medium whitespace-nowrap">{row.type}</div>

                              </td>

                              <td className="py-3 px-3 sm:px-4 text-gray-700 whitespace-nowrap">{row.superArea}</td>

                              <td className="py-3 px-3 sm:px-4 font-extrabold text-[#23753b] text-sm sm:text-base whitespace-nowrap">

                                {row.price}

                              </td>

                              <td className="py-3 px-3 sm:px-4 text-center whitespace-nowrap">

                                <button

                                  type="button"

                                  onClick={() =>

                                    triggerEnquiryModal({

                                      propertyId: project.id,

                                      propertyName: `${project.name} - ${row.bhk} (${row.type}) Price Breakup`,

                                    })

                                  }

                                  className="inline-flex items-center px-3 py-1.5 bg-[#23753b] hover:bg-[#1b5e2f] text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded shadow-sm transition-all cursor-pointer"

                                >

                                  Enquire

                                </button>

                              </td>

                            </tr>

                          ))}

                        </tbody>

                      </table>

                  </div>

                </div>

              )}



              {/* Plan Image Column (50%) - Snug fit without huge white letterboxing */}

              {(project.planImage || project.unitPlanImage || pricing.image) && (

                <div className={`${pricing.table.length > 0 ? "lg:col-span-6" : "max-w-4xl mx-auto w-full"} flex flex-col justify-center`}>

                  {/* Floor Plan vs Master Plan Switcher */}

                  <div className="flex items-center justify-between gap-2 mb-2.5">

                    <div className="inline-flex rounded-lg bg-gray-100 p-1 border border-gray-200 shadow-2xs">

                      <button

                        type="button"

                        onClick={() => setActivePlanTab("floor")}

                        className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${

                          activePlanTab === "floor"

                            ? "bg-[#23753b] text-white shadow-xs"

                            : "text-gray-700 hover:text-gray-900 hover:bg-gray-200/60"

                        }`}

                      >

                        Floor Plan

                      </button>

                      <button

                        type="button"

                        onClick={() => setActivePlanTab("master")}

                        className={`px-3.5 py-1.5 rounded-md text-xs font-bold transition-all cursor-pointer ${

                          activePlanTab === "master"

                            ? "bg-[#23753b] text-white shadow-xs"

                            : "text-gray-700 hover:text-gray-900 hover:bg-gray-200/60"

                        }`}

                      >

                        Master Plan

                      </button>

                    </div>

                    <span className="text-[11px] text-gray-500 font-semibold uppercase tracking-wider">

                      {activePlanTab === "floor" ? "Unit Layout (2D Plan)" : "Master Site Layout"}

                    </span>

                  </div>



                  <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] max-h-[310px] sm:max-h-[340px] rounded-xl overflow-hidden border border-gray-200/80 shadow-md bg-[#faf8f5] flex items-center justify-center">

                    <Image

                      src={displayedPlanImage}

                      alt={`${project.name} ${activePlanTab === "floor" ? "Floor Plan" : "Master Plan"}`}

                      fill

                      unoptimized

                      className="object-contain object-center p-1"

                    />

                  </div>

                </div>

              )}

            </div>

          </div>

        </section>

      )}



      {/* 6. GALLERY SECTION (Only if images uploaded in Workspace) */}

      {project.galleryImages && project.galleryImages.length > 0 && (

        <ProjectGallery

          project={project}

          activeGalleryIndex={activeGalleryIndex}

          setActiveGalleryIndex={setActiveGalleryIndex}

          isGalleryHovered={isGalleryHovered}

          setIsGalleryHovered={setIsGalleryHovered}

          prevGallery={prevGallery}

          nextGallery={nextGallery}

        />

      )}



      {/* 7. GROWTH PILLARS SECTION (From Workspace Step 3) */}

      {growthPillars && growthPillars.pillars && growthPillars.pillars.length > 0 && (

        <section className="bg-white py-6 sm:py-8 lg:py-10 border-y border-gray-200/80">

          <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">

              {growthPillars.title && (

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#23753b] tracking-tight uppercase">

                  {growthPillars.title}

                </h2>

              )}

              {growthPillars.subtitle && (

                <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed">

                  {growthPillars.subtitle}

                </p>

              )}

            </div>



            <div className="flex overflow-x-auto scrollbar-hide gap-3.5 sm:gap-4 lg:gap-5 pb-3 sm:pb-0 lg:grid lg:grid-cols-5 lg:overflow-visible">

              {growthPillars.pillars.slice(0, 5).map((pillar, idx) => {

                const targetLink =

                  pillar.link ||

                  `/projects?search=${encodeURIComponent(pillar.title || "")}`;

                return (

                  <Link

                    key={idx}

                    href={targetLink}

                    className="p-3.5 sm:p-4 rounded-xl bg-[#fbfdfa] border border-gray-200/80 shadow-xs hover:shadow-xl hover:border-[#23753b] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between cursor-pointer shrink-0 w-[240px] sm:w-[260px] lg:w-auto"

                  >

                    <div>

                      {pillar.image && (

                        <div className="relative aspect-[16/11] rounded-lg overflow-hidden mb-3 shadow-xs border border-gray-200/80 bg-gray-100">

                          <Image

                            src={pillar.image}

                            alt={pillar.title}

                            fill

                            unoptimized

                            className="object-cover object-center group-hover:scale-105 transition-transform duration-700"

                          />

                        </div>

                      )}

                      <h3 className="text-sm sm:text-base font-bold text-gray-900 group-hover:text-[#23753b] transition-colors line-clamp-2 mb-2">

                        {pillar.title}

                      </h3>

                      <p className="text-xs text-gray-600 leading-relaxed line-clamp-3">

                        {pillar.description}

                      </p>

                    </div>

                    <div className="mt-3 pt-3 border-t border-gray-100">

                      <span className="text-[11px] font-bold text-[#23753b] group-hover:underline underline-offset-2">

                        Explore →

                      </span>

                    </div>

                  </Link>

                );

              })}

            </div>

          </div>

        </section>

      )}



      {/* 8. LOCATION ADVANTAGES & MAP SECTION */}

      {(project.embedMapUrl || (project.locationAdvantages && project.locationAdvantages.length > 0)) && (

        <ProjectLocation

          project={project}

          embedMapUrl={project.embedMapUrl}

          fallbackQuery={project.fallbackQuery}

        />

      )}



      {/* 9. OWNERSHIP STEPS SECTION (From Workspace Step 4) */}

      {ownership && ownership.steps && ownership.steps.length > 0 && (

        <section className="bg-white py-6 sm:py-8 lg:py-10 border-y border-gray-200/80">

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

            <div className="text-center max-w-2xl mx-auto mb-6 sm:mb-8">

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#23753b] tracking-tight uppercase">

                {ownership.title || "Your Journey to Ownership"}

              </h2>

            </div>



            <div className="max-w-5xl mx-auto">

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {ownership.steps.map((step, idx) => (

                  <div

                    key={idx}

                    className="relative p-6 rounded-2xl bg-[#f8faf8] border border-gray-200 hover:border-[#23753b]/30 transition-all hover:shadow-md group"

                  >

                    <div className="absolute -top-3 -left-3 w-10 h-10 rounded-full bg-[#23753b] text-white flex items-center justify-center font-bold text-sm shadow-lg border-4 border-white">

                      {step.step_number}

                    </div>

                    <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-2 mt-4">

                      {step.title}

                    </h3>

                    <p className="text-xs text-gray-600 leading-relaxed">

                      {step.description}

                    </p>

                    {step.duration && (

                      <div className="mt-3 pt-3 border-t border-gray-200">

                        <span className="text-[10px] font-semibold text-[#23753b] uppercase tracking-wider">

                          {step.duration}

                        </span>

                      </div>

                    )}

                  </div>

                ))}

              </div>



              <div className="mt-8 flex justify-center">

                <button

                  type="button"

                  onClick={() =>

                    triggerEnquiryModal({

                      propertyId: project.id,

                      propertyName: `${project.name} - Ownership Enquiry`,

                    })

                  }

                  className="px-6 py-3 bg-[#23753b] hover:bg-[#1b5e2f] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-sm transition-all cursor-pointer"

                >

                  {ownership.ctaText || "Enquire Now"}

                </button>

              </div>

            </div>

          </div>

        </section>

      )}



      {/* 10. VIRTUAL TOUR SECTION (From Workspace Step 2) */}

      {virtualTour && (virtualTour.url || virtualTour.image) && (

        <section className="bg-black text-white py-10 sm:py-12 lg:py-14 relative overflow-hidden">

          {virtualTour.image && (

            <div className="absolute inset-0 opacity-30">

              <Image

                src={virtualTour.image}

                alt={virtualTour.title || "Virtual Tour"}

                fill

                unoptimized

                className="object-cover"

              />

            </div>

          )}

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-4">

              {virtualTour.title || "Take A Virtual Tour"}

            </h2>

            {virtualTour.description && (

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto mb-8">

                {virtualTour.description}

              </p>

            )}

            {virtualTour.url && (

              <a

                href={virtualTour.url}

                target="_blank"

                rel="noopener noreferrer"

                className="inline-flex items-center gap-2 px-8 py-4 bg-[#70a83b] hover:bg-[#5c8c30] text-white font-bold text-xs uppercase tracking-wider rounded-lg shadow-xl transition-all"

              >

                <span>{virtualTour.ctaText || "Launch Virtual Tour"}</span>

                <span>→</span>

              </a>

            )}

          </div>

        </section>

      )}



      {/* 11. SIMILAR PROJECTS SECTION */}

      {similarProjects.length > 0 && (

        <SimilarProjects similarProjects={similarProjects} />

      )}



      {/* 12. PARALLEL 50/50: FAQ & HOME LOAN EMI CALCULATOR */}

      <section className="bg-[#f9faf7] py-10 sm:py-14 lg:py-16 border-t border-gray-200">

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-start">

            

            {/* 50% Left Column: FAQ Accordion */}

            <div className="w-full flex flex-col justify-between">

              <div>

                <div className="mb-5 sm:mb-6">

                  <span className="text-[11px] sm:text-xs font-bold text-[#23753b] tracking-wider uppercase bg-[#23753b]/10 px-3 py-1 rounded-full inline-block">

                    Project FAQ

                  </span>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mt-2.5 uppercase">

                    Frequently Asked Questions

                  </h2>

                  <p className="text-gray-600 text-xs sm:text-sm mt-1.5 leading-relaxed">

                    Clear answers to common questions about {project.name}.

                  </p>

                </div>



                <div className="space-y-3">

                  {displayFaqs.map((faq, idx) => {

                    const isOpen = openFaqIndex === idx;

                    return (

                      <div

                        key={idx}

                        className="rounded-xl border border-gray-200/90 bg-white overflow-hidden shadow-sm transition-all"

                      >

                        <button

                          type="button"

                          onClick={() => setOpenFaqIndex(isOpen ? null : idx)}

                          className="w-full px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between text-left transition-colors hover:bg-[#f8faf7]"

                        >

                          <span className="text-xs sm:text-sm font-bold text-gray-900 pr-4">

                            {faq.question}

                          </span>

                          <div

                            className={`shrink-0 w-6 h-6 sm:w-7 sm:h-7 rounded-full border-2 border-[#23753b] flex items-center justify-center transition-transform ${

                              isOpen ? "rotate-180 bg-[#23753b] text-white" : "bg-white text-[#23753b]"

                            }`}

                          >

                            <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-none stroke-current" strokeWidth={2.5} viewBox="0 0 24 24">

                              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />

                            </svg>

                          </div>

                        </button>



                        {isOpen && (

                          <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 bg-[#fbfdfa] animate-fadeIn">

                            {faq.answer}

                          </div>

                        )}

                      </div>

                    );

                  })}

                </div>

              </div>

            </div>



            {/* 50% Right Column: Fixed EMI Calculator */}

            <div className="w-full">

              <div className="mb-5 sm:mb-6">

                <span className="text-[11px] sm:text-xs font-bold text-[#23753b] tracking-wider uppercase bg-[#23753b]/10 px-3 py-1 rounded-full inline-block">

                  Financial Planning

                </span>

                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 tracking-tight mt-2.5 uppercase">

                  Home Loan EMI Calculator

                </h2>

                <p className="text-gray-600 text-xs sm:text-sm mt-1.5 leading-relaxed">

                  Calculate your estimated monthly installment and repayment schedule.

                </p>

              </div>



              <EmiCalculator

                projectName={project?.name}

                propertyId={project?.id}

                initialPrice={

                  typeof data?.asking_price === "number"

                    ? data.asking_price

                    : undefined

                }

              />

            </div>



          </div>

        </div>

      </section>

      {/* 13. LIVE NEWS & ARTICLES SECTION */}
      <NewsArticlesSection />

    </div>

  );

}

