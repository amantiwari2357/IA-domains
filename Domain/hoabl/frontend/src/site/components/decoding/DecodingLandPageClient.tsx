"use client";

import Image from "next/image";
import Link from "next/link";
import { Suspense, useState } from "react";
import { decodingLandData as data } from "@/site/lib/decoding-land-data";
import { getFeaturedProjects } from "@/site/lib/projects";
import ProjectsListingCard from "@/site/components/project/ProjectsListingCard";
import EnquiryForm from "@/site/components/EnquiryForm";
import PromisesSection from "@/site/components/about/PromisesSection";

function RiskBadge({ value }: { value: string }) {
  const tone =
    value === "Low"
      ? "text-emerald-400"
      : value === "Medium"
        ? "text-gold-light"
        : "text-rose-400";
  return <span className={`font-medium ${tone}`}>{value}</span>;
}

export default function DecodingLandPageClient() {
  const featured = getFeaturedProjects().slice(0, 3);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const visibleFaqs = showAllFaqs ? data.faqs : data.faqs.slice(0, 6);

  return (
    <div className="bg-[#0a0310] text-white">
      {/* Hero */}
      <section className="relative pt-10 lg:pt-16 pb-16 lg:pb-24 overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg width='24' height='24' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath fill='%23ffffff' d='M11 5h2v14h-2zm-7 7h14v2H4z'/%3E%3C/svg%3E\")",
            backgroundSize: "24px 24px",
          }}
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            Insights
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.5rem] font-medium leading-tight mb-6 max-w-3xl">
            {data.hero.title}
          </h1>
          <p className="text-white/60 text-base sm:text-lg leading-relaxed max-w-3xl">
            {data.hero.body}
          </p>
        </div>
      </section>

      {/* Why necessary */}
      <PromisesSection
        title={data.whyNecessary.title}
        items={data.whyNecessary.items}
        columns={4}
      />

      {/* What is Branded Land */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-start">
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-medium leading-tight">
              {data.whatIsBranded.title}
            </h2>
            <p className="text-white/55 text-sm sm:text-base leading-relaxed">
              {data.whatIsBranded.body}
            </p>
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-10 lg:mb-14">
            {data.comparison.title}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[520px] text-left">
              <thead>
                <tr className="bg-[#15121a] border-b border-white/10">
                  {data.comparison.headers.map((h) => (
                    <th
                      key={h}
                      className="px-5 sm:px-6 py-4 text-xs tracking-[0.15em] uppercase text-gold-light font-semibold"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.comparison.rows.map((row) => (
                  <tr
                    key={row.type}
                    className={`border-b border-white/[0.06] last:border-0 ${
                      row.highlight
                        ? "bg-gradient-to-r from-purple-500/15 via-gold/5 to-transparent"
                        : "bg-[#0a0310]/80 hover:bg-white/[0.02]"
                    }`}
                  >
                    <td
                      className={`px-5 sm:px-6 py-4 text-sm ${
                        row.highlight ? "text-white font-semibold" : "text-white/70"
                      }`}
                    >
                      {row.type}
                      {row.highlight && (
                        <span className="ml-2 text-[10px] tracking-wider uppercase text-gold-light">
                          Recommended
                        </span>
                      )}
                    </td>
                    <td className="px-5 sm:px-6 py-4 text-sm">
                      <RiskBadge value={row.risk} />
                    </td>
                    <td className="px-5 sm:px-6 py-4 text-sm">
                      <RiskBadge value={row.reward} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Legacy banner */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <p className="text-gold-light text-sm italic mb-4">{data.legacy.eyebrow}</p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-medium mb-6">
                {data.legacy.title}
              </h2>
              <div className="space-y-4 mb-8">
                {data.legacy.paragraphs.map((p) => (
                  <p key={p.slice(0, 40)} className="text-white/50 text-sm leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
              <Link
                href={data.legacy.ctaHref}
                className="inline-flex items-center gap-2 px-7 py-3 bg-gold-light text-burgundy-dark font-semibold text-sm rounded-full hover:bg-gold transition-colors"
              >
                {data.legacy.ctaLabel}
              </Link>
            </div>
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10">
              <Image
                src={data.legacy.image}
                alt=""
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0310]/70 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 font-serif text-xl sm:text-2xl text-white">
                {data.legacy.title}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why buy */}
      <PromisesSection
        title={data.whyBuy.title}
        subtitle={data.whyBuy.subtitle}
        items={data.whyBuy.items}
        columns={5}
      />

      {/* Featured Landmarks */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <h2 className="font-serif text-3xl sm:text-4xl font-medium">Featured Landmarks</h2>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold bg-gold-light text-burgundy-dark rounded-full hover:bg-gold transition-colors"
            >
              View all projects →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {featured.map((project) => (
              <ProjectsListingCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Let's connect */}
      <Suspense fallback={<div className="py-20 bg-[#0a0310]" />}>
        <EnquiryForm eyebrow="Let’s connect" title="Let’s connect" />
      </Suspense>

      {/* FAQ */}
      <section className="py-16 lg:py-24 border-t border-white/[0.06]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium mb-10 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-0 divide-y divide-white/10 border-y border-white/10">
            {visibleFaqs.map((faq, index) => (
              <div key={faq.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-medium text-white text-sm sm:text-base pr-4">
                    {faq.question}
                  </span>
                  <span className="shrink-0 w-6 h-6 rounded-full border border-gold-light/50 flex items-center justify-center text-gold-light text-lg leading-none">
                    {openFaq === index ? "−" : "+"}
                  </span>
                </button>
                {openFaq === index && (
                  <p className="text-white/45 text-sm leading-relaxed pb-5">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
          {!showAllFaqs && data.faqs.length > 6 && (
            <div className="text-center mt-10">
              <button
                type="button"
                onClick={() => setShowAllFaqs(true)}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full border border-white/30 text-white text-xs tracking-widest uppercase hover:bg-white/5 transition-colors"
              >
                View More FAQs
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
