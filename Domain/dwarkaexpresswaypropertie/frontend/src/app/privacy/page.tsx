import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  alternates: { canonical: "/privacy/" },
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-black text-[#16305c]">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-600">
        <p>{site.name} respects your privacy. This policy explains what information we collect and how we use it.</p>
        <h2 className="text-lg font-extrabold text-[#16305c]">Information we collect</h2>
        <p>When you submit an enquiry form we collect your name, phone number, email (optional) and the page you were viewing. We also collect standard analytics data such as pages visited and approximate location.</p>
        <h2 className="text-lg font-extrabold text-[#16305c]">How we use it</h2>
        <p>Your details are used only to respond to your property enquiry and improve the website. We do not sell your personal information to third parties.</p>
        <h2 className="text-lg font-extrabold text-[#16305c]">Cookies</h2>
        <p>We use minimal cookies for site functionality and anonymous analytics. You can disable cookies in your browser settings.</p>
        <h2 className="text-lg font-extrabold text-[#16305c]">Contact</h2>
        <p>For privacy questions write to <a className="font-semibold text-[#249f62]" href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </div>
    </div>
  );
}
