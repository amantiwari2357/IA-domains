import type { UniversalThemeArchitecture } from "@investoravenue/theme-types";

export const ThemeALuxuryEditorial: UniversalThemeArchitecture = {
  manifest: {
    schemaVersion: "1.0.0",
    themeId: "luxury-editorial",
    name: "Luxury Editorial",
    version: "1.0.0",
    description: "High-fashion real estate architecture with full-bleed hero, minimal floating nav, and asymmetric project showcase.",
    author: "Investors Avenue Design Group",
    tags: ["luxury", "editorial", "asymmetric", "dark-gold"],
    category: "luxury",
  },
  tokens: {
    colors: {
      primary: "#0a0310",
      accent: "#c9a227",
      secondary: "#1f102c",
      background: "#08020d",
      surface: "#120819",
      surfaceMuted: "#190c24",
      text: "#ffffff",
      textMuted: "#948a9c",
      border: "rgba(255,255,255,0.12)",
      buttonBg: "#c9a227",
      buttonText: "#0a0310",
    },
    typography: {
      displayFont: "serif",
      bodyFont: "sans",
      fontFamilyDisplay: "'Playfair Display', Georgia, serif",
      scale: "editorial",
      headingTracking: "tracking-tight",
      bodyLeading: "leading-relaxed",
    },
    spacing: {
      sectionGap: "luxury",
      containerPadding: "wide",
      cardGap: "lg",
    },
    radii: {
      sm: "0.5rem",
      md: "1rem",
      lg: "1.5rem",
      full: "9999px",
      card: "1.5rem",
      button: "9999px",
    },
  },
  layout: {
    variant: "contained",
    maxWidth: "max-w-6xl",
    shellStyle: "dark",
    noiseTexture: true,
    pageHeaderOverlap: true,
  },
  header: {
    variant: "minimal-floating",
    sticky: true,
    blur: true,
    showBrandName: true,
    logoPlacement: "left",
    topBar: { enabled: false, showPhone: false, showEmail: false, showWorkingHours: false },
    ctaButton: {
      enabled: true,
      label: "Enquire Now",
      action: "open-inquiry",
      variant: "accent",
    },
    mobileNavigation: "drawer",
  },
  footer: {
    variant: "minimal-editorial",
    showNewsletter: false,
    showSocialIcons: true,
    showReraDisclaimer: true,
    columns: [],
    copyrightNotice: "All rights reserved. Designed for distinguished connoisseurs.",
  },
  templates: {
    home: {
      id: "home",
      name: "Luxury Editorial Homepage",
      rootNodes: [
        {
          id: "hero-editorial",
          type: "Hero",
          props: {
            variant: "editorial-fullbleed",
            eyebrow: "A Legacy in Bespoke Living",
            ctaPrimaryLabel: "Schedule Private Viewing",
            ctaSecondaryLabel: "Discover Portfolio",
          },
          bindings: {
            title: "domain.name || 'Iconic Living'",
            subtitle: "domain.meta.description || 'Rare architectural landmarks curated for discerning homeowners.'",
          },
        },
        {
          id: "stats-editorial",
          type: "StatsGrid",
          props: {
            variant: "editorial-minimal",
          },
        },
        {
          id: "projects-asymmetric",
          type: "ProjectGrid",
          props: {
            layout: "asymmetric-editorial",
            eyebrow: "The Flagship Collection",
            subtitle: "Staggered architectural showcases with bespoke specifications.",
            limit: 6,
          },
          bindings: {
            title: "'Landmark Portfolios by ' + domain.name",
          },
        },
        {
          id: "editorial-feature-split",
          type: "FeatureSplit",
          props: {
            variant: "editorial",
            eyebrow: "Art of Space",
            title: "Sculpted Spaces, Enduring Legacies",
            subtitle: "Every residence is envisioned as a private sanctuary of rare stone finishes, double-height ceilings, and panoramic urban vistas.",
            image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1200&auto=format&fit=crop",
            bullets: [
              "Private elevator vestibules for total seclusion",
              "Biophilic terraces overlooking prime manicured greens",
              "Bespoke concierge management available round the clock",
            ],
            buttonLabel: "Explore Design Ethos",
          },
        },
        {
          id: "inquiry-card",
          type: "InquiryBanner",
          props: {
            variant: "luxury-card",
            buttonLabel: "Request Private Dossier",
          },
          bindings: {
            title: "'Experience Unmatched Refinement with ' + domain.name",
            subtitle: "'Connect with our senior private wealth director for priority floor allocation.'",
          },
        },
      ],
    },
    projects: {
      id: "projects",
      name: "Luxury Portfolio Showcase",
      rootNodes: [
        {
          id: "projects-hero",
          type: "Hero",
          props: {
            variant: "editorial-fullbleed",
            eyebrow: "Private Residences & Estates",
            ctaPrimaryLabel: "Filter by Typology",
            ctaSecondaryLabel: "Contact Curator",
          },
          bindings: {
            title: "'The Portfolio of ' + domain.name",
            subtitle: "'Browse our complete curations of RERA-certified luxury towers, penthouses, and bespoke estates.'",
          },
        },
        {
          id: "all-projects-grid",
          type: "ProjectGrid",
          props: {
            layout: "asymmetric-editorial",
            eyebrow: "Complete Catalog",
            subtitle: "Curated residential developments and landmark investments.",
            limit: 20,
          },
          bindings: {
            title: "'All Signature Developments'",
          },
        },
        {
          id: "projects-inquiry-banner",
          type: "InquiryBanner",
          props: {
            variant: "luxury-card",
            buttonLabel: "Speak to Portfolio Manager",
          },
          bindings: {
            title: "'Require a Personalized Portfolio Curation?'",
            subtitle: "'Receive bespoke financial appraisals and floor inventory tailored to your criteria.'",
          },
        },
      ],
    },
    "project-detail": {
      id: "project-detail",
      name: "Luxury Project Experience",
      rootNodes: [
        {
          id: "project-detail-hero",
          type: "ProjectDetailHero",
          props: {
            variant: "editorial-hero",
          },
        },
        {
          id: "project-specs",
          type: "SpecsGrid",
          props: {
            variant: "editorial-specs",
          },
        },
        {
          id: "project-feature",
          type: "FeatureSplit",
          props: {
            variant: "editorial",
            eyebrow: "Craft & Detail",
            title: "Unrivaled Architectural Purity",
            subtitle: "Experience spaces sculpted by international master planners with expansive glass facades and refined finishes.",
            image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=1200&auto=format&fit=crop",
            bullets: [
              "Master suites with dedicated walk-in dressing areas",
              "Italian marble flooring throughout expansive living suites",
              "Smart integrated climate automation and acoustic insulation",
            ],
          },
        },
        {
          id: "project-amenities",
          type: "AmenitiesGrid",
          props: {
            variant: "editorial-amenities",
          },
        },
        {
          id: "project-floorplans",
          type: "FloorPlanViewer",
          props: {
            variant: "editorial-plans",
          },
        },
        {
          id: "detail-inquiry-banner",
          type: "InquiryBanner",
          props: {
            variant: "luxury-card",
            buttonLabel: "Schedule Private Residence Viewing",
          },
          bindings: {
            title: "'Secure Priority Allocation in this Landmark'",
            subtitle: "'Private slots available for distinguished connoisseurs. Download pricing sheets and brochure.'",
          },
        },
      ],
    },
    about: {
      id: "about",
      name: "About Luxury Heritage",
      rootNodes: [
        {
          id: "about-hero",
          type: "Hero",
          props: {
            variant: "editorial-fullbleed",
            eyebrow: "Heritage & Philosophy",
            ctaPrimaryLabel: "Explore Milestones",
            ctaSecondaryLabel: "Corporate Governance",
          },
          bindings: {
            title: "'The Legacy of ' + domain.name",
            subtitle: "'Redefining contemporary urban living through timeless design, uncompromising craftsmanship, and enduring integrity.'",
          },
        },
        {
          id: "about-stats",
          type: "StatsGrid",
          props: {
            variant: "editorial-minimal",
          },
        },
        {
          id: "about-feature-vision",
          type: "FeatureSplit",
          props: {
            variant: "editorial",
            eyebrow: "Our Ethos",
            title: "A Commitment to Iconic Excellence",
            subtitle: "For over four decades, we have continuously elevated India's skyline with master-planned landmarks that stand as monuments to luxury.",
            image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200&auto=format&fit=crop",
            bullets: [
              "Uncompromising structural engineering standards",
              "Collaboration with globally renowned architects",
              "100% statutory adherence and delivery assurance",
            ],
          },
        },
        {
          id: "about-inquiry",
          type: "InquiryBanner",
          props: {
            variant: "luxury-card",
            buttonLabel: "Connect With Our Advisory",
          },
          bindings: {
            title: "'Join a Community of Discerning Owners'",
            subtitle: "'Learn more about our vision, upcoming developments, and priority allocations.'",
          },
        },
      ],
    },
    contact: {
      id: "contact",
      name: "Luxury Concierge & Contact",
      rootNodes: [
        {
          id: "contact-hero",
          type: "Hero",
          props: {
            variant: "editorial-fullbleed",
            eyebrow: "Private Advisory Desk",
            ctaPrimaryLabel: "Book Consultation",
            ctaSecondaryLabel: "Call Concierge",
          },
          bindings: {
            title: "'Connect with ' + domain.name",
            subtitle: "'Our dedicated client directors are on standby to provide confidential guidance and private project tours.'",
          },
        },
        {
          id: "contact-cards",
          type: "ContactCards",
          props: {
            variant: "editorial-cards",
          },
        },
        {
          id: "contact-inquiry",
          type: "InquiryBanner",
          props: {
            variant: "luxury-card",
            buttonLabel: "Submit Confidential Inquiry",
          },
          bindings: {
            title: "'Request Immediate Callback'",
            subtitle: "'Leave your details for an exclusive consultation with our senior development advisory team.'",
          },
        },
      ],
    },
  },
  seo: {
    titleTemplate: "%s | Ultra Luxury Real Estate",
    openGraphType: "website",
    twitterCard: "summary_large_image",
    enableJsonLd: true,
    organizationType: "RealEstateAgent",
  },
};
