import type { Metadata } from "next";
import DisclaimerClient from "./DisclaimerClient";

export const metadata: Metadata = {
  title: { absolute: "Disclaimer & Terms of Usage | Signature Global" },
  description:
    "Official statutory legal disclaimer, RERA compliance notices, and property information terms for Signature Global (India) Limited.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return <DisclaimerClient />;
}
