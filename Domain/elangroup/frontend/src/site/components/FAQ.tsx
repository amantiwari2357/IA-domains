"use client";

import { useState } from "react";
import { homeData } from "@/site/lib/home-data";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 lg:py-28 bg-warm-white border-t border-white/[0.06]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {homeData.faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="border border-border rounded-2xl overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5 text-left bg-cream hover:bg-cream/80 transition-colors"
              >
                <span className="font-medium text-white text-sm sm:text-base pr-4">
                  {faq.question}
                </span>
                <span className="flex-shrink-0 w-6 h-6 rounded-full border border-gold flex items-center justify-center text-gold text-lg leading-none">
                  {open === index ? "−" : "+"}
                </span>
              </button>
              {open === index && (
                <div className="px-4 pb-4 sm:px-6 sm:pb-5 bg-cream">
                  <p className="text-muted text-sm leading-relaxed border-t border-border pt-4">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
