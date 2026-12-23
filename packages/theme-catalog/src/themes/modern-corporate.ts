import type { UniversalThemeArchitecture } from "@investoravenue/theme-types";

export const ThemeBModernCorporate: UniversalThemeArchitecture = {
  manifest: {
    schemaVersion: "1.0.0",
    themeId: "modern-corporate",
    name: "Modern Corporate",
    version: "1.0.0",
    description: "Structured corporate architecture with two-tier utility header, split-screen hero, 3-column project grid, and 4-column directory footer.",
    author: "Investors Avenue Design Group",
    tags: ["corporate", "enterprise", "grid", "high-trust", "blue"],
    category: "corporate",
  },
  tokens: {
    colors: {
      primary: "#070b14",
      accent: "#2563eb",
      secondary: "#1e293b",
      background: "#050811",
      surface: "#0c1424",
      surfaceMuted: "#111c33",
      text: "#ffffff",
      textMuted: "#94a3b8",
      border: "rgba(255,255,255,0.10)",
      buttonBg: "#2563eb",
      buttonText: "#ffffff",
    },
    typography: {
      displayFont: "sans",
      bodyFont: "sans",
      fontFamilyDisplay: "'Inter', system-ui, sans-serif",
      scale: "normal",
      headingTracking: "tracking-tight",
      bodyLeading: "leading-normal",
    },
    spacing: {
      sectionGap: "normal",
      containerPadding: "normal",
      cardGap: "md",
    },
    radii: {
      sm: "0.375rem",
      md: "0.5rem",
      lg: "0.75rem",
      full: "9999px",
      card: "0.75rem",
      button: "0.5rem",
    },
  },
  layout: {
    variant: "contained",
    maxWidth: "max-w-7xl",
    shellStyle: "dark",
    noiseTexture: false,
    pageHeaderOverlap: false,
  },
  header: {
    variant: "corporate-topbar",
    sticky: true,
    blur: true,
    showBrandName: true,
    logoPlacement: "left",
    topBar: {
      enabled: true,
      showPhone: true,
      showEmail: true,
      showWorkingHours: true,
      announcementText: "Official Developer Partner Portal",
    },
    ctaButton: {
      enabled: true,
      label: "Schedule Site Visit",
      action: "open-inquiry",
      variant: "primary",
    },
    mobileNavigation: "dropdown",
  },
  footer: {
    variant: "corporate-multi-column",
    showNewsletter: true,
    showSocialIcons: true,
    showReraDisclaimer: true,
    columns: [],
    copyrightNotice: "All rights reserved. Corporate real estate portfolio.",
  },
  templates: {
    home: {
      id: "home",
      name: "Corporate Homepage",
      rootNodes: [
        {
          id: "hero-corporate",
          type: "Hero",
          props: {
            variant: "corporate-split",
            eyebrow: "Official Portfolio & Sales Portal",
            ctaPrimaryLabel: "Schedule Consultation",
            ctaSecondaryLabel: "View All Projects",
          },
          bindings: {
            title: "'Premier Developments by ' + domain.name",
            subtitle: "domain.meta.description || 'Access verified residential towers, integrated masterplans, and commercial complexes.'",
          },
        },
        {
          id: "stats-corporate",
          type: "StatsGrid",
          props: {
            variant: "corporate-cards",
            eyebrow: "Proven Market Performance",
          },
          bindings: {
            title: "'The Track Record of ' + domain.name",
          },
        },
        {
          id: "projects-corporate",
          type: "ProjectGrid",
          props: {
            layout: "corporate-grid",
            eyebrow: "Current Live Developments",
            subtitle: "Explore RERA-approved residential towers and Grade-A office spaces with transparent pricing.",
            limit: 6,
          },
          bindings: {
            title: "'Active Properties by ' + domain.name",
          },
        },
        {
          id: "corporate-feature-split",
          type: "FeatureSplit",
          props: {
            variant: "corporate",
            eyebrow: "Engineering Excellence",
            title: "Institutional Delivery & Quality Standards",
            subtitle: "Engineered with precision and executed with zero compromise on timelines and structural longevity.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
            bullets: [
              "Grade-A seismic-resistant construction technology",
              "100% compliant RERA filings and verified titles",
              "Smart building management with solar-powered microgrids",
            ],
            buttonLabel: "Read Corporate Overview",
          },
        },
        {
          id: "inquiry-full",
          type: "InquiryBanner",
          props: {
            variant: "corporate-full",
            buttonLabel: "Book Immediate Visit",
          },
          bindings: {
            title: "'Speak with a Dedicated ' + domain.name + ' Representative'",
            subtitle: "'Our sales advisors are available 7 days a week for on-site guided visits and booking assistance.'",
          },
        },
      ],
    },
    projects: {
      id: "projects",
      name: "Corporate Directory & Listing",
      rootNodes: [
        {
          id: "corporate-projects-hero",
          type: "Hero",
          props: {
            variant: "corporate-split",
            eyebrow: "Verified Property Directory",
            ctaPrimaryLabel: "Filter Developments",
            ctaSecondaryLabel: "Request Price List",
          },
          bindings: {
            title: "'Real Estate Projects by ' + domain.name",
            subtitle: "'Browse official inventory across prime corridors with verified RERA approvals, unit configurations, and construction updates.'",
          },
        },
        {
          id: "corporate-all-projects-grid",
          type: "ProjectGrid",
          props: {
            layout: "corporate-grid",
            eyebrow: "Complete Listings",
            subtitle: "Verified residential and commercial property inventory.",
            limit: 20,
          },
          bindings: {
            title: "'All Verified Developments'",
          },
        },
        {
          id: "corporate-projects-inquiry",
          type: "InquiryBanner",
          props: {
            variant: "corporate-full",
            buttonLabel: "Download Complete Price Matrix",
          },
          bindings: {
            title: "'Need Assistance Comparing Projects?'",
            subtitle: "'Our corporate advisory desk provides comparative ROI analytics and floor plan catalogs.'",
          },
        },
      ],
    },
    "project-detail": {
      id: "project-detail",
      name: "Corporate Project Overview",
      rootNodes: [
        {
          id: "corporate-detail-hero",
          type: "ProjectDetailHero",
          props: {
            variant: "corporate-hero",
          },
        },
        {
          id: "corporate-specs",
          type: "SpecsGrid",
          props: {
            variant: "corporate-specs",
          },
        },
        {
          id: "corporate-detail-feature",
          type: "FeatureSplit",
          props: {
            variant: "corporate",
            eyebrow: "Project Architecture",
            title: "Master Planned for Superior Living & Commerce",
            subtitle: "Constructed with cutting-edge engineering and thoughtful urban planning, featuring wide access corridors and sustainable infrastructure.",
            image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=1200&auto=format&fit=crop",
            bullets: [
              "LEED certified energy-efficient building envelope",
              "High-speed passenger and service elevators",
              "Multi-tier 24/7 security with automated number plate recognition",
            ],
          },
        },
        {
          id: "corporate-amenities",
          type: "AmenitiesGrid",
          props: {
            variant: "corporate-amenities",
          },
        },
        {
          id: "corporate-floorplans",
          type: "FloorPlanViewer",
          props: {
            variant: "corporate-plans",
          },
        },
        {
          id: "corporate-detail-inquiry",
          type: "InquiryBanner",
          props: {
            variant: "corporate-full",
            buttonLabel: "Schedule On-Site Property Tour",
          },
          bindings: {
            title: "'Arrange an Official Guided Site Tour'",
            subtitle: "'Experience the project on ground with our senior property advisors. Pick-up arrangements available.'",
          },
        },
      ],
    },
    about: {
      id: "about",
      name: "Corporate Profile & Leadership",
      rootNodes: [
        {
          id: "corporate-about-hero",
          type: "Hero",
          props: {
            variant: "corporate-split",
            eyebrow: "Enterprise Profile",
            ctaPrimaryLabel: "Investor Relations",
            ctaSecondaryLabel: "Sustainability Report",
          },
          bindings: {
            title: "'About ' + domain.name",
            subtitle: "'A premier real estate conglomerate delivering transformative infrastructure, residential communities, and commercial districts across India.'",
          },
        },
        {
          id: "corporate-about-stats",
          type: "StatsGrid",
          props: {
            variant: "corporate-cards",
          },
        },
        {
          id: "corporate-feature-mission",
          type: "FeatureSplit",
          props: {
            variant: "corporate",
            eyebrow: "Mission & Values",
            title: "Transforming Landscapes with Sustainable Innovation",
            subtitle: "We prioritize long-term value creation for homeowners and institutional investors through strict financial discipline and design excellence.",
            image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop",
            bullets: [
              "Unrivaled record of timely project execution and delivery",
              "Zero compromise on environmental sustainability and green certifications",
              "Nationwide network of customer care centers",
            ],
          },
        },
        {
          id: "corporate-about-inquiry",
          type: "InquiryBanner",
          props: {
            variant: "corporate-full",
            buttonLabel: "Contact Corporate Office",
          },
          bindings: {
            title: "'Partner with ' + domain.name",
            subtitle: "'Inquire about institutional partnerships, land ventures, or investor relations.'",
          },
        },
      ],
    },
    contact: {
      id: "contact",
      name: "Corporate Contact & Directory",
      rootNodes: [
        {
          id: "corporate-contact-hero",
          type: "Hero",
          props: {
            variant: "corporate-split",
            eyebrow: "Official Contact Center",
            ctaPrimaryLabel: "Call Support",
            ctaSecondaryLabel: "Office Locations",
          },
          bindings: {
            title: "'Get in Touch with ' + domain.name",
            subtitle: "'Our dedicated customer experience and sales desks are available to address your inquiries promptly.'",
          },
        },
        {
          id: "corporate-contact-cards",
          type: "ContactCards",
          props: {
            variant: "corporate-cards",
          },
        },
        {
          id: "corporate-contact-inquiry",
          type: "InquiryBanner",
          props: {
            variant: "corporate-full",
            buttonLabel: "Submit Official Inquiry",
          },
          bindings: {
            title: "'Submit an Official Inquiry'",
            subtitle: "'Your inquiry will be assigned to a designated relationship manager within 15 minutes.'",
          },
        },
      ],
    },
  },
  seo: {
    titleTemplate: "%s | Official Developer Properties",
    openGraphType: "website",
    twitterCard: "summary_large_image",
    enableJsonLd: true,
    organizationType: "Organization",
  },
};
