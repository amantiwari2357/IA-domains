"use client";

import { useState, FormEvent } from "react";
import { submitEnquiry } from "@/site/lib/enquiry";

interface Props {
  blogTitle?: string;
  blogSlug?: string;
}

export default function BlogSidebarEnquiry({ blogTitle, blogSlug }: Props) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage("");
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const budget = String(formData.get("budget") || "").trim();

    if (!name || !phone || phone.length < 10) {
      setErrorMessage("Please enter your name and valid 10-digit phone number.");
      setIsSubmitting(false);
      return;
    }

    const res = await submitEnquiry({
      name,
      phone,
      email,
      domain: "elangroup",
      source: `elan-blog-sidebar:${blogSlug || "article"}`,
      property_id: blogSlug,
      budget: budget || undefined,
    });

    setIsSubmitting(false);

    if (res.success) {
      setSubmitted(true);
    } else {
      setErrorMessage(res.message || "Failed to submit. Please try again.");
    }
  };

  return (
    <div className="rounded-2xl border border-[#D4AF37]/35 bg-gradient-to-b from-[#1C0A1F] to-[#110514] p-6 shadow-xl text-white">
      <div className="border-b border-white/10 pb-4 mb-4">
        <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest block font-sans">
          Elan Advisory
        </span>
      </div>

      {submitted ? (
        <div className="py-6 text-center space-y-3">
          <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
            ✓
          </div>
          <h4 className="text-base font-bold text-white font-serif">Enquiry Submitted!</h4>
          <p className="text-xs text-white/70">
            Our luxury portfolio manager will connect with you shortly.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {errorMessage && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-2 text-xs text-red-400 text-center">
              {errorMessage}
            </div>
          )}

          <div>
            <label className="block text-[11px] font-medium text-white/70 mb-1">
              Full Name <span className="text-[#D4AF37]">*</span>
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-white/70 mb-1">
              Phone Number <span className="text-[#D4AF37]">*</span>
            </label>
            <input
              name="phone"
              type="tel"
              required
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="10-digit mobile number"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-white/70 mb-1">
              Interested In
            </label>
            <select
              name="budget"
              className="w-full rounded-xl border border-white/10 bg-[#1e0d24] px-3 py-2 text-xs text-white focus:border-[#D4AF37] focus:outline-none"
            >
              <option value="Elan The Presidential">Elan The Presidential (Sec 106)</option>
              <option value="Elan The Mark">Elan The Mark (Sec 106)</option>
              <option value="Elan Imperial">Elan Imperial (Sec 82)</option>
              <option value="Elan Paradise">Elan Paradise (Sec 50)</option>
              <option value="Commercial High Street">Commercial & Retail Assets</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C9A050] py-2.5 text-xs font-bold text-[#1A0B1E] uppercase tracking-wider shadow-md hover:brightness-105 transition-all disabled:opacity-50 mt-1"
          >
            {isSubmitting ? "Submitting…" : "Request Callback"}
          </button>
        </form>
      )}
    </div>
  );
}
