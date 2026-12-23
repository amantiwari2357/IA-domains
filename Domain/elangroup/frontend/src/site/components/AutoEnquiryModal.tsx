"use client";

import { useEffect, useState, FormEvent } from "react";
import { usePathname } from "next/navigation";
import { submitEnquiry } from "@/site/lib/enquiry";

export function openEnquiryModal() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-enquiry-modal"));
  }
}

export default function AutoEnquiryModal() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [projectName, setProjectName] = useState("");

  useEffect(() => {
    const handleOpen = () => {
      setSubmitted(false);
      setErrorMessage("");
      setIsOpen(true);
    };

    window.addEventListener("open-enquiry-modal", handleOpen);
    return () => {
      window.removeEventListener("open-enquiry-modal", handleOpen);
    };
  }, []);

  // Auto-open enquiry popup only on project details page after 10 seconds (only once per session)
  useEffect(() => {
    if (typeof window === "undefined") return;

    // Check if current route is a project details page (/projects/[slug])
    const isProjectPage = pathname.startsWith("/projects/") && pathname !== "/projects";
    if (!isProjectPage) {
      setProjectName("");
      return;
    }

    const slug = pathname.replace("/projects/", "").replace(/\/$/, "");
    const formatted = slug
      .split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    setProjectName(formatted);

    // If user already submitted enquiry or auto-shown once in this session, don't nag
    const hasSubmitted = sessionStorage.getItem("elan_enquiry_submitted") === "true";
    const hasAutoShown = sessionStorage.getItem("elan_project_enquiry_auto_shown") === "true";
    if (hasSubmitted || hasAutoShown) {
      return;
    }

    const timer = setTimeout(() => {
      try {
        sessionStorage.setItem("elan_project_enquiry_auto_shown", "true");
      } catch {}
      setIsOpen(true);
    }, 10000);

    return () => clearTimeout(timer);
  }, [pathname]);

  const handleClose = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem("elan_project_enquiry_auto_shown", "true");
    } catch {}
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const query = String(formData.get("query") || "").trim();

    if (!name || !phone || phone.length < 10) {
      setErrorMessage("Please enter a valid name and 10-digit mobile number.");
      setIsSubmitting(false);
      return;
    }

    const isProjectPage = pathname.startsWith("/projects/") && pathname !== "/projects";
    const projectSlug = isProjectPage ? pathname.replace("/projects/", "").replace(/\/$/, "") : undefined;

    const res = await submitEnquiry({
      name,
      phone,
      email,
      domain: "elangroup",
      source: isProjectPage ? `elan-project-popup:${projectSlug}` : "elan-site-popup",
      property_id: projectSlug,
      budget: query || undefined,
    });

    setIsSubmitting(false);

    if (res.success) {
      setSubmitted(true);
      try {
        sessionStorage.setItem("elan_enquiry_submitted", "true");
        sessionStorage.setItem("elan_project_enquiry_auto_shown", "true");
      } catch {}
      setTimeout(() => {
        handleClose();
      }, 2500);
    } else {
      setErrorMessage(res.message || "Failed to submit enquiry. Please try again.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-300">
      <div className="relative w-full max-w-md rounded-2xl border border-[#D4AF37]/35 bg-[#17091B] p-6 sm:p-8 shadow-2xl text-white">
        <button
          onClick={handleClose}
          type="button"
          aria-label="Close"
          className="absolute right-4 top-4 text-white/50 hover:text-white transition-colors text-xl p-1"
        >
          ✕
        </button>

        {submitted ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-2xl font-bold">
              ✓
            </div>
            <h3 className="text-xl font-bold text-white font-serif">Enquiry Received!</h3>
            <p className="text-sm text-white/70">
              Thank you! Our dedicated Elan luxury consultant will connect with you shortly.
            </p>
          </div>
        ) : (
          <div>
            <div className="text-center mb-6">
              <span className="text-[#D4AF37] text-[11px] font-bold uppercase tracking-widest">
                Elan Exclusive Consultation
              </span>
            </div>

            {errorMessage && (
              <div className="mb-4 rounded-lg bg-red-500/10 border border-red-500/20 p-2.5 text-xs text-red-400 text-center">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">
                  Your Full Name <span className="text-[#D4AF37]">*</span>
                </label>
                <input
                  name="name"
                  type="text"
                  required
                  placeholder="e.g. Vikram Seth"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">
                  Phone Number <span className="text-[#D4AF37]">*</span>
                </label>
                <input
                  name="phone"
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  maxLength={10}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/70 mb-1">
                  Preferred Unit / Budget
                </label>
                <select
                  name="query"
                  className="w-full rounded-xl border border-white/10 bg-[#1e0d24] px-3.5 py-2.5 text-sm text-white focus:border-[#D4AF37] focus:outline-none"
                >
                  <option value="Ultra Luxury Residences">Ultra Luxury Residences</option>
                  <option value="Presidential Suites / Penthouses">Presidential Suites / Penthouses</option>
                  <option value="High-Street Commercial">High-Street Commercial / Retail</option>
                  <option value="Food Court & Multiplex">Food Court & Entertainment</option>
                  <option value="Immediate Investment">VIP Investment Portfolio</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C9A050] py-3 text-sm font-bold text-[#1A0B1E] uppercase tracking-wider shadow-lg hover:brightness-105 transition-all disabled:opacity-50 mt-2"
              >
                {isSubmitting ? "Submitting…" : "Get Instant Callback"}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
