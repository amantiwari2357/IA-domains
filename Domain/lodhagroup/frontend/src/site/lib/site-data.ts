import { m3mImages } from "./m3m-images";
import { hoablImages } from "./hoabl-images";

export const siteData = {
  brand: {
    name: "Lodha Group",
    tagline: "Luxury Real Estate Developer",
  },
  hero: {
    eyebrow: "In The Spotlight",
    title: "Shaping Dreams",
    titleAccent: "Into Masterpieces",
    subtitle:
      "At Lodha, we turn aspirations into reality. From awe-inspiring residences to cutting-edge commercial hubs, we shape more than just buildings — we shape dreams.",
    video: m3mImages.hero.video,
    poster: m3mImages.hero.poster,
  },
  stats: [
    { value: "5000+", label: "acres of land bank" },
    { value: "100+", label: "landmark projects" },
    { value: "50+", label: "cities & towns" },
    { value: "100K+", label: "homes delivered" },
    { value: "40+", label: "years of trust" },
  ],
  promises: [
    {
      title: "Residential",
      description:
        "Elegant living spaces designed for modern families across Mumbai, Pune, and Bengaluru.",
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
  /** Fallback cards when domain projects API is empty. Prefer live API. */
  featured: [] as Array<{
    badge: string;
    name: string;
    location: string;
    tagline: string;
    image: string;
    logo: string;
  }>,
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
  trustedByIcons: [] as Array<{
    name: string;
    title: string;
    quote: string;
    image: string;
  }>,
  videoTestimonials: [] as Array<{
    name: string;
    role: string;
    image: string;
    video: string;
  }>,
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
  /** Fallback only — FlagshipLandmarks prefers domain projects API. */
  flagship: [] as Array<{
    name: string;
    location: string;
    description: string;
    image: string;
  }>,
  faqs: [
    {
      question: "What types of properties does Lodha Group offer?",
      answer:
        "Lodha Group offers luxury residential apartments, villas, retail, and commercial spaces across major Indian cities including Mumbai, Pune, Bengaluru, and Hyderabad.",
    },
    {
      question: "Are Lodha projects RERA-approved?",
      answer:
        "Yes, eligible Lodha projects are RERA-registered with complete legal documentation for a transparent buying experience.",
    },
    {
      question: "What support does Lodha offer to NRI buyers?",
      answer:
        "We offer virtual site visits, legal guidance, documentation assistance, and dedicated relationship managers for NRI investors.",
    },
    {
      question: "What makes Lodha different from other developers?",
      answer:
        "Lodha combines iconic design, strong delivery track record, and customer-first processes across India's premium real estate markets.",
    },
    {
      question: "How does Lodha deliver long-term value to investors?",
      answer:
        "Strategic locations, quality construction, and lasting brand value help customers benefit from appreciation and lifestyle legacy.",
    },
  ],
  offices: [
    {
      title: "Corporate Office",
      address: "Lodha Excelus, N.M. Joshi Marg, Mahalaxmi, Mumbai, Maharashtra",
    },
    {
      title: "Sales Gallery — Mumbai",
      address: "Lodha Experience Centre, Mumbai",
    },
  ],
  footerProjects: [
    "Lodha Park",
    "Lodha World Towers",
    "Lodha Belmondo",
    "Lodha Meridian",
  ],
  footerLocations: [
    "Projects in Mumbai",
    "Projects in Pune",
    "Projects in Bengaluru",
    "Residential in Mumbai",
  ],
};

/** Contact / enquiry form project dropdown options */
export const enquiryProjects = [
  "Lodha Park",
  "Lodha World Towers",
  "Lodha Belmondo",
  "Lodha Meridian",
];

