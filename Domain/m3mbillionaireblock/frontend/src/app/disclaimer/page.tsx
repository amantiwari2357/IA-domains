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
    <main className="m3m-wrap m3m-section" style={{ maxWidth: 720 }}>
      <p className="m3m-kicker">Legal</p>
      <h1 className="m3m-h2">Disclaimer</h1>
      <p className="m3m-lead">{content.disclaimer}</p>
      <p style={{ marginTop: "2rem" }}>
        <Link href="/">← Back</Link>
      </p>
    </main>
  );
}
