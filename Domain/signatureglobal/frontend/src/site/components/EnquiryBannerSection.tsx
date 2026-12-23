"use client";

import Image from "next/image";
import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";
import { siteContact } from "@/site/lib/site-contact";
import { DOMAIN_SLUG } from "@/site/api/env";

export interface EnquiryBannerSectionProps {
  projects?: any[];
}

function isExteriorImageUrl(url: any): boolean {
  if (typeof url !== "string" || !url.trim()) return false;
  const lower = url.toLowerCase();
  if (
    lower.includes("plan") ||
    lower.includes("map") ||
    lower.includes("layout") ||
    lower.includes("floor") ||
    lower.includes("blueprint") ||
    lower.includes("master")
  ) {
    return false;
  }
  return true;
}

function getExteriorImage(p: any): string {
  if (!p) return "";

  // 1. Check banner_image (commonly wide building exterior elevation)
  if (isExteriorImageUrl(p.banner_image)) return p.banner_image;

  // 2. Check main_image if exterior
  if (isExteriorImageUrl(p.main_image)) return p.main_image;

  // 3. Check image / hero_image
  if (isExteriorImageUrl(p.image)) return p.image;
  if (isExteriorImageUrl(p.hero_image)) return p.hero_image;

  // 4. Check gallery images array if present
  if (Array.isArray(p.images)) {
    const match = p.images.find((img: any) => {
      const src = typeof img === "string" ? img : img?.image || img?.url;
      return isExteriorImageUrl(src);
    });
    if (match) return typeof match === "string" ? match : match.image || match.url;
  }

  return "";
}

function isFeaturedProject(p: any): boolean {
  if (!p) return false;
  return (
    p.is_featured === true ||
    p.is_featured === "true" ||
    p.is_featured === 1 ||
    p.featured === true ||
    p.featured === "true" ||
    p.featured === 1 ||
    p.featured_property === true ||
    p.featured_property === "true" ||
    p.featured_property === 1
  );
}

