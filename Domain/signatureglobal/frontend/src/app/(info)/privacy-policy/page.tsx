import type { Metadata } from "next";
import PrivacyPolicyClient from "./PrivacyPolicyClient";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Signature Global" },
  description:
    "Learn how Signature Global (India) Limited collects, uses, and protects your personal information under the Digital Personal Data Protection Act, 2023.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyClient />;
}
