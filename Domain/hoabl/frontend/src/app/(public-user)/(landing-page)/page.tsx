import type { Metadata } from "next";
import LandingSections from "@/site/components/LandingSections";
import { fetchPublishedTheme } from "@/site/lib/domain-theme";

export async function generateMetadata(): Promise<Metadata> {
  const theme = await fetchPublishedTheme();
  const rawTitle = theme.meta.title || theme.name || "The Ridge Mashobra | Luxury Himalayan Villas";
  const title = rawTitle.replace(/The Edge/gi, "The Ridge");
  const siteUrl = (
    process.env.NEXT_PUBLIC_APP_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://hoablproperties.in"
  ).replace(/\/+$/, "");

  return {
    metadataBase: new URL(siteUrl),
    title: { absolute: title },
    description: theme.meta.description || undefined,
    alternates: { canonical: siteUrl },
  };
}

export default function Home() {
  return <LandingSections />;
}
