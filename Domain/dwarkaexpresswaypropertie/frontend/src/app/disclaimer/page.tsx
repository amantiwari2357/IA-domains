import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  alternates: { canonical: "/disclaimer/" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-black text-[#16305c]">Disclaimer</h1>
      <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600">
        <p>
          {site.name} ({site.url}) is an independent property information portal operated for
          enquiry and discovery purposes. It is not the official website of any builder, developer
          or broker mentioned on this site.
        </p>
        <h2 className="text-lg font-extrabold text-[#16305c]">Listing accuracy</h2>
        <p>
          Project details — including pricing, configurations, possession timelines, amenities and
          RERA information — are compiled from publicly available sources and developer disclosures.
          They may be incomplete, outdated or change without notice. Always verify on the official
          Haryana RERA portal (haryanarera.gov.in) and with the developer before any booking or
          payment.
        </p>
        <h2 className="text-lg font-extrabold text-[#16305c]">No endorsement</h2>
        <p>
          The appearance of a project or builder on {site.name} does not constitute an endorsement,
          guarantee or warranty of quality, legality or investment returns.
        </p>
        <h2 className="text-lg font-extrabold text-[#16305c]">Liability</h2>
        <p>
          {site.name} is not liable for decisions made on the basis of information on this website.
          Transactions, if any, are between buyers and builders/brokers directly.
        </p>
      </div>
    </div>
  );
}
