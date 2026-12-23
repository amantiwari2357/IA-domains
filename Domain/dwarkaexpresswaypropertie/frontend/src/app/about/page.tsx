import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `About ${site.name}`,
  description: `Learn about ${site.name} — India's trusted property discovery platform for ${site.areaLabel}.`,
  alternates: { canonical: "/about/" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-black text-[#16305c]">About {site.name}</h1>
      <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600">
        <p>
          {site.name} is a property discovery platform focused on {site.areaLabel}. We aggregate
          verified new-launch and resale listings from builders and brokers, and present them with
          transparent pricing, RERA details, floor plans and locality context — so buyers and
          investors can compare options in one place.
        </p>
        <p>
          Our data is powered by the Investors Avenue real-estate intelligence network, covering
          thousands of projects across India. Every listing on {site.name} links back to verified
          source information; we encourage buyers to independently verify RERA registration,
          pricing and possession timelines before making a decision.
        </p>
        <h2 className="pt-4 text-xl font-extrabold text-[#16305c]">What we offer</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>Verified project listings with photos, floor plans and amenities</li>
          <li>Price-per-sqft comparisons across localities and corridors</li>
          <li>RERA registration numbers and project status tracking</li>
          <li>Direct enquiry and site-visit support from local experts</li>
        </ul>
        <h2 className="pt-4 text-xl font-extrabold text-[#16305c]">Contact</h2>
        <p>
          {site.address}<br />
          <a className="font-semibold text-[#249f62]" href={site.phoneHref}>{site.phoneDisplay}</a> ·{" "}
          <a className="font-semibold text-[#249f62]" href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </div>
    </div>
  );
}
