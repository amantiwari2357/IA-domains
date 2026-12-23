"use client";

import React from "react";
import type { BlogFaq } from "@/site/lib/blog";

interface BlogFaqSectionProps {
  faqs?: BlogFaq[];
}

export default function BlogFaqSection({ faqs }: BlogFaqSectionProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="my-12 pt-8 border-t border-white/10">
      <div className="flex items-center gap-2 mb-6">
        <span className="w-1.5 h-5 bg-[#E8C547] rounded-full inline-block" />
        <h3 className="text-xl sm:text-2xl font-bold text-[#E8C547] tracking-wide">
          Frequently Asked Questions
        </h3>
      </div>

      <div className="space-y-3.5">
        {faqs.map((faq, index) => (
          <details
            key={`${faq.question}-${index}`}
            className="group rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 transition-all duration-200 hover:border-[#E8C547]/30 open:border-[#E8C547]/50 open:bg-white/[0.05]"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between select-none">
              <h4 className="pr-3 text-sm sm:text-base font-semibold text-white/90 group-hover:text-[#E8C547] transition-colors leading-snug">
                {faq.question}
              </h4>
              <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-white/5 border border-white/10 transition-colors group-hover:border-[#E8C547]/40 group-hover:bg-[#E8C547]/10">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#E8C547"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-transform duration-300 group-open:rotate-180"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </div>
            </summary>
            <div className="pt-3 pb-1 border-t border-white/10 mt-3.5">
              <p className="text-xs sm:text-sm leading-relaxed text-white/70 font-light">
                {faq.answer}
              </p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
