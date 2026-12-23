import type { Metadata } from "next";
import Header from "@/site/components/Header";
import Footer from "@/site/components/Footer";

export const metadata: Metadata = {
  title: { absolute: "Privacy Policy | Elan Group" },
  description:
    "Learn how Elan Group collects, uses, and protects your personal information when you use our website and services.",
  alternates: { canonical: "/privacy-policy" },
};

const sections = [
  {
    title: "1. Introduction",
    body: [
      "Elan Group (“Elan”, “we”, “us”, or “our”) respects your privacy and is committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, submit enquiry forms, or otherwise interact with our services.",
      "By using our website or providing your information to us, you agree to the practices described in this Policy.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: [
      "We may collect personal information that you voluntarily provide, including your name, email address, phone number, city, preferred project, and any other details submitted through enquiry or contact forms.",
      "We may also automatically collect certain technical information such as IP address, browser type, device information, pages visited, and referring URLs through cookies and similar technologies, to improve website performance and user experience.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: [
      "We use your information to respond to enquiries, share project details, schedule consultations, and provide customer support.",
      "We may also use your information for internal analytics, service improvement, marketing communications (where permitted), compliance with legal obligations, and to protect our rights and prevent fraud or misuse.",
    ],
  },
  {
    title: "4. Sharing of Information",
    body: [
      "We do not sell your personal information. We may share information with trusted service providers, channel partners, or affiliates who assist us in delivering services, subject to appropriate confidentiality obligations.",
      "We may also disclose information when required by law, regulation, legal process, or governmental request, or to protect the rights, property, or safety of Elan Group, our customers, or others.",
    ],
  },
  {
    title: "5. Cookies and Tracking",
    body: [
      "Our website may use cookies and similar technologies to remember preferences, understand usage patterns, and enhance your browsing experience. You can manage cookie preferences through your browser settings. Disabling cookies may affect certain features of the website.",
    ],
  },
  {
    title: "6. Data Security",
    body: [
      "We implement reasonable administrative, technical, and physical safeguards designed to protect personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is completely secure.",
    ],
  },
  {
    title: "7. Data Retention",
    body: [
      "We retain personal information for as long as needed to fulfil the purposes described in this Policy, comply with legal and regulatory requirements, resolve disputes, and enforce our agreements.",
    ],
  },
  {
    title: "8. Your Choices and Rights",
    body: [
      "Subject to applicable law, you may request access to, correction of, or deletion of your personal information, or withdraw consent for marketing communications. To exercise these rights, please contact us using the details below.",
    ],
  },
  {
    title: "9. Third-Party Links",
    body: [
      "Our website may contain links to third-party websites or services. We are not responsible for the privacy practices or content of those third parties. We encourage you to review their privacy policies before providing any personal information.",
    ],
  },
  {
    title: "10. Children’s Privacy",
    body: [
      "Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, please contact us so we can take appropriate action.",
    ],
  },
  {
    title: "11. Updates to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. The revised version will be posted on this page with an updated effective date. Continued use of our website after changes constitutes acceptance of the updated Policy.",
    ],
  },
  {
    title: "12. Contact Us",
    body: [
      "If you have questions about this Privacy Policy or our data practices, please contact us:",
      "Elan Group\nEmail: info@elanlimited.com",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-burgundy pt-28 lg:pt-36 pb-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-gold-light text-xs tracking-[0.25em] uppercase mb-3 font-semibold">
              Legal
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-white font-medium mb-4">
              Privacy Policy
            </h1>
            <p className="text-white/60 max-w-2xl text-base leading-relaxed">
              Effective date: {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          </div>
        </section>

        <section className="py-14 lg:py-20 bg-[#0a0310]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="font-serif text-xl sm:text-2xl text-white font-medium mb-4">
                  {section.title}
                </h2>
                <div className="space-y-3">
                  {section.body.map((para) => (
                    <p
                      key={para.slice(0, 40)}
                      className="text-white/55 text-sm sm:text-base leading-relaxed whitespace-pre-line"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
