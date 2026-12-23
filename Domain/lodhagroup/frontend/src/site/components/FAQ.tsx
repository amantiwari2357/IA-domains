"use client";

import { useState } from "react";
import { asItems, asString, useDomainContent } from "@/site/hooks/useDomainContent";

type FaqItem = { question: string; answer: string };

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const { title, body, loading } = useDomainContent("faq");
  const faqs = asItems<FaqItem>(body, [])
    .map((item) => ({
      question: asString(item.question),
      answer: asString(item.answer),
    }))
    .filter((f) => f.question);
  const heading =
    title || asString(body?.heading, "Frequently Asked Questions") || "Frequently Asked Questions";

  if (loading) return null;
  if (!faqs.length) return null;

  return (
    <section id="faq" className="py-20 lg:py-28 bg-warm-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium">{heading}</h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div key={`${faq.question}-${index}`} className="border border-border rounded-2xl overflow-hidden">
              <button
                type="button"
                onClick={() => setOpen(open === index ? null : index)}
                className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-4 sm:py-5 text-left bg-cream hover:bg-cream/80 transition-colors"
              >
                <span className="font-medium text-white text-sm sm:text-base pr-4">{faq.question}</span>
                <span className="flex-shrink-0 w-6 h-6 rounded-full border border-gold flex items-center justify-center text-gold text-lg leading-none">
                  {open === index ? "−" : "+"}
                </span>
              </button>
              {open === index ? (
                <div className="px-6 pb-5 bg-cream">
                  <p className="text-muted text-sm leading-relaxed border-t border-border pt-4">{faq.answer}</p>
                </div>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
