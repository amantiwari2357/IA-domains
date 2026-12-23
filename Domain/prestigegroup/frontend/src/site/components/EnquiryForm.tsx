"use client";

import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";
import { usePropertyLists } from "@/site/services/PropertyLists";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";

const BUDGET_OPTIONS = ["<2 Cr", "2–5 Cr", "6–10 Cr"] as const;

function useDebouncedValue(value: string, delayMs = 300) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = window.setTimeout(() => setDebounced(value), delayMs);
    return () => window.clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
}

export default function EnquiryForm({
  eyebrow = "Get In Touch",
  title = "Begin Your Legacy Now",
  propertyId,
  propertyName,
}: {
  eyebrow?: string;
  title?: string;
  propertyId?: string;
  propertyName?: string;
} = {}) {
  const theme = useSiteTheme();
  const brandName = theme?.name || "the developer";
  const searchParams = useSearchParams();
  const projectParam = searchParams.get("project");
  const wrapRef = useRef<HTMLDivElement>(null);
  const { mutate, isPending, isError, error, reset } = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState(propertyName ?? "");
  const [selectedPropertyId, setSelectedPropertyId] = useState(propertyId ?? "");
  const [selectedPropertyName, setSelectedPropertyName] = useState(propertyName ?? "");

  const debouncedQuery = useDebouncedValue(query);
  const searchTerm =
    selectedPropertyId && query === selectedPropertyName
      ? ""
      : debouncedQuery;

  const { data: list, isFetching: propertiesLoading } = usePropertyLists({
    search: searchTerm || undefined,
    ordering: "title",
    page: 1,
  });
  const properties = list?.data ?? [];

  const defaultProperty = useMemo(() => {
    const id = propertyId || projectParam;
    if (!id) return undefined;
    return properties.find(
      (item) =>
        item.slug === id || item.name.toLowerCase() === id.toLowerCase()
    );
  }, [propertyId, projectParam, properties]);

  useEffect(() => {
    if (!defaultProperty) return;
    setSelectedPropertyId(defaultProperty.slug);
    setSelectedPropertyName(defaultProperty.name);
    setQuery(defaultProperty.name);
  }, [defaultProperty]);

  useEffect(() => {
    function onDocClick(event: MouseEvent) {
      if (!wrapRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, []);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    reset();

    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const budget = String(data.get("budget") ?? "").trim();

    if (!selectedPropertyId || !name || phone.length !== 10 || !budget) return;

    mutate(
      {
        property_id: selectedPropertyId,
        name,
        phone,
        budget,
      },
      {
        onSuccess: () => setSubmitted(true),
      }
    );
  }

  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-burgundy-dark relative overflow-hidden">
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <p className="text-gold-light text-xs tracking-[0.25em] uppercase mb-3 font-semibold">
              {eyebrow}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-6">
              {title}
            </h2>
            <p className="text-white/60 text-base leading-relaxed mb-8">
              We&apos;ll connect with you soon to help bring your plans to life.
              All eligible projects are RERA-approved with complete legal
              documentation.
            </p>
            <div className="space-y-4">
              {[
                "RERA-approved projects with clear titles",
                "Virtual site visits for NRI buyers",
                "Dedicated relationship manager",
                "End-to-end digital booking process",
              ].map((point) => (
                <div key={point} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-3 h-3 text-gold-light" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-white/70 text-sm">{point}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#15121A] rounded-2xl p-5 sm:p-6 lg:p-10 shadow-2xl border border-white/10">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 rounded-full bg-gold/10 flex items-center justify-center mx-auto mb-6">
                  <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl text-white font-medium mb-2">Thank You!</h3>
                <p className="text-muted text-sm">Our team will reach out to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-serif text-xl text-white font-medium mb-6">
                  Submit Your Interest
                </h3>

                <div ref={wrapRef} className="relative">
                  <label htmlFor="project" className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                    Project
                  </label>
                  <input type="hidden" name="property_id" value={selectedPropertyId} />
                  <input
                    id="project"
                    type="search"
                    autoComplete="off"
                    required={!selectedPropertyId}
                    value={query}
                    onChange={(e) => {
                      const value = e.currentTarget.value;
                      setQuery(value);
                      setOpen(true);
                      if (value !== selectedPropertyName) {
                        setSelectedPropertyId("");
                      }
                    }}
                    onFocus={() => setOpen(true)}
                    placeholder="Search project"
                    className="w-full px-4 py-3 bg-[#0a0310] border border-white/10 rounded-xl text-white text-base sm:text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors"
                  />
                  {open ? (
                    <div className="absolute z-20 mt-2 w-full max-h-56 overflow-y-auto rounded-xl border border-white/10 bg-[#15121A] shadow-xl">
                      {propertiesLoading ? (
                        <p className="px-4 py-3 text-muted text-sm">Searching projects...</p>
                      ) : properties.length === 0 ? (
                        <p className="px-4 py-3 text-muted text-sm">No projects found.</p>
                      ) : (
                        properties.map((item) => (
                          <button
                            key={item.slug}
                            type="button"
                            onClick={() => {
                              setSelectedPropertyId(item.slug);
                              setSelectedPropertyName(item.name);
                              setQuery(item.name);
                              setOpen(false);
                            }}
                            className={`w-full px-4 py-3 text-left text-sm transition-colors ${
                              selectedPropertyId === item.slug
                                ? "bg-gold/10 text-gold-light"
                                : "text-white hover:bg-white/5"
                            }`}
                          >
                            <span className="block">{item.name}</span>
                            {item.location ? (
                              <span className="block text-xs text-muted mt-0.5">
                                {item.location}
                              </span>
                            ) : null}
                          </button>
                        ))
                      )}
                    </div>
                  ) : null}
                </div>

                <div>
                  <label htmlFor="name" className="block text-xs text-muted uppercase tracking-wider mb-1.5">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="w-full px-4 py-3 bg-[#0a0310] border border-white/10 rounded-xl text-white text-base sm:text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-xs text-muted uppercase tracking-wider mb-1.5">Mobile Number</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-3 bg-[#0a0310] border border-r-0 border-white/10 rounded-l-xl text-sm text-muted">+91</span>
                    <input
                      id="phone"
                      name="phone"
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      required
                      placeholder="10-digit mobile number"
                      onInput={(e) => {
                        const el = e.currentTarget;
                        el.value = el.value.replace(/\D/g, "").slice(0, 10);
                      }}
                      className="flex-1 min-w-0 px-4 py-3 bg-[#0a0310] border border-white/10 rounded-r-xl text-white text-base sm:text-sm placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="budget" className="block text-xs text-muted uppercase tracking-wider mb-1.5">
                    Budget
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    required
                    defaultValue=""
                    className="w-full px-4 py-3 bg-[#0a0310] border border-white/10 rounded-xl text-white text-base sm:text-sm focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="" disabled className="bg-[#15121A]">
                      Select budget
                    </option>
                    {BUDGET_OPTIONS.map((option) => (
                      <option key={option} value={option} className="bg-[#15121A]">
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" required className="mt-1 w-4 h-4 accent-gold" />
                  <span className="text-xs text-muted leading-relaxed">
                    I agree to be contacted by {brandName} through SMS, WhatsApp, or Call.
                  </span>
                </label>

                {isError ? (
                  <p className="text-red-400 text-xs">
                    {error instanceof Error
                      ? error.message
                      : "Could not submit enquiry. Please try again."}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={isPending || !selectedPropertyId}
                  className="w-full py-3.5 bg-gold-light text-burgundy-dark font-semibold text-sm rounded-full hover:bg-gold transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {isPending ? "Submitting..." : "Submit Interest"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
