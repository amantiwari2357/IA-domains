import { Suspense } from "react";
import SiteHeader from "@/site/components/Header";
import SiteFooter from "@/site/components/Footer";
import WhatsAppFloat from "@/site/components/WhatsAppFloat";
import AutoEnquiryModal from "@/site/components/AutoEnquiryModal";
import AnalyticsTracker from "@/site/components/AnalyticsTracker";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="marg-public min-h-screen overflow-x-hidden bg-[#0a0310] text-white">
      <Suspense fallback={null}>
        <AnalyticsTracker />
      </Suspense>
      <SiteHeader />
      {children}
      <SiteFooter />
      <WhatsAppFloat />
      <AutoEnquiryModal />
    </div>
  );
}
