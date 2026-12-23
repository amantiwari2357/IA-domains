"use client";

import { usePathname } from "next/navigation";
import { triggerEnquiryModal } from "@/site/components/EnquiryModal";

export default function StickyWidgets() {
  const pathname = usePathname();
  if (pathname === "/nri-desk") return null;

  return (
    <>
      {/* Vertical Sticky Right ENQUIRE NOW Tab */}
      <button
        type="button"
        onClick={() => triggerEnquiryModal()}
        className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-[#1c6b34] hover:bg-[#155729] text-white py-3.5 px-2 font-bold text-[11px] tracking-[0.2em] uppercase rounded-l-md shadow-2xl cursor-pointer transition-all duration-300 [writing-mode:vertical-rl] flex items-center justify-center border-l-2 border-t-2 border-b-2 border-white/20 select-none hover:pl-2.5"
        style={{ letterSpacing: "0.2em" }}
        aria-label="Enquire Now"
      >
        ENQUIRE NOW
      </button>

    </>
  );
}
