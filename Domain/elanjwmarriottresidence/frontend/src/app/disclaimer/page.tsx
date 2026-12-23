import type { Metadata } from "next";
import Link from "next/link";
import AppInfo from "@/lib/web-meta";
import { content } from "@/lib/site-content";

export const metadata: Metadata = {
  title: { absolute: `Disclaimer | ${AppInfo.name}` },
  alternates: { canonical: `${AppInfo.mainUrl}/disclaimer` },
};

export default function DisclaimerPage() {
  return (
    <main className="elan-wrap elan-section" style={{ maxWidth: 720 }}>
      <p className="elan-section-kicker">Legal</p>
      <h1 className="elan-h2">Disclaimer</h1>
      <p className="elan-lead">{content.disclaimer}</p>
      <p className="elan-notice">{content.notice}</p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
