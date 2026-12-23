
export type TopDeveloperCard = {
  id: string;
  slug: string;
  brand_name: string;
  logo: string;
  total_properties: number;
  description?: string;
};

const FALLBACK_LOGO = "/icon/web-app-manifest-192x192.png";

export function mapTopDeveloper(row: TopDeveloperCard): TopDeveloperCard {
  const description =
    typeof row.description === "string" ? row.description.trim() : "";
  return {
    ...row,
    slug: typeof row.slug === "string" ? row.slug.trim() : "",
    logo: row.logo || FALLBACK_LOGO,
    description: description || undefined,
  };
}

export function topDeveloperCardDescription(data: TopDeveloperCard): string {
  if (data.description) return data.description;
  const name = data.brand_name?.trim() || "this developer";
  return `Discover premium projects by ${name} in popular locations across India.`;
}
