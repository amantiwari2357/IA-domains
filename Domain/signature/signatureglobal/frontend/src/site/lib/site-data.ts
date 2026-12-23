import { m3mImages } from "./m3m-images";
import { hoablImages } from "./hoabl-images";

export const siteData = {
  brand: {
    name: "Signature Global",
    tagline: "Luxury Real Estate Developer",
  },
  hero: {
    eyebrow: "In The Spotlight",
    title: "Shaping Dreams",
    titleAccent: "Into Masterpieces",
    subtitle:
      "At Signature Global, we turn aspirations into reality. From awe-inspiring residences to cutting-edge commercial hubs, we shape more than just buildings — we shape dreams.",
    video: m3mImages.hero.video,
    poster: m3mImages.hero.poster,
  },
  stats: [
    { value: "3000+", label: "acres of prime land bank" },
    { value: "66", label: "iconic projects" },
    { value: "2279K+", label: "Sq. M delivered" },
    { value: "3716K+", label: "Sq. M under construction" },
    { value: "120K+", label: "strong M3M family" },
  ],
  promises: [
    {
      title: "Residential",
      description:
        "Elegant living spaces designed for modern families across Gurugram, Delhi NCR, and Noida.",
    },
    {
      title: "Retail",
      description:
        "Spaces where businesses and customers seamlessly connect at prime commercial destinations.",
    },
    {
      title: "Offices",
      description:
        "Business environments that inspire success and productivity in world-class commercial hubs.",
    },
    {
      title: "Expert Support",
      description:
        "Every step from exploration to possession is supported by specialists through an end-to-end digital process.",
    },
  ],
  featured: [
    {
      badge: "Retail",
      name: "M3M Jewel",
      location: "Sector 25, MG Road, Gurugram",
      tagline: "Premium retail destination on Gurugram's most coveted address.",
      image: m3mImages.iconic.jewel,
      logo: m3mImages.iconic.jewelLogo,
    },
    {
      badge: "Residential",
      name: "M3M Mansion",
      location: "Sector 113, SCDA, Dwarka Expressway, Delhi NCR",
      tagline: "Ultra-luxury residences redefining skyline living in Delhi NCR.",
      image: m3mImages.iconic.mansion,
      logo: m3mImages.iconic.mansionLogo,
    },
    {
      badge: "Residential",
      name: "M3M Altitude",
      location: "Sector 65, Gurugram",
      tagline: "Premium residences crafted for those who aspire to live above it all.",
      image: m3mImages.iconic.altitude,
      logo: m3mImages.iconic.altitudeLogo,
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
  testimonials: [
    { name: "Sanjay Batra", role: "Entrepreneur, Faridabad" },
    { name: "Manya Verma", role: "Senior Analyst, IT" },
    { name: "Pankaj Khandelia", role: "Senior Partner, PwC" },
    { name: "Paras Pant", role: "Strategy, Google Singapore" },
    { name: "Mr. Akshit Garg", role: "Director, Core Metal Krafts" },
    { name: "Prithvinath Malhotra", role: "Pilot, Qatar" },
  ],
  trustedByIcons: [
    {
      name: "Ms. Seema Khurana",
      title: "Homeowner, M3M Crown",
      quote:
        "Living at M3M Crown has been an empowering journey — quality, trust, and a home we’re proud of.",
      image: m3mImages.testimonials.seemaKhurana,
    },
    {
      name: "Ms. Soniya Dutta",
      title: "Investor, M3M Broadway",
      quote:
        "Investing with M3M gave me clarity and confidence — premium spaces backed by a brand I trust.",
      image: m3mImages.testimonials.soniyaDutta,
    },
    {
      name: "Mr. Manish Kr. Gupta",
      title: "Resident, M3M The Cullinan",
      quote:
        "M3M delivers iconic architecture and a lifestyle that truly matches the promise.",
      image: m3mImages.testimonials.manishGupta,
    },
    {
      name: "Mr. Sunny Kapoor",
      title: "Resident, M3M Skylofts",
      quote:
        "Excellence in every detail — that’s what sets M3M apart.",
      image: m3mImages.testimonials.sunnyKapoor,
    },
  ],
  videoTestimonials: [
    {
      name: "Ms. Seema Khurana",
      role: "Residential · M3M Crown",
      image: m3mImages.testimonials.seemaKhurana,
      video: "/video/seema-khurana-crown-1.mp4",
    },
    {
      name: "Ms. Soniya Dutta",
      role: "Commercial · M3M Broadway",
      image: m3mImages.testimonials.soniyaDutta,
      video: "/video/soniya-dutta-broadway-2.mp4",
    },
    {
      name: "Mr. Manish Kr. Gupta",
      role: "Residential · M3M The Cullinan",
      image: m3mImages.testimonials.manishGupta,
      video: "/video/Mr-manish-kr-gupta-3.mp4",
    },
    {
      name: "Mr. Sunny Kapoor",
      role: "Residential · M3M Skylofts",
      image: m3mImages.testimonials.sunnyKapoor,
      video: "/video/mr-sunny-kapoor-4.mp4",
    },
    {
      name: "Mr. Rajan",
      role: "Residential · M3M The Line Avenue",
      image: m3mImages.testimonials.mrRajan,
      video: "/video/mr-rajan-line-5.mp4",
    },
    {
      name: "Mr. Minhas",
      role: "Residential · M3M Soulitude",
      image: m3mImages.testimonials.mrMinhas,
      video: "/video/mr-minhas-soulitude-6.mp4",
    },
    {
      name: "Sharma Family",
      role: "Residential · M3M Antalya Hills",
      image: m3mImages.testimonials.sharmaFamily,
      video: "/video/antalya-hill-sharma-7.mp4",
    },
    {
      name: "Mr. Parmod Satija",
      role: "Residential · M3M Cullinan Emporium",
      image: m3mImages.testimonials.manishGupta,
      video: "/video/mr-parmood-satija-the-cullinan-emporium.mp4",
    },
    {
      name: "Mr. Satyapal Singh",
      role: "Residential · M3M The Line Avenue",
      image: m3mImages.testimonials.mrRajan,
      video: "/video/mr-satyapal-singh-the-line-avenue.mp4",
    },
    {
      name: "Mr. Tarun",
      role: "Residential · M3M Heights",
      image: m3mImages.testimonials.sunnyKapoor,
      video: "/video/mr-tarun-m3m-heights.mp4",
    },
    {
      name: "Ms. Komal Kumar",
      role: "Residential · M3M Mansion",
      image: m3mImages.testimonials.seemaKhurana,
      video: "/video/ms-komal-kumar-m3m-mansion.mp4",
    },
    {
      name: "Ms. Nupur",
      role: "Residential · M3M Heights",
      image: m3mImages.testimonials.soniyaDutta,
      video: "/video/ms-nupur-m3m-heights.mp4",
    },
  ],
  whyLegacy: [
    {
      title: "Customer Delight",
      description:
        "Customer delight is at the very core of our vision. We strive to be the best in every project we develop.",
    },
    {
      title: "Thoughtful Design",
      description:
        "Our spaces blend thoughtful design, modern technology, and timeless elegance for modern living.",
    },
    {
      title: "Limitless Potential",
      description:
        "From dream homes to commercial hubs, our developments come ready with infrastructure and legal clarity.",
    },
    {
      title: "Secure and Stable",
      description:
        "Legally vetted, tangible, and resilient developments that stand strong in any market.",
    },
    {
      title: "Dual Value",
      description:
        "Our properties offer potential rental income and act as powerful collateral assets for investors.",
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
        "Legally vetted, tangible, and resilient branded land stands strong in any market.",
      image: hoablImages.brandedLand.lock,
    },
    {
      title: "Dual value of Land",
      description:
        "Branded land not only offers potential rental income but also acts as a powerful collateral asset.",
      image: hoablImages.brandedLand.scales,
    },
  ],
  flagship: [
    {
      name: "M3M The Cullinan",
      location: "Sector 94, Noida",
      description: "Ultra-luxury residences in Noida's most prestigious address.",
      image: m3mImages.iconic.cullinan,
    },
    {
      name: "M3M Golf Hills",
      location: "Sector 79, Gurugram",
      description: "Premium low-rise living surrounded by lush green landscapes.",
      image: m3mImages.verticals.residential,
    },
    {
      name: "M3M Antalya Hills",
      location: "Sector 79, Gurugram",
      description: "Premium low-rise residential development now open for possession.",
      image: m3mImages.trending.antalyaHills,
    },
    {
      name: "M3M Crown",
      location: "Sector 59, Gurugram",
      description: "Landmark luxury residences in the heart of Gurugram.",
      image: m3mImages.verticals.retail,
    },
    {
      name: "M3M Broadway",
      location: "Sector 71, Gurugram",
      description: "Integrated retail and commercial destination for modern businesses.",
      image: m3mImages.verticals.office,
    },
    {
      name: "M3M City of Dreams",
      location: "Sector 36, Panipat",
      description: "A master development shaping Panipat as a key real estate hub.",
      image: m3mImages.trending.oneAtmosphere,
    },
  ],
  faqs: [
    {
      question: "What types of properties does M3M India offer?",
      answer:
        "M3M India offers residential apartments, retail spaces, office spaces, serviced apartments, and leasing options across Gurugram, Delhi NCR, Noida, and Panipat.",
    },
    {
      question: "Are M3M projects RERA-approved?",
      answer:
        "Yes, all eligible M3M projects are RERA-approved with complete legal documentation, ensuring a fully transparent and secure buying experience.",
    },
    {
      question: "What support does M3M offer to NRI buyers?",
      answer:
        "We offer full support including virtual site visits, legal guidance, documentation assistance, and a dedicated relationship manager for NRI investors.",
    },
    {
      question: "What makes M3M different from other developers?",
      answer:
        "M3M brings together technology, trust, and transparency with tech-enabled services like digital bookings, verified documents, and real-time updates for a seamless ownership journey.",
    },
    {
      question: "How does M3M deliver long-term value to investors?",
      answer:
        "We invest in strategic growth destinations, ensure legal compliance, and build strong infrastructure — helping customers benefit from appreciation and lasting legacy.",
    },
  ],
  offices: [
    {
      title: "Corporate Office",
      address:
        "41st Floor, Tower-1, M3M International Financial Center, Sector-66, Golf Course Road (Extn.), Gurugram-122101, Haryana",
    },
    {
      title: "Sales Gallery — Gurugram",
      address: "Level 39, M3M IFC, Sector 66, Gurugram - 122101, Haryana",
    },
    {
      title: "Sales Gallery — Noida",
      address:
        "M3M Experia Sales Gallery, Sector 126, Noida - 201301, Uttar Pradesh",
    },
  ],
  footerProjects: [
    "M3M Jewel",
    "M3M Mansion",
    "M3M Altitude",
    "M3M The Cullinan",
    "M3M Crown",
    "M3M Golf Hills",
    "M3M Antalya Hills",
    "M3M Broadway",
    "M3M City of Dreams",
  ],
  footerLocations: [
    "Projects in Gurugram",
    "Projects in Delhi",
    "Projects in Noida",
    "Projects in Panipat",
    "Residential in Gurugram",
    "Retail in Delhi NCR",
  ],
};

/** Contact / enquiry form project dropdown options */
export const enquiryProjects = [
  "M3M Brabus Residences",
  "M3M Jewel",
  "M3M Mansion",
  "M3M Altitude",
  "M3M The Cullinan",
  "M3M Golf Hills",
  "M3M Antalya Hills",
  "M3M Crown",
  "M3M Broadway",
  "M3M City of Dreams",
];
