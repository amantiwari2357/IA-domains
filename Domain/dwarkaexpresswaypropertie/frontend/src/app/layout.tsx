import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { site, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Dwarka Expressway property",
    "Dwarka Expressway flats",
    "Sector 88A Gurgaon property",
    "Dwarka Expressway new launch",
    "property dealers Dwarka Expressway",
    "RERA approved projects Dwarka Expressway",
    "buy flat Dwarka Expressway",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-slate-900 antialiased">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "RealEstateAgent",
              name: site.name,
              url: site.url,
              telephone: site.phoneDisplay,
              email: site.email,
              address: {
                "@type": "PostalAddress",
                streetAddress: "Unit No 346-347, JMD Megapolis, Sohna Rd, Sector 48",
                addressLocality: "Gurugram",
                addressRegion: "Haryana",
                postalCode: "122018",
                addressCountry: "IN",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
