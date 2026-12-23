"use client";

import { useEffect, useState, FormEvent } from "react";
import { usePathname } from "next/navigation";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";

export type EnquiryModalPayload = {
  propertyId?: string;
  propertyName?: string;
  badge?: string;
  title?: string;
  subtitle?: string;
  buttonText?: string;
  budget?: string;
  onSuccess?: (details: { name: string; phone: string; email: string }) => void;
};

let openEnquiryModalGlobal: ((payload?: EnquiryModalPayload) => void) | null = null;

export function triggerEnquiryModal(payload?: EnquiryModalPayload) {
  if (openEnquiryModalGlobal) {
    openEnquiryModalGlobal(payload);
  } else if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("open-enquiry-modal", { detail: payload })
    );
  }
}

const RESERVED_ROUTES = new Set([
  "",
  "about",
  "contact",
  "projects",
  "blog",
  "privacy-policy",
  "disclaimer",
  "terms-and-conditions",
  "nri-desk",
  "decoding-land",
  "favicon.ico",
  "robots.txt",
  "sitemap.xml",
  "manifest.webmanifest",
]);

export default function EnquiryModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalPayload, setModalPayload] = useState<EnquiryModalPayload | undefined>();
  const pathname = usePathname();

  const { mutate, isPending, isError, error, reset } = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    openEnquiryModalGlobal = (payload) => {
      setModalPayload(payload);
      setSubmitted(false);
      reset();
      setIsOpen(true);
    };

    const handleCustomEvent = (e: Event) => {
      const customEvent = e as CustomEvent<EnquiryModalPayload>;
      setModalPayload(customEvent.detail);
      setSubmitted(false);
      reset();
      setIsOpen(true);
    };

    if (typeof window !== "undefined") {
      window.addEventListener("open-enquiry-modal", handleCustomEvent);
    }

    return () => {
      openEnquiryModalGlobal = null;
      if (typeof window !== "undefined") {
        window.removeEventListener("open-enquiry-modal", handleCustomEvent);
      }
    };
  }, [reset]);

  // Auto-open enquiry popup only on project details page after 10 seconds (only once per session)
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check if current route is a project details page
    const segments = (pathname || "").split("/").filter(Boolean);
    const firstSegment = (segments[0] || "").toLowerCase();
    const isProjectDetail =
      (firstSegment === "p" && segments.length > 1) ||
      (segments.length === 1 && !RESERVED_ROUTES.has(firstSegment));

    if (!isProjectDetail) return;

    const hasSubmitted = sessionStorage.getItem("sg_enquiry_submitted") === "true";
    const hasAutoShown = sessionStorage.getItem("sg_project_enquiry_auto_shown") === "true";

    if (hasSubmitted || hasAutoShown) return;

    const timer = setTimeout(() => {
      sessionStorage.setItem("sg_project_enquiry_auto_shown", "true");
      setIsOpen(true);
    }, 10000);

    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  // Prevent background scrolling when open
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    reset();

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "");

    if (!cleanName || cleanPhone.length !== 10) return;

    mutate(
      {
        property_id: modalPayload?.propertyId,
        name: cleanName,
        phone: cleanPhone,
        email: email.trim() || undefined,
        budget: modalPayload?.budget || (modalPayload?.propertyName
          ? `Enquiry: ${modalPayload.propertyName}`
          : "Priority Enquiry"),
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          if (typeof window !== "undefined") {
            sessionStorage.setItem("sg_enquiry_submitted", "true");
          }
          if (modalPayload?.onSuccess) {
            try {
              modalPayload.onSuccess({
                name: cleanName,
                phone: cleanPhone,
                email: email.trim(),
              });
            } catch (err) {
              console.error("Error executing modal onSuccess callback:", err);
            }
          }
          setTimeout(() => {
            setIsOpen(false);
            setSubmitted(false);
            setName("");
            setPhone("");
            setEmail("");
          }, 2500);
        },
      }
    );
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Modal Header */}
        <div className="bg-[#1c6b34] p-5 text-white flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#86efac]">
              {modalPayload?.badge || "Signature Global · Official Priority Desk"}
            </span>
            <h3 className="text-lg font-bold">
              {modalPayload?.title ||
                (modalPayload?.propertyName
                  ? `Enquiry for ${modalPayload.propertyName}`
                  : "Get Instant Callback & Offers")}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <p className="text-xs text-gray-600 leading-relaxed">
            {modalPayload?.subtitle ||
              (modalPayload?.propertyName
                ? `Please enter your contact details for ${modalPayload.propertyName}. Our senior property advisor will call you shortly with exclusive pricing and inventory details.`
                : "Please enter your contact details. Our senior investment advisor will call you shortly with complete project brochures, floor plans, and price breakup.")}
          </p>

          {isError && (
            <div className="p-2.5 rounded-lg bg-red-50 text-red-700 text-xs font-medium border border-red-200">
              {error instanceof Error ? error.message : "Unable to submit enquiry. Please try again."}
            </div>
          )}

          {submitted && (
            <div className="p-3 rounded-lg bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200 flex items-center gap-2 animate-in fade-in">
              <span>✓</span>
              <span>Thank you, {name || "Valued Buyer"}! Your callback request has been received. Our advisor will connect with you shortly.</span>
            </div>
          )}

          {/* Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Full Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul Sharma"
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#23753b] focus:border-[#23753b]"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Mobile Number *
            </label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 text-xs font-semibold">
                +91
              </span>
              <input
                type="tel"
                required
                pattern="[0-9]{10}"
                maxLength={10}
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, "").slice(0, 10))}
                placeholder="98765 43210"
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-r-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#23753b] focus:border-[#23753b]"
              />
            </div>
            {phone && phone.length < 10 && (
              <p className="text-[11px] text-amber-600 mt-1">
                Please enter a 10-digit number ({10 - phone.length} digits remaining)
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Email Address (Optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="e.g. rahul@gmail.com"
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#23753b] focus:border-[#23753b]"
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isPending || !name.trim() || phone.length !== 10}
              className="w-full py-3 bg-[#23753b] hover:bg-[#1b5e2f] disabled:opacity-70 text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              {isPending ? (
                <>
                  <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  <span>Submitting Request...</span>
                </>
              ) : (
                modalPayload?.buttonText || "Request Priority Callback ⚡"
              )}
            </button>
          </div>

        
        </form>

      </div>
    </div>
  );
}
