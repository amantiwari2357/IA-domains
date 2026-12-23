import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import AppInfo from "@/lib/web-meta";
import { content } from "@/lib/site-content";
import AnalyticsBeacon from "@/components/AnalyticsBeacon";
import "./globals.css";

const sans = Outfit({
  subsets: ["latin"],
  variable: "--font-m3m-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(AppInfo.mainUrl),
  title: {
    absolute: `M3M Billionaire’s Block Sector 111 | Branded Residences | Dwarka Expressway`,
  },
  description: AppInfo.description,
  keywords: AppInfo.keywords,
  alternates: { canonical: AppInfo.mainUrl },
  openGraph: {
    title: AppInfo.name,
    description: AppInfo.description,
    url: AppInfo.mainUrl,
    type: "website",
    locale: "en_IN",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ApartmentComplex",
        name: AppInfo.name,
        description: AppInfo.description,
        url: AppInfo.mainUrl,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sector 111, SCDA, Dwarka Expressway",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          addressCountry: "IN",
        },
        brand: { "@type": "Brand", name: "M3M" },
      },
      {
        "@type": "FAQPage",
        mainEntity: content.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <html lang="en">
      <body
        className={sans.variable}
        style={{ fontFamily: "var(--font-m3m-sans), system-ui, sans-serif" }}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <AnalyticsBeacon />
        {children}
      </body>
    </html>
  );
}
