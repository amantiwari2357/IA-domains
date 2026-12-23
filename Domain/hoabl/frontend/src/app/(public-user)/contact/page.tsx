import type { Metadata } from "next";
import { Suspense } from "react";
import EnquiryForm from "@/site/components/EnquiryForm";
import { siteData } from "@/site/lib/site-data";
import { siteContact } from "@/site/lib/site-contact";

export const metadata: Metadata = {
  title: { absolute: "Contact Us | M3M India" },
  description:
    "Get in touch with M3M India. Enquire about premium residential, retail, and office projects.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <main>
      <section className="bg-burgundy pt-28 lg:pt-36 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold-light text-xs tracking-[0.25em] uppercase mb-3 font-semibold">
            Contact Us
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-white font-medium mb-4">
            Begin Your Legacy Now
          </h1>
          <p className="text-white/60 max-w-2xl text-base leading-relaxed">
            We&apos;ll connect with you soon to help bring your plans to life.
            Have questions about our projects? Fill out the form below.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="py-20 bg-burgundy-dark" />}>
        <EnquiryForm />
      </Suspense>

      <section className="py-16 lg:py-20 bg-[#0a0310]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl text-white font-medium mb-10">
            Reach Us
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {siteData.offices.map((office) => (
              <div
                key={office.title}
                className="bg-[#15121A] p-6 lg:p-8 rounded-2xl border border-white/10"
              >
                <h3 className="text-gold-light text-xs font-semibold tracking-widest uppercase mb-3">
                  {office.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed">{office.address}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-8 text-sm">
            <div>
              <p className="text-muted text-xs uppercase tracking-wider mb-1">Phone</p>
              <a
                href={siteContact.phoneTel}
                className="text-white font-medium hover:text-gold-light transition-colors"
              >
                {siteContact.phone}
              </a>
            </div>
            <div>
              <p className="text-muted text-xs uppercase tracking-wider mb-1">Email</p>
              <a
                href="mailto:media@m3mindia.com"
                className="text-white font-medium hover:text-gold-light transition-colors"
              >
                media@m3mindia.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
