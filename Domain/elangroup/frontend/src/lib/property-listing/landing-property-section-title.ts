
export function landingPropertySectionTitle(base: string, city: string): string {
  const c = city.trim();
  if (!c) return `${base} across India`;
  return `${base} in ${c}`;
}


export function landingFeaturedProjectsExploreSubtitle(city: string): string {
  const c = city.trim();
  if (!c) return "Best projects across India to explore";
  return `Best projects in ${c} to explore`;
}
