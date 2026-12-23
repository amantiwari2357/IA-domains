import type { Metadata } from "next";
import Link from "next/link";
import AppInfo from "@/lib/web-meta";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy | ${AppInfo.name}` },
  alternates: { canonical: `${AppInfo.mainUrl}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="section-shell section-padding" style={{ maxWidth: 720 }}>
      <p className="section-eyebrow">Legal</p>
      <h1 className="section-title font-display">Privacy Policy</h1>
      <p className="section-description">
        Enquiry details (name, email, optional phone) are used by Investors Avenue to respond to your
        interest in Three Sixty North Gurugram. We do not sell personal data. Contact{" "}
        <a href={`mailto:${AppInfo.email}`}>{AppInfo.email}</a>.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
