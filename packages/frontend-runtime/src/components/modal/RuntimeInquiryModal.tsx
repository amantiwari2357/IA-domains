"use client";

import React, { useState } from "react";
import { useDomainRuntime } from "../../context/domain-context";
import { XIcon, CheckIcon } from "../icons";

export function RuntimeInquiryModal() {
  const { domain, inquiryModal } = useDomainRuntime();
  const { isOpen, projectTitle, closeModal } = inquiryModal;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  if (!isOpen) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg("Please enter your name and contact number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/public/pre_inquiry/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          phone_number: phone.trim(),
          email: email.trim() || undefined,
          domain_slug: domain.slug,
          project_name: projectTitle || domain.name,
          source_url: typeof window !== "undefined" ? window.location.href : undefined,
        }),
      });

      if (!res.ok) {
        throw new Error("Unable to submit inquiry. Please try again.");
      }

      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setName("");
        setPhone("");
        setEmail("");
        closeModal();
      }, 2500);
    } catch (err: any) {
      setErrorMsg(err?.message || "Failed to submit enquiry.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#140e1b] border border-white/15 rounded-2xl shadow-2xl p-6 sm:p-8 text-white">
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 p-2 text-white/60 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition"
          aria-label="Close"
        >
          <XIcon className="size-5" />
        </button>

        {isSuccess ? (
          <div className="py-8 text-center space-y-3">
            <div className="mx-auto size-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <CheckIcon className="size-6" />
            </div>
            <h3 className="text-xl font-semibold">Thank You!</h3>
            <p className="text-sm text-white/70">
              Your inquiry has been received. Our luxury property advisor will connect with you shortly.
            </p>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <span className="text-xs uppercase tracking-widest text-[var(--theme-accent,#c9a227)] font-medium">
                {domain.name}
              </span>
              <h2 className="text-2xl font-serif font-medium mt-1">
                {projectTitle ? `Enquire About ${projectTitle}` : "Request Exclusive Consultation"}
              </h2>
              <p className="text-xs text-white/60 mt-1">
                Receive pricing details, floor plans, and priority viewing slots.
              </p>
            </div>

            {errorMsg && (
              <div className="mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs text-white/70 mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[var(--theme-accent,#c9a227)] transition"
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Mobile Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[var(--theme-accent,#c9a227)] transition"
                />
              </div>

              <div>
                <label className="block text-xs text-white/70 mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="rahul@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 text-sm focus:outline-none focus:border-[var(--theme-accent,#c9a227)] transition"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 rounded-xl font-medium text-sm transition bg-[var(--theme-button-bg,#c9a227)] text-[var(--theme-button-text,#0a0310)] hover:opacity-95 disabled:opacity-50"
                >
                  {isSubmitting ? "Submitting..." : "Connect With Advisor"}
                </button>
              </div>

              <p className="text-[10px] text-center text-white/40">
                By submitting, you agree to receive official project updates from {domain.name}.
              </p>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
