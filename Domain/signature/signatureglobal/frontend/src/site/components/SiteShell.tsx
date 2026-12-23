import SiteHeader from "@/site/components/Header";
import SiteFooter from "@/site/components/Footer";
import WhatsAppFloat from "@/site/components/WhatsAppFloat";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="marg-public min-h-screen overflow-x-hidden bg-[#0a0310] text-white">
      <SiteHeader />
      {children}
      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
