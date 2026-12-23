"use client";

import { FormEvent, useState } from "react";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";

interface EnquiryFormProps {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  propertyId?: string;
  propertyName?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

export default function EnquiryForm({
  eyebrow = "Signature Global",
  title = "Get a callback",
  subtitle = "Share your name and mobile. Our advisor will call you shortly.",
  propertyId,
  propertyName,
  compact = false,
  onSuccess,
}: EnquiryFormProps = {}) {
  const { mutate, isPending, isError, error, reset } = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    reset();

    const cleanName = name.trim();
    const cleanPhone = phone.replace(/\D/g, "");

    if (!cleanName || cleanPhone.length !== 10) return;

    mutate(
      {
        property_id: propertyId,
        name: cleanName,
        phone: cleanPhone,
        budget: propertyName ? `Enquiry for ${propertyName}` : "On Request",
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          onSuccess?.();
        },
      }
    );
  }

  // Success Confirmation State
  if (submitted) {
    return (
      <div className="text-center py-6 px-2 animate-fadeIn">
        <div className="w-12 h-12 rounded-full bg-[#15803d]/10 border border-[#15803d]/30 flex items-center justify-center mx-auto mb-3 text-[#15803d]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-1">
          Thank you, {name || "Valued Buyer"}!
        </h3>
        <p className="text-gray-600 text-xs sm:text-sm max-w-xs mx-auto mb-4 leading-relaxed">
          Your callback request has been received. Our advisor will call you on{" "}
          <span className="font-semibold text-[#15803d]">+91 {phone}</span> shortly.
        </p>
      </div>
    );
  }

  // The Exact Clean White 2-Field Form from reference screenshot
  const formElement = (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Full name input */}
      <div>
        <label
          htmlFor="enquiry-name"
          className="block text-xs sm:text-sm font-bold text-gray-900 mb-1.5"
        >
          Full name
        </label>
        <input
          id="enquiry-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#15803d] focus:ring-1 focus:ring-[#15803d] transition-colors"
        />
      </div>

      {/* Mobile number input */}
      <div>
        <label
          htmlFor="enquiry-phone"
          className="block text-xs sm:text-sm font-bold text-gray-900 mb-1.5"
        >
          Mobile number
        </label>
        <input
          id="enquiry-phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          pattern="[0-9]{10}"
          maxLength={10}
          required
          autoComplete="tel"
          value={phone}
          onChange={(e) => {
            const val = e.target.value.replace(/\D/g, "").slice(0, 10);
            setPhone(val);
          }}
          placeholder="10-digit mobile"
          className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:border-[#15803d] focus:ring-1 focus:ring-[#15803d] transition-colors"
        />
        {phone && phone.length < 10 && (
          <p className="text-[11px] text-amber-600 mt-1">
            Please enter a 10-digit number ({10 - phone.length} digits remaining)
          </p>
        )}
      </div>

      {/* Error Message */}
      {isError && (
        <div className="p-2.5 bg-red-50 border border-red-200 rounded text-red-600 text-xs">
          {error instanceof Error ? error.message : "Unable to submit enquiry. Please try again."}
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isPending || !name.trim() || phone.length !== 10}
        className="w-full py-3 bg-[#0e8340] hover:bg-[#0b6e35] text-white font-bold text-sm sm:text-base rounded shadow transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2 mt-2"
      >
        {isPending ? (
          <>
            <svg className="animate-spin h-4 w-4 text-white" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            <span>Submitting...</span>
          </>
        ) : (
          "Submit enquiry"
        )}
      </button>
    </form>
  );

  // If used inside modal
  if (compact) {
    return formElement;
  }

  // Standalone layout (e.g. Contact Page / Section)
  return (
    <div className="bg-white text-gray-900 p-6 sm:p-8 rounded-xl shadow-xl max-w-md mx-auto border border-gray-100">
      <div className="mb-5">
        <span className="text-xs font-semibold text-[#15803d] tracking-wide block">
          {eyebrow}
        </span>
        <h3 className="font-serif text-2xl sm:text-3xl text-gray-900 font-normal mt-1 leading-tight">
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">
          {subtitle}
        </p>
      </div>

      {formElement}
    </div>
  );
}
