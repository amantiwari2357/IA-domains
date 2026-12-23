import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import AppInfo from "@/lib/web-meta";
import { content } from "@/lib/site-content";
import AnalyticsBeacon from "@/components/AnalyticsBeacon";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ob-serif",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-ob-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(AppInfo.mainUrl),
  title: {
    absolute: "Oberoi Realty | A Life, Beautifully Considered | Three Sixty North Gurugram",
  },
  description: AppInfo.description,
  keywords: AppInfo.keywords,
  authors: [{ name: AppInfo.author }],
  alternates: { canonical: AppInfo.mainUrl },
  openGraph: {
    title: "Oberoi Realty | A Life, Beautifully Considered",
    description: AppInfo.description,
    url: AppInfo.mainUrl,
    siteName: content.project,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Oberoi Realty | A Life, Beautifully Considered",
    description: AppInfo.description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ApartmentComplex",
        name: content.project,
        description: AppInfo.description,
        url: AppInfo.mainUrl,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          addressCountry: "IN",
        },
        brand: { "@type": "Brand", name: content.brand },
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
        style={{ fontFamily: "var(--font-ob-sans), system-ui, sans-serif" }}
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
