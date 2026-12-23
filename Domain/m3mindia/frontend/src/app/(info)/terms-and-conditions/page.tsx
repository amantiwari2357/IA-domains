import AppInfo from "@/utils/web-meta";
import { BreadcrumbComponent, BreadcrumbItem } from "@/lib/seo/schema/breadcrumb";
import { pageMetadata } from "@/lib/public";

export const metadata = pageMetadata(
  `Terms & Conditions | ${AppInfo.name}`,
  `Terms and conditions governing the use of ${AppInfo.name} at ${AppInfo.domain}.`,
  { canonicalPath: "/terms-and-conditions", absoluteTitle: true },
);

const breadcrumb: BreadcrumbItem[] = [
  { name: "Home", link: "/" },
  { name: "Terms & Conditions", link: "/terms-and-conditions" },
];

export default async function TermsAndConditionsPage() {

  return (
    <>
      <main className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        <BreadcrumbComponent breadcrumb={breadcrumb} />
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold text-[#1A1F36]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm text-gray-500">
            Last updated on {AppInfo.date}/{AppInfo.month}/{AppInfo.year}
          </p>
        </header>

        <section className="text-sm leading-relaxed text-gray-700 space-y-3">
          <p>
            These Terms &amp; Conditions (&quot;Terms&quot;) govern your access to and
            use of the website{" "}
            <span className="font-medium">https://{AppInfo.domain}</span> and any
            related mobile applications, products and services (collectively, the
            &quot;Services&quot;) provided by {AppInfo.name} (&quot;we&quot;,
            &quot;us&quot; or &quot;our&quot;). By accessing or using the Services,
            you agree to be bound by these Terms. If you do not agree to these
            Terms, you must not use the Services.
          </p>
        </section>

        <section className="text-sm leading-relaxed text-gray-700">
          <ol className="list-decimal list-inside space-y-4">
            <li>
              <span className="font-semibold">Eligibility.</span>{" "}
              You must be at least 18 years of age and legally competent to enter
              into a binding contract under applicable law to use the Services. By
              using the Services, you represent and warrant that you meet these
              eligibility requirements.
            </li>

            <li>
              <span className="font-semibold">Account Registration &amp; Security.</span>{" "}
              To access certain features, you may be required to create an account
              and provide accurate, current and complete information. You are
              responsible for maintaining the confidentiality of your login
              credentials and for all activities that occur under your account. You
              agree to notify us immediately of any unauthorised use of your
              account or any other breach of security.
            </li>

            <li>
              <span className="font-semibold">Use of the Services.</span>{" "}
              The Services are provided solely as an information and communication
              platform connecting property seekers, property owners, developers,
              brokers and related service providers. {AppInfo.name} is not a party
              to, and does not guarantee the completion or terms of, any
              transaction between users. You agree to use the Services only for
              lawful purposes and in accordance with these Terms and all applicable
              laws and regulations.
            </li>

            <li>
              <span className="font-semibold">User Content &amp; Listings.</span>{" "}
              You are solely responsible for all information, data, text, photos,
              media, listings and other materials (&quot;Content&quot;) you submit,
              upload or display through the Services. You represent and warrant
              that you have all necessary rights to such Content and that it is
              accurate, not misleading and does not infringe any third‑party rights
              or violate any law. {AppInfo.name} does not routinely verify or
              endorse user Content and shall not be responsible for any errors or
              omissions therein.
            </li>

            <li>
              <span className="font-semibold">Prohibited Activities.</span>{" "}
              You agree not to:
              <ul className="list-disc list-inside ml-4 mt-1 space-y-1">
                <li>
                  use the Services for any unlawful, fraudulent, misleading or
                  harmful purpose;
                </li>
                <li>
                  post or transmit any Content that is defamatory, obscene,
                  discriminatory, infringing or otherwise objectionable;
                </li>
                <li>
                  attempt to gain unauthorised access to the Services, other
                  accounts or computer systems;
                </li>
                <li>
                  use any automated means (including bots, crawlers or scrapers)
                  to access the Services without our prior written permission; or
                </li>
                <li>
                  interfere with or disrupt the integrity or performance of the
                  Services.
                </li>
              </ul>
            </li>

            <li>
              <span className="font-semibold">Intellectual Property.</span>{" "}
              All content and materials on the Services, including without
              limitation text, graphics, logos, icons, images, software and
              compilations thereof, are owned by {AppInfo.name} or its licensors
              and are protected by applicable intellectual property laws. You are
              granted a limited, non‑exclusive, non‑transferable, revocable licence
              to access and use the Services for your personal, non‑commercial use
              only. No rights are granted to you other than as expressly set forth
              in these Terms.
            </li>

            <li>
              <span className="font-semibold">Third‑Party Services &amp; Links.</span>{" "}
              The Services may contain links to third‑party websites, applications
              or services that are not owned or controlled by {AppInfo.name}. We
              do not endorse or assume any responsibility for any such
              third‑party sites or services. Your use of third‑party resources is
              at your own risk and subject to the terms and policies of those
              providers.
            </li>

            <li>
              <span className="font-semibold">Limitation of Liability.</span>{" "}
              To the fullest extent permitted by law, {AppInfo.name} and its
              directors, officers, employees and agents shall not be liable for any
              indirect, incidental, special, consequential or punitive damages, or
              any loss of profits, revenues, data or goodwill arising out of or in
              connection with your use of, or inability to use, the Services, even
              if we have been advised of the possibility of such damages.
            </li>

            <li>
              <span className="font-semibold">Indemnity.</span>{" "}
              You agree to indemnify, defend and hold harmless {AppInfo.name} and
              its affiliates, officers, directors, employees and agents from and
              against any and all claims, liabilities, damages, losses and
              expenses, including reasonable legal fees, arising out of or in any
              way connected with (a) your use of the Services, (b) your Content,
              or (c) your violation of these Terms or any applicable law.
            </li>

            <li>
              <span className="font-semibold">Termination.</span>{" "}
              We may suspend or terminate your access to the Services at any time,
              with or without notice, if we reasonably believe you have violated
              these Terms or if we discontinue the Services. Upon termination, all
              rights granted to you under these Terms will immediately cease.
            </li>

            <li>
              <span className="font-semibold">
                Governing Law &amp; Jurisdiction.
              </span>{" "}
              These Terms shall be governed by and construed in accordance with the
              laws of India. The courts having jurisdiction over {AppInfo.city},{" "}
              {AppInfo.state}, India shall have exclusive jurisdiction over any
              disputes arising from or relating to these Terms or the Services.
            </li>

            <li>
              <span className="font-semibold">Changes to These Terms.</span>{" "}
              We may update or modify these Terms from time to time. When we do, we
              will revise the &quot;Last updated&quot; date above. Your continued
              use of the Services after any such changes constitutes your
              acceptance of the updated Terms.
            </li>

            <li>
              <span className="font-semibold">Contact Us.</span>{" "}
              If you have any questions about these Terms or the Services, you can
              contact us at{" "}
              <span className="font-medium">{AppInfo.email}</span> or{" "}
              <span className="font-medium">{AppInfo.phone}</span>.
            </li>
          </ol>
        </section>
      </main>
    </>
  );
}

