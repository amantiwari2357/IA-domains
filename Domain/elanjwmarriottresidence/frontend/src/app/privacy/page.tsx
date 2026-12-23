import type { Metadata } from "next";
import Link from "next/link";
import AppInfo from "@/lib/web-meta";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy | ${AppInfo.name}` },
  alternates: { canonical: `${AppInfo.mainUrl}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="elan-wrap elan-section" style={{ maxWidth: 720 }}>
      <p className="elan-section-kicker">Legal</p>
      <h1 className="elan-h2">Privacy Policy</h1>
      <p className="elan-lead">
        Enquiry details (name, phone, optional email) are used by Investors Avenue to respond to your
        interest in {AppInfo.name}. We do not sell personal data. Contact{" "}
        <a href={`mailto:${AppInfo.email}`}>{AppInfo.email}</a>.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
