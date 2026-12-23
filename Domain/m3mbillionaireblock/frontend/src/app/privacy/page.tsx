import type { Metadata } from "next";
import Link from "next/link";
import AppInfo from "@/lib/web-meta";

export const metadata: Metadata = {
  title: { absolute: `Privacy Policy | ${AppInfo.name}` },
  alternates: { canonical: `${AppInfo.mainUrl}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="m3m-wrap m3m-section" style={{ maxWidth: 720 }}>
      <p className="m3m-kicker">Legal</p>
      <h1 className="m3m-h2">Privacy</h1>
      <p className="m3m-lead">
        We use your enquiry details to respond about {AppInfo.name}. Processed by Investors Avenue.
        Contact <a href={`mailto:${AppInfo.email}`}>{AppInfo.email}</a>.
      </p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
