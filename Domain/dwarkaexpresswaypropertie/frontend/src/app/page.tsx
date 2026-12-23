import type { Metadata } from "next";
import { HomeClient } from "@/components/HomeClient";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return <HomeClient />;
}
