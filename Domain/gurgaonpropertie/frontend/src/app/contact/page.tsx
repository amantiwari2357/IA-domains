import type { Metadata } from "next";
import { site } from "@/lib/site";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: `Contact ${site.name}`,
  description: `Get in touch with the ${site.name} team for property enquiries in ${site.areaLabel}.`,
  alternates: { canonical: "/contact/" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto grid max-w-5xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2">
      <div>
        <h1 className="text-3xl font-black text-[#16305c]">Contact us</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
          Looking for a property in {site.areaLabel}? Share your requirement and our local experts
          will get back to you with curated options.
        </p>
        <ul className="mt-8 space-y-4 text-sm">
          <li className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="font-bold text-[#16305c]">Phone / WhatsApp</p>
            <a href={site.phoneHref} className="mt-1 block font-semibold text-[#249f62]">{site.phoneDisplay}</a>
            <p className="text-xs text-slate-400">{site.officeHours}</p>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="font-bold text-[#16305c]">Email</p>
            <a href={`mailto:${site.email}`} className="mt-1 block font-semibold text-[#249f62]">{site.email}</a>
          </li>
          <li className="rounded-2xl border border-slate-200 bg-white p-4">
            <p className="font-bold text-[#16305c]">Office</p>
            <p className="mt-1 text-slate-600">{site.address}</p>
          </li>
        </ul>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-lg font-extrabold text-[#16305c]">Send an enquiry</h2>
        <div className="mt-4">
          <EnquiryForm />
        </div>
      </div>
    </div>
  );
}
