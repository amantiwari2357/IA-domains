import type { PublicDomainTheme } from "@investoravenue/theme-types";

export function generateOrganizationSchema(theme: PublicDomainTheme, siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: theme.name,
    url: siteUrl,
    logo: theme.logoUrl || `${siteUrl}/logo.png`,
    description: theme.meta?.description || `Luxury real estate developments by ${theme.name}.`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: (theme.contact?.phone as string) || "",
      contactType: "sales",
      availableLanguage: ["English", "Hindi"],
    },
  };
}

export function generateWebsiteSchema(theme: PublicDomainTheme, siteUrl: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: theme.name,
    url: siteUrl,
    potentialAction: {
      "@type": "SearchAction",
      target: `${siteUrl}/projects?search={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function generatePageMetadata(theme: PublicDomainTheme, options?: {
  title?: string;
  description?: string;
  canonicalPath?: string;
}) {
  const pageTitle = options?.title
    ? `${options.title} | ${theme.name}`
    : theme.meta?.title || `${theme.name} | Luxury Real Estate`;
  const pageDescription = options?.description || theme.meta?.description || `Explore properties by ${theme.name}.`;

  return {
    title: { absolute: pageTitle },
    description: pageDescription,
    alternates: options?.canonicalPath ? { canonical: options.canonicalPath } : undefined,
  };
}
