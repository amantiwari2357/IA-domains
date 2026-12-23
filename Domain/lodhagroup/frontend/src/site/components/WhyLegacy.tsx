"use client";

import WhyBrandedLandSection from "@/site/components/project/WhyBrandedLandSection";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";

export default function WhyLegacy() {
  const { title, body, loading } = useDomainContent("about");
  const items = asItems<{ title: string; description: string; image: string }>(body, [])
    .map((item) => ({
      title: asString(item.title),
      description: asString(item.description),
      image: asString(item.image),
    }))
    .filter((item) => item.title);

  if (loading || !items.length) return null;

  return (
    <WhyBrandedLandSection
      title={title || asString(body?.heading, "Why Branded Land Is The New Legacy")}
      items={items}
    />
  );
}
