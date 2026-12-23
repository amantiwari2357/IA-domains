import type { Metadata } from "next";
import DecodingLandPageClient from "@/site/components/decoding/DecodingLandPageClient";

export const metadata: Metadata = {
  title: { absolute: "Decoding Land | M3M India" },
  description:
    "Understand land ownership and branded land investment — why land stands the test of time, how branded land stands apart, and why buyers choose M3M India.",
  alternates: { canonical: "/decoding-land" },
};

export default function DecodingLandPage() {
  return (
    <main className="pt-16 lg:pt-[72px]">
      <DecodingLandPageClient />
    </main>
  );
}
