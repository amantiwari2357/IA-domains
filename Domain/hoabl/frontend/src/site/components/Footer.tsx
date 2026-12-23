
"use client";

import { useState, type FormEvent } from "react";
import { useSiteTheme } from "@/site/components/SiteThemeProvider";
import { EdgeButton } from "@/site/components/edge/EdgeButton";
import { useEnquire } from "@/site/components/edge/EnquireProvider";

const NAV = [
  ["Overview", "overview"],
  ["Pricing", "pricing"],
  ["Floor Plans", "plans"],
  ["Gallery", "gallery"],
  ["Amenities", "amenities"],
  ["Connectivity", "connectivity"],
  ["Virtual Tour", "tour"],
  ["Developer", "developer"],
] as const;

const RERA = "RERAHPSHP04180029";

export default function Footer() {
  const theme = useSiteTheme();
  const { enquire } = useEnquire();

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
  });

  const [formError, setFormError] = useState("");

  const footerTheme = (theme.footer || {}) as Record<
    string,
    unknown
  >;

  const headline =
    (typeof footerTheme.text === "string" &&
      footerTheme.text.trim()) ||
    "Your mountain chapter begins here.";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const name = formData.name.trim();
    const phone = formData.phone.replace(/\D/g, "");

    if (name.length < 2) {
      setFormError("Please enter your full name.");
      return;
    }

    if (phone.length < 10 || phone.length > 15) {
      setFormError("Please enter a valid mobile number.");
      return;
    }

    setFormError("");

    // Opens the existing enquiry flow.
    // IMPORTANT: useEnquire must support prefilled fields
    // separately for name and phone to reach the backend.
    enquire("Footer enquiry");
  };

  return (
    <footer
      id="footer"
      className="
        relative overflow-hidden
        bg-[var(--domain-forest,#1F3D30)]
        text-[var(--domain-forest-fg,#F3EEE3)]
      "
    >
      {/* Decorative top border */}
      <div className="h-[2px] bg-gradient-to-r from-transparent via-[#C4A054] to-transparent" />

      <div className="mx-auto max-w-[1500px] px-5 py-8 sm:px-8 lg:px-16 lg:py-10">

        {/* Main footer */}
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.65fr_1fr] lg:gap-10">

          {/* Brand and project information */}
          <div>
            <span className="mb-5 inline-block text-[11px] font-semibold uppercase tracking-[0.25em] text-[#C4A054]">
              Exclusive Himalayan Living
            </span>

            <h2 className="max-w-md font-display text-4xl leading-[1.15] sm:text-5xl">
              {headline}
            </h2>

            <div className="my-7 h-[1px] w-16 bg-[#C4A054]" />

            <p className="max-w-md text-sm leading-7 text-[#F3EEE3]/75">
              Discover The Ridge Mashobra by HoABL,
              featuring exclusive 3 & 4 BHK
              ultra-luxury villas surrounded by
              breathtaking Himalayan landscapes
              near Shimla.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-[#C4A054]">◆</span>
                <p className="text-sm text-[#F3EEE3]/80">
                  Mashobra, Shimla, Himachal Pradesh
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[#C4A054]">◆</span>
                <p className="text-sm text-[#F3EEE3]/80">
                  3 & 4 BHK Ultra-Luxury Villas
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-[#C4A054]">◆</span>
                <p className="text-sm text-[#F3EEE3]/80">
                  HP RERA: {RERA}
                </p>
              </div>
            </div>
          </div>

          {/* Quick navigation */}
          <nav aria-label="Footer navigation">
            <h3 className="mb-7 font-display text-2xl">
              Explore
            </h3>

            <div className="mb-7 h-[1px] w-12 bg-[#C4A054]" />

            <ul className="grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-1">
              {NAV.map(([label, id]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="
                      group inline-flex items-center gap-3
                      text-sm text-[#F3EEE3]/70
                      transition-colors duration-200
                      hover:text-[#C4A054]
                      focus-visible:rounded-sm
                      focus-visible:outline
                      focus-visible:outline-2
                      focus-visible:outline-offset-4
                      focus-visible:outline-[#C4A054]
                    "
                  >
                    <span
                      aria-hidden="true"
                      className="
                        text-[#C4A054]
                        transition-transform duration-200
                        group-hover:translate-x-1
                      "
                    >
                      →
                    </span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Quick enquiry */}
          <div>
            <div className="rounded-xl border border-[#C4A054]/30 bg-[#F3EEE3] p-6 shadow-xl sm:p-8">

              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A17D37]">
                Private Consultation
              </span>

              <h3 className="mt-3 font-display text-3xl text-[#1F3D30]">
                Enquire Now
              </h3>

              <form
                onSubmit={handleSubmit}
                className="mt-7 space-y-5"
              >
                <div>
                  <label
                    htmlFor="footer-name"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1F3D30]"
                  >
                    Full Name *
                  </label>

                  <input
                    id="footer-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={2}
                    maxLength={100}
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        name: e.target.value,
                      }));
                      setFormError("");
                    }}
                    className="
                      w-full rounded-md border
                      border-[#1F3D30]/20
                      bg-white px-4 py-3
                      text-sm text-[#1F3D30]
                      outline-none
                      transition-colors
                      placeholder:text-[#1F3D30]/40
                      focus:border-[#C4A054]
                      focus:ring-2 focus:ring-[#C4A054]/20
                    "
                  />
                </div>

                <div>
                  <label
                    htmlFor="footer-phone"
                    className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[#1F3D30]"
                  >
                    Mobile Number *
                  </label>

                  <input
                    id="footer-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    placeholder="+91 Mobile Number"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        phone: e.target.value,
                      }));
                      setFormError("");
                    }}
                    className="
                      w-full rounded-md border
                      border-[#1F3D30]/20
                      bg-white px-4 py-3
                      text-sm text-[#1F3D30]
                      outline-none
                      transition-colors
                      placeholder:text-[#1F3D30]/40
                      focus:border-[#C4A054]
                      focus:ring-2 focus:ring-[#C4A054]/20
                    "
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="text-xs text-red-700"
                  >
                    {formError}
                  </p>
                )}

                <EdgeButton
                  type="submit"
                  className="
                    btn-border-fill
                    w-full rounded-md
                    px-5 py-3.5
                    text-sm font-semibold
                    uppercase tracking-wider
                  "
                >
                  Request Details →
                </EdgeButton>
              </form>
            </div>
          </div>
        </div>

        {/* Legal disclaimer */}
        <div className="mt-8 border-t border-[#F3EEE3]/15 pt-6">
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.15em] text-[#C4A054]">
            Project Disclaimer
          </h4>

          <p className="max-w-6xl text-xs leading-6 text-[#F3EEE3]/55">
            The website hoablproperties.in is operated and managed by Envestors Avenue Pvt. Ltd., a real estate channel partner registered with HRERA, Gurugram (Registration No. HARERA/GGM/1958/1553/2022/326). This website is an independent channel partner website and is not the official website of House of Abhinandan Lodha (HOABL). Envestors Avenue Pvt. Ltd. is not the developer or owner of the projects advertised unless expressly stated otherwise. All project details, prices, offers, specifications, availability, approvals and other information are subject to change and should be verified directly with the respective developer. Images and visuals, where used, may be illustrative. Users are advised to independently verify all relevant information and documents before making any booking, purchase or investment decision.
          </p>
        </div>

        {/* Bottom copyright */}
        <div className="mt-8 flex flex-col gap-4 border-t border-[#F3EEE3]/15 pt-7 text-xs text-[#F3EEE3]/60 md:flex-row md:items-center md:justify-between">

          <p>
            © {new Date().getFullYear()} Investors Avenue.
            All Rights Reserved.
          </p>

          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <span>The Ridge Mashobra by HoABL</span>
            <span>HP RERA: {RERA}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
