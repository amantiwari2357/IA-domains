"use client";

import React from "react";
import type { BlogFaq } from "@/site/lib/blog";

interface BlogFaqSectionProps {
  faqs?: BlogFaq[];
}

export default function BlogFaqSection({ faqs }: BlogFaqSectionProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="my-10 pt-6 border-t border-gray-100">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-2 h-5 bg-[#0e8340] rounded-full inline-block" />
        <h3 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
          Frequently Asked Questions
        </h3>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <details
            key={`${faq.question}-${index}`}
            className="group rounded-2xl border border-gray-200 bg-white p-4 sm:p-5 transition-all duration-200 hover:border-gray-300 shadow-2xs open:border-[#0e8340]/40 open:shadow-xs"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between select-none">
              <h4 className="pr-3 text-sm sm:text-base font-semibold text-gray-900 group-hover:text-[#0e8340] transition-colors leading-snug">
                {faq.question}
              </h4>
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gray-50 border border-gray-200/80 transition-colors group-hover:border-[#0e8340]/40 group-hover:bg-[#0e8340]/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#0e8340"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </summary>
            <div className="pt-3 pb-1 border-t border-gray-100 mt-3.5">
              <p className="text-xs sm:text-sm leading-relaxed text-gray-600">
                {faq.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
