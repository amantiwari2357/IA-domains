import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import AppInfo from "@/lib/web-meta";
import { content } from "@/lib/site-content";
import AnalyticsBeacon from "@/components/AnalyticsBeacon";
import "./globals.css";

const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-elan-serif",
});

const sans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-elan-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(AppInfo.mainUrl),
  title: {
    absolute: `JW Marriott Residences Gurugram | ELAN Sector 106 | Register Interest`,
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
        "@type": "Residence",
        name: AppInfo.name,
        description: AppInfo.description,
        url: AppInfo.mainUrl,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Sector 106, Dwarka Expressway",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          addressCountry: "IN",
        },
        brand: { "@type": "Brand", name: "ELAN Group" },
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
        className={`${serif.variable} ${sans.variable}`}
        style={{ fontFamily: "var(--font-elan-sans), system-ui, sans-serif" }}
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
