"use client";

import { useEffect, useState } from "react";
import { DOMAIN_SLUG } from "@/site/api/env";

export interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [title, setTitle] = useState("Frequently Asked Questions");
  const [badge, setBadge] = useState("Got Questions?");

  useEffect(() => {
    const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000")
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");

    fetch(`${base}/api/v1/public/domains/${DOMAIN_SLUG}/content/?key=faqs`)
      .then((res) => (res.ok ? res.json() : null))
      .then((items) => {
        if (Array.isArray(items)) {
          const item = items.find((i: any) => i.key === "faqs");
          const body = item?.body || {};
          const list = Array.isArray(body.items) ? body.items : [];
          setFaqs(list);
          if (body.title) setTitle(String(body.title));
          if (body.badge) setBadge(String(body.badge));
        }
      })
      .catch(() => {});
  }, []);

  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="py-20 lg:py-24 bg-[#f8faf8] text-gray-900 border-t border-gray-200 select-none">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-[#1c6b34] uppercase tracking-[0.2em] block mb-2">
            {badge}
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#112417] tracking-tight uppercase font-sans">
            {title}
          </h2>
        </div>

        <div className="space-y-3.5">
          {faqs.map((faq, index) => {
            const isOpen = open === index;
            return (
              <div
                key={faq.question + index}
                className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm transition-all"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left hover:bg-gray-50/80 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-gray-900 text-sm sm:text-base pr-4">
                    {faq.question}
                  </span>
                  <span
                    className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                      isOpen
                        ? "bg-[#1c6b34] text-white"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-gray-600 text-xs sm:text-sm leading-relaxed border-t border-gray-100">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
