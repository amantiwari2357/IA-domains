import localFont from "next/font/local";
import FloatingWhatsApp from "@/site/components/FloatingWhatsApp";
import AutoEnquiryModal from "@/site/components/AutoEnquiryModal";

const austinHeadline = localFont({
  src: "../../fonts/Austin-News-Headline-Light.woff",
  variable: "--font-austin",
  weight: "300",
  style: "normal",
  display: "swap",
});

const euclidCircular = localFont({
  src: [
    {
      path: "../../fonts/Euclid-Circular-A-Light.woff",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/Euclid-Circular-A-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/Euclid-Circular-A-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../fonts/Euclid-Circular-A-SemiBold.woff",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../fonts/Euclid-Circular-A-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-euclid",
  display: "swap",
});

export default function ElanSiteLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div
      className={`elan-site ${austinHeadline.variable} ${euclidCircular.variable} min-h-screen bg-[#08000F] text-white`}
    >
      {children}
      <FloatingWhatsApp />
      <AutoEnquiryModal />
    </div>
  );
}
