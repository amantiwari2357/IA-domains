
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Instrument_Serif, Inter, Playfair_Display, Poppins, Roboto, Work_Sans } from "next/font/google";
import "@styles/globals.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import AppInfo from "@/utils/web-meta";
import RootBodyDeferred from "@/components/layout/RootBodyDeferred";
import organizationSchema from "@/lib/seo/schema/organization";
import websiteSchema from "@/lib/seo/schema/website";
import Provider from "./provider";
import AdminWhatsAppFloat from "@/components/layout/AdminWhatsAppFloat";

config.autoAddCss = false;

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  fallback: ["sans-serif"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const austinHeadline = localFont({
  src: "../../public/fonts/Austin-News-Headline-Light.woff",
  variable: "--font-austin",
  weight: "300",
  style: "normal",
  display: "swap",
});

const euclidCircular = localFont({
  src: [
    {
      path: "../../public/fonts/Euclid-Circular-A-Light.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/Euclid-Circular-A-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../public/fonts/Euclid-Circular-A-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../public/fonts/Euclid-Circular-A-SemiBold.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../public/fonts/Euclid-Circular-A-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-euclid",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(AppInfo.mainUrl),

  title: {
    default: AppInfo.name,
    template: "%s | " + AppInfo.name,
  },

  description:
    AppInfo.description,

  applicationName: AppInfo.name,
  generator: "Next.js",

  authors: [{ name: AppInfo.company, url: AppInfo.mainUrl }],
  creator: AppInfo.author,
  publisher: AppInfo.company,

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  // icons: {
  //   icon: [
  //     { url: "/favicon.ico", sizes: "any" },
  //     { url: "/icon.png", type: "image/png", sizes: "192x192" },
  //   ],
  //   shortcut: "/favicon.ico",
  //   apple: "/apple-icon.png",
  // },

  // manifest: "/manifest.webmanifest",

  openGraph: {
    type: "website",
    locale: "en_US",
    url: AppInfo.mainUrl,
    siteName: AppInfo.name,
    title: AppInfo.name,
    description: AppInfo.description,
    images: [
      {
        url: AppInfo.image,
        width: 1200,
        height: 630,
        alt: AppInfo.name,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    site: AppInfo.twitterUrl,
    creator: AppInfo.twitterUrl,
    title: AppInfo.name,
    description: AppInfo.description,
    images: [AppInfo.image],
  },

  alternates: {
    canonical: AppInfo.mainUrl,
    languages: {
      "en-US": AppInfo.mainUrl,
    },
  },

  category: "real-estate",
};

export const viewport: Viewport = {
  themeColor: "#1F3D30",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TCRVCBJJ');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=AW-18463481177"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'AW-18463481177');
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body
        className={`${poppins.variable} ${roboto.variable} ${playfair.variable} ${instrumentSerif.variable} ${workSans.variable} ${austinHeadline.variable} ${euclidCircular.variable} ${workSans.className} antialiased`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TCRVCBJJ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <Provider>{children}</Provider>
        <RootBodyDeferred />
        <AdminWhatsAppFloat />
        <div id="modal-root" />
      </body>
    </html>
  );
}
