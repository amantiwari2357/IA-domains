import AppInfo from "@/utils/web-meta";
import SchemaScript, { BreadcrumbComponent, BreadcrumbItem } from "@/lib/seo/schema/breadcrumb";
import FooterPropertyLink from "@/components/common/footer-property-link";
import { pageMetadata } from "@/lib/public";

export const metadata = pageMetadata(
  `Disclaimer | ${AppInfo.name}`,
  `Legal disclaimer for ${AppInfo.name}, a real estate information and services platform at ${AppInfo.domain}.`,
  { canonicalPath: "/disclaimer", absoluteTitle: true },
);

const breadcrumb: BreadcrumbItem[] = [
  { name: "Home", link: "/" },
  { name: "Disclaimer", link: "/disclaimer" },
];

export default async function DisclaimerPage() {

  return (
    <>
      <main className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        <BreadcrumbComponent breadcrumb={breadcrumb} />
        <header className="space-y-2">
          <h1 className="text-2xl md:text-3xl font-semibold text-[#1A1F36]">
            Disclaimer
          </h1>
        </header>

        <section className="space-y-3 text-sm leading-relaxed text-gray-700">
          <ol className="list-decimal list-inside space-y-2">
            <li>
              {AppInfo.name} will take all reasonable measures to avoid any
              misrepresentation, fraud, illegal or unlawful action/inaction by any
              person using the Services of {AppInfo.domain}, but does not guarantee
              the accuracy, correctness or reliability of any information, content
              or user of the platform. As a user, you are expected to be alert and
              verify the accuracy and correctness of any information submitted by
              any user on {AppInfo.domain}. Anything provided on this site is for
              your reference only and should not be treated as legal, financial or
              investment advice from {AppInfo.name}. Before acting on any such
              information, you should consult an appropriate professional advisor.
            </li>

            <li>
              Your use of the {AppInfo.name} Services is at your sole risk. This
              Disclaimer and our Terms of Use strictly limit our liability, and{" "}
              {AppInfo.name} does not provide any warranty for the Services. The
              Website is only a platform/medium for communication between property
              seekers, property providers and property‑related service providers.
            </li>

            <li>
              {AppInfo.name} is not responsible for verifying the authenticity of
              user‑generated content on the site, including but not limited to
              property price, plans, location, opinions or suggestions, and shall
              not be responsible for any loss or damages caused to any user as a
              result of relying on such content. We do not guarantee or confirm the
              financial capability of any user and do not accept any obligation
              arising from transactions between buyers and sellers or
              lessors/lessees.
            </li>

            <li>
              {AppInfo.name} assumes no responsibility for any error, omission,
              interruption, deletion, defect, delay in operation or transmission,
              communications line failure, theft or destruction, unauthorised
              access to, or alteration of, user communications or data. We are not
              responsible for any technical malfunction of telephone networks,
              computer systems, servers, providers, software, failure of email or
              players on account of technical problems or traffic congestion on the
              internet or any website, including injury or damage to any person&apos;s
              computer related to or resulting from use of our Website or
              Services.
            </li>

            <li>
              Under no circumstances will {AppInfo.name} be responsible for any
              loss or damage resulting from anyone&apos;s use of the Website or the
              Services and/or any content or data posted on {AppInfo.domain} or
              transmitted to users. Any exchange of information/messages through
              the platform shall not in any way be construed as an offer and/or
              recommendation from/by {AppInfo.name}.
            </li>

            <li>
              The User shall ensure that, while using the Services, all applicable
              laws, rules and regulations are strictly complied with. {AppInfo.name}{" "}
              shall not be liable in any manner whatsoever for any default of any
              nature by the User.
            </li>

            <li>
              We do not warrant that {AppInfo.domain} or any websites linked to it
              will be free of operational hazards, errors, viruses, worms or other
              harmful components. Any material downloaded or otherwise obtained
              through the use of the Services is accessed at your own discretion
              and risk, and you will be solely responsible for any damage to your
              computer system or loss of data that results from the download of any
              such material.
            </li>

            <li>
              {AppInfo.name} may not be directly involved in transactions between
              parties using the Website and may act only as a source of
              information. There are inherent risks in dealing with persons acting
              under false pretences. It is extremely important that you exercise
              caution and due diligence throughout your dealings with others on
              this site. {AppInfo.name} does not control the behaviour of
              participants and does not guarantee that users will complete the
              transactions they describe on our site.
            </li>

            <li>
              By using this Website and the Services, you acknowledge that you have
              read, understood and agree to this Disclaimer and our Terms of Use.
            </li>
          </ol>
        </section>

        <section className="space-y-2 text-sm leading-relaxed text-gray-700">
          <h2 className="text-lg font-semibold text-[#1A1F36]">
            Looking for something else?
          </h2>
          <p>
            You can reach us at{" "}
            <span className="font-medium">{AppInfo.phone}</span> or{" "}
            <span className="font-medium">{AppInfo.email}</span>.
          </p>
        </section>
      </main>
      <FooterPropertyLink />
    </>
  );
}

