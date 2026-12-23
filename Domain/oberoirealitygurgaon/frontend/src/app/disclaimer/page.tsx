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
    <main className="section-shell section-padding" style={{ maxWidth: 720 }}>
      <p className="section-eyebrow">Legal</p>
      <h1 className="section-title font-display">Disclaimer</h1>
      <p className="section-description">{content.disclaimer}</p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
