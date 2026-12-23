/** Fallback Edge Mashobra content when DomainContent API is empty. */
import { hoablImages } from "./hoabl-images";

export const siteData = {
  brand: {
    name: "The Ridge Mashobra",
    tagline: "Mashobra · Shimla",
  },
  hero: {
    eyebrow: "A journey to Mashobra",
    title: "The Edge",
    subtitle:
      "Private Himalayan residences shaped around orchards, deodar forests and unhurried mountain light.",
    stats: [
      { value: "3 & 4 BHK", label: "Villas" },
      { value: "₹ 9.27 CR ++", label: "Starting" },
      { value: "2028", label: "Completion" },
      { value: "P52800047713", label: "MahaRERA" },
    ],
  },
  overview: {
    kicker: "01 · The vision",
    title: "A rarer rhythm of life",
    lead: "An ultra-luxury plotted development where architecture meets the enduring beauty of the Himalayas.",
    body: "The Edge by The House of Abhinandan Lodha is envisioned as a premium second-home destination in Mashobra, offering the freedom to create a custom villa within a resort-style environment.",
    highlights: [
      "Apple orchards and deodar forests",
      "Low-density living with greater privacy",
      "Panoramic Himalayan outlooks",
      "Gated, resort-inspired community",
      "Customisable villas on private plots",
    ],
  },
  pricing: {
    kicker: "02 · Residences",
    title: "Considered proportions. Clear value.",
    note: "Prices are indicative and subject to applicable taxes, charges and availability.",
    rows: [
      {
        residence: "3 BHK Villa",
        area: "2,700 – 2,900 sq. ft.",
        price: "₹ 9.27 CR ++",
      },
      {
        residence: "4 BHK Villa",
        area: "3,500 – 3,700 sq. ft.",
        price: "₹ 11.52 CR ++",
      },
    ],
  },
  plans: {
    kicker: "03 · Floor plans",
    title: "Space, shaped for retreat",
    body: "Explore expansive layouts conceived for privacy, natural light and seamless indoor-outdoor living.",
  },
  gallery: {
    kicker: "04 · Gallery",
    title: "A landscape worth returning to",
    captions: ["Deodar horizon", "The orchard walk", "Mountain quiet"],
  },
  amenities: {
    kicker: "05 · Amenities",
    title: "Everyday rituals, elevated",
    items: [
      { title: "The Clubhouse", note: "A refined social address" },
      { title: "Heated Pool", note: "All-season mountain leisure" },
      { title: "Concierge", note: "Attentive, discreet service" },
      { title: "Private Gardens", note: "Landscaped quiet spaces" },
      { title: "Sports Arena", note: "Wellness in the open air" },
    ],
  },
  connectivity: {
    kicker: "06 · Connectivity",
    title: "Secluded, never disconnected",
    places: [
      { place: "Mall Road, Shimla", time: "30 min" },
      { place: "Kufri", time: "10 km · 25 min" },
      { place: "Naldehra Golf Course", time: "11 km" },
      { place: "Himachal Pradesh University", time: "10 km" },
    ],
  },
  tour: {
    kicker: "07 · Virtual tour",
    title: "Step into the landscape",
    note: "Virtual experience available on request",
  },
  developer: {
    kicker: "08 · The developer",
    title: "Land, reimagined as legacy",
    lead: "The House of Abhinandan Lodha is reshaping land ownership through technology, trust and thoughtfully curated destinations.",
    body: "The House of Abhinandan Lodha is transforming land buying into a transparent, secure, and technologically advanced experience. With curated branded land developments across India's most sought-after locations, HOABL brings generational wealth creation within reach.",
    mark: "HOABL",
  },
  offices: [
    {
      title: "Corporate Office",
      address:
        "Lodha Excelus, Apollo Mills Compound, NM Joshi Marg, Mahalaxmi, Mumbai - 400011, Maharashtra",
    },
    {
      title: "Experience Gallery — Shimla",
      address: "The Edge Experience Centre, Mashobra, Shimla - 171007, Himachal Pradesh",
    },
    {
      title: "Sales Gallery — Delhi NCR",
      address: "Golf Course Road, Sector 54, Gurugram - 122002, Haryana",
    },
  ],
  journey: [
    {
      step: "01",
      time: "2 mins",
      title: "Explore and Inquire",
      description:
        "Browse our exclusive project listings and tell us your preference.",
    },
    {
      step: "02",
      time: "15 mins",
      title: "Schedule a Virtual Call",
      description:
        "Book a virtual consultation and get expert guidance from the comfort of your home.",
    },
    {
      step: "03",
      time: "2 mins",
      title: "Secure Your Unit",
      description:
        "Reserve your unit instantly through a secure online process.",
    },
    {
      step: "04",
      time: "",
      title: "Sit Back and Relax",
      description:
        "Your dedicated relationship manager handles everything, from paperwork to possession.",
    },
  ],
  whyBrandedLand: [
    {
      title: "Appreciates with Assurance",
      description:
        "Strategically located and expertly developed, branded land grows in value with confidence.",
      image: hoablImages.brandedLand.chart,
    },
    {
      title: "Build a Legacy",
      description:
        "Future-ready land from a trusted brand built to preserve and grow wealth across generations.",
      image: hoablImages.brandedLand.key,
    },
    {
      title: "Limitless Potential",
      description:
        "From dream homes to retreats, branded land comes ready with infrastructure and legal clarity.",
      image: hoablImages.brandedLand.infinity,
    },
    {
      title: "Secure and Stable",
      description:
        "100% legally verified, clear titles with complete transparency and zero bureaucratic hurdles.",
      image: hoablImages.brandedLand.lock,
    },
  ],
};