export default function EnquiryBannerSection({
  projects: initialProjects,
}: EnquiryBannerSectionProps = {}) {
  const { mutate, isPending, isError, error, reset } = useSubmitEnquiry();
  const [submitted, setSubmitted] = useState(false);

  const [project, setProject] = useState<any>(() => {
    if (Array.isArray(initialProjects) && initialProjects.length > 0) {
      return (
        initialProjects.find((p) => isFeaturedProject(p) && isExteriorImageUrl(p.banner_image || p.main_image)) ||
        initialProjects.find(isFeaturedProject) ||
        initialProjects[0]
      );
    }
    return null;
  });

  useEffect(() => {
    if (Array.isArray(initialProjects) && initialProjects.length > 0) {
      const match =
        initialProjects.find((p) => isFeaturedProject(p) && isExteriorImageUrl(p.banner_image || p.main_image)) ||
        initialProjects.find(isFeaturedProject) ||
        initialProjects[0];
      setProject(match);
      return;
    }

    const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000")
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");

    fetch(`${base}/api/v1/public/domains/${DOMAIN_SLUG}/projects/`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        const list = Array.isArray(data?.results)
          ? data.results
          : Array.isArray(data)
          ? data
          : [];
        if (list.length > 0) {
          const featuredIds = Array.isArray(data?.featured_project_ids)
            ? new Set(data.featured_project_ids.map(Number))
            : null;
          const match =
            list.find(
              (p: any) =>
                (isFeaturedProject(p) || (featuredIds && featuredIds.has(Number(p.id)))) &&
                isExteriorImageUrl(p.banner_image || p.main_image)
            ) ||
            list.find(
              (p: any) => isFeaturedProject(p) || (featuredIds && featuredIds.has(Number(p.id)))
            ) ||
            list.find((p: any) => isExteriorImageUrl(p.banner_image || p.main_image)) ||
            list[0];
          setProject(match);
        }
      })
      .catch(() => {});
  }, [initialProjects]);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"Buyer" | "Broker">("Buyer");
  const [whatsAppUpdates, setWhatsAppUpdates] = useState(true);
  const [customImage, setCustomImage] = useState<string>("");
  const [customMobileImage, setCustomMobileImage] = useState<string>("");
  const [customHeading, setCustomHeading] = useState<string>("");

  useEffect(() => {
    const base = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000")
      .replace(/\/+$/, "")
      .replace(/\/api$/i, "");

    fetch(`${base}/api/v1/public/domains/${DOMAIN_SLUG}/content/?key=enquiry`)
      .then((res) => (res.ok ? res.json() : null))
      .then((items) => {
        if (Array.isArray(items)) {
          const item = items.find((i: any) => i.key === "enquiry");
          const body = item?.body || {};
          const img = body.desktop_image || body.image || body.banner_image;
          if (img && typeof img === "string" && img.trim()) {
            setCustomImage(img.trim());
          }
          const mImg = body.mobile_image || body.mobile_banner_image;
          if (mImg && typeof mImg === "string" && mImg.trim()) {
            setCustomMobileImage(mImg.trim());
          }
          if (body.heading && typeof body.heading === "string") {
            setCustomHeading(body.heading.trim());
          }
        }
      })
      .catch(() => {});
  }, []);

  // Exterior building image & project details
  const projectImage = getExteriorImage(project);
  const finalDesktopImage = customImage || projectImage;
  const finalMobileImage = customMobileImage || finalDesktopImage;
  const finalImage = finalDesktopImage;

  const projectName = project?.title || project?.name || "";

  const projectSlug = project?.slug || project?.id;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    reset();

    const cleanPhone = phone.replace(/\D/g, "");
    if (!fullName.trim() || cleanPhone.length !== 10) return;

    mutate(
      {
        name: fullName.trim(),
        phone: cleanPhone,
        email: email.trim() || undefined,
        property_id: projectSlug ? String(projectSlug) : undefined,
        budget: `Role: ${role} | WhatsApp Updates: ${whatsAppUpdates ? "Yes" : "No"}${
          projectName ? ` | Project: ${projectName}` : ""
        }`,
      },
      {
        onSuccess: () => {
          setSubmitted(true);
        },
      }
    );
  };

  return (
    <section className="relative py-6 sm:py-8 lg:py-10 bg-[#f9faf8] border-t border-gray-200">
      <div className="max-w-[1340px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
       

        <div className="bg-white rounded-3xl border border-gray-200/80 shadow-xl overflow-hidden flex flex-col lg:flex-row items-stretch">
          {/* Left Side: Clean High-Res Exterior Building Showcase (72%) */}
          <div className="relative w-full lg:w-[72%] min-h-[360px] sm:min-h-[440px] lg:min-h-[540px] bg-gray-900 overflow-hidden border-b lg:border-b-0 lg:border-r border-gray-100 group select-none">
            {finalMobileImage ? (
              <Image
                src={finalMobileImage}
                alt={projectName || "Project Banner"}
                fill
                unoptimized
                priority
                className={`${finalDesktopImage && finalDesktopImage !== finalMobileImage ? "sm:hidden" : ""} object-cover object-center`}
                sizes="100vw"
              />
            ) : null}
            {finalDesktopImage && finalDesktopImage !== finalMobileImage ? (
              <Image
                src={finalDesktopImage}
                alt={projectName || "Project Banner"}
                fill
                unoptimized
                priority
                className="hidden sm:block object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1024px) 100vw, 72vw"
              />
            ) : null}
            {!finalMobileImage && !finalDesktopImage ? (
              <div className="w-full h-full min-h-[360px] flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800 text-white/40 text-sm">
                Enquiry Banner
              </div>
            ) : null}
          </div>

          {/* Right Side: Form (28%) */}
          <div className="w-full lg:w-[28%] shrink-0 p-5 sm:p-6 lg:p-6 xl:p-7 flex flex-col justify-center bg-white">
            <h4 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 mb-4 sm:mb-5 leading-tight">
              {customHeading || "Talk to a Property Expert"}
            </h4>

            {submitted ? (
              <div className="text-center py-8 animate-fadeIn">
                <div className="w-14 h-14 rounded-full bg-green-100 text-green-700 flex items-center justify-center mx-auto mb-3">
                  <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h5 className="text-xl font-bold text-gray-900 mb-1">
                  Thank You, {fullName || "Valued Buyer"}!
                </h5>
                <p className="text-gray-600 text-sm max-w-sm mx-auto mb-5 leading-relaxed">
                  Your request has been received. Our senior property advisor will call you shortly on +91 {phone}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFullName("");
                    setPhone("");
                    setEmail("");
                  }}
                  className="px-6 py-2.5 bg-green-700 text-white rounded-full text-xs font-bold uppercase tracking-wider hover:bg-green-800 transition-colors cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Full Name Input */}
                <div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition-colors"
                  />
                </div>

                {/* Mobile Number Input */}
                <div>
                  <input
                    type="tel"
                    required
                    inputMode="numeric"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="Mobile Number"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition-colors"
                  />
                  {/* WhatsApp Toggle below Mobile Number */}
                  <div className="flex items-center justify-end gap-2 text-xs text-gray-500 mt-1.5 select-none">
                    <span>Get updates on WhatsApp</span>
                    <button
                      type="button"
                      onClick={() => setWhatsAppUpdates(!whatsAppUpdates)}
                      className={`w-8 h-4.5 rounded-full p-0.5 transition-colors cursor-pointer flex items-center ${
                        whatsAppUpdates ? "bg-[#15803d]" : "bg-gray-300"
                      }`}
                      aria-label="Toggle WhatsApp updates"
                    >
                      <span
                        className={`w-3.5 h-3.5 rounded-full bg-white shadow transform transition-transform ${
                          whatsAppUpdates ? "translate-x-3.5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Email Address Input */}
                <div>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email Address"
                    className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600 transition-colors"
                  />
                </div>

                {/* Role Selector: I am a Buyer / Broker */}
                <div className="pt-1 flex items-center gap-2 sm:gap-3 flex-wrap">
                  <span className="text-xs sm:text-sm font-medium text-gray-700">
                    I am a
                  </span>
                  {(["Buyer", "Broker"] as const).map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setRole(item)}
                      className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                        role === item
                          ? "bg-slate-100 text-gray-900 border border-gray-400 shadow-xs"
                          : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>

                {/* Error Alert */}
                {isError && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded text-red-600 text-xs">
                    {error instanceof Error ? error.message : "Unable to submit enquiry. Please try again."}
                  </div>
                )}

                {/* Action Row: Talk to an Expert button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isPending || !fullName.trim() || phone.length !== 10}
                    className="w-full py-3 px-5 bg-[#16a34a] hover:bg-[#15803d] text-white font-bold text-sm sm:text-base rounded-full shadow-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isPending ? (
                      <>
                        <span className="animate-spin">⌛</span>
                        <span>Connecting...</span>
                      </>
                    ) : (
                      "Talk to an Expert"
                    )}
                  </button>
                </div>

                {/* Legal Disclaimer */}
                <div className="pt-3 border-t border-gray-100">
                 
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
