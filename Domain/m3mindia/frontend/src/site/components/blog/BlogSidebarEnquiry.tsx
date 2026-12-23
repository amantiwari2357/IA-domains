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
      domain: "m3mindia",
      source: `m3m-blog-sidebar:${blogSlug || "article"}`,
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
    <div className="rounded-2xl border border-[#E8C547]/30 bg-gradient-to-b from-[#180B26] to-[#0E0518] p-6 shadow-xl text-white">
      <div className="border-b border-white/10 pb-4 mb-4">
        <span className="text-[#E8C547] text-[10px] font-bold uppercase tracking-widest block">
          Quick Consultation
        </span>
        <h3 className="text-lg font-bold text-white mt-1">
          Connect with M3M Experts
        </h3>
        <p className="text-xs text-white/60 mt-1">
          Receive exclusive price lists, ROI sheets & floor plans.
        </p>
      </div>

      {submitted ? (
        <div className="py-6 text-center space-y-3">
          <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto text-xl font-bold">
            ✓
          </div>
          <h4 className="text-base font-bold text-white">Thank You!</h4>
          <p className="text-xs text-white/70">
            Our luxury investment advisor will reach out to you within 15 minutes.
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
              Full Name <span className="text-[#E8C547]">*</span>
            </label>
            <input
              name="name"
              type="text"
              required
              placeholder="Your name"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder-white/30 focus:border-[#E8C547] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-white/70 mb-1">
              Phone Number <span className="text-[#E8C547]">*</span>
            </label>
            <input
              name="phone"
              type="tel"
              required
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="10-digit mobile number"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder-white/30 focus:border-[#E8C547] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-white/70 mb-1">
              Email Address
            </label>
            <input
              name="email"
              type="email"
              placeholder="name@email.com"
              className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-white placeholder-white/30 focus:border-[#E8C547] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-medium text-white/70 mb-1">
              Interested In
            </label>
            <select
              name="budget"
              className="w-full rounded-xl border border-white/10 bg-[#1e1030] px-3 py-2 text-xs text-white focus:border-[#E8C547] focus:outline-none"
            >
              <option value="M3M Luxury Residences">M3M Luxury Residences</option>
              <option value="M3M Commercial & Retail">M3M Commercial & High-Street</option>
              <option value="M3M Smart City Delhi Airport">Smart City Delhi Airport</option>
              <option value="Golf Course Extension">Golf Course Extension Road</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-[#E8C547] to-[#d4af37] py-2.5 text-xs font-bold text-[#160B24] uppercase tracking-wider shadow-md hover:brightness-105 transition-all disabled:opacity-50 mt-1"
          >
            {isSubmitting ? "Submitting…" : "Request Callback"}
          </button>

          <p className="text-[9px] text-white/40 text-center">
            🔒 100% Confidential • Direct Developer Support
          </p>
        </form>
      )}
    </div>
  );
}
