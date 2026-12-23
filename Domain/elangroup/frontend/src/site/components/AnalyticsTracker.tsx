"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackPageView, trackEvent } from "@/site/lib/analytics";

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const trackedSectionsRef = useRef<Set<string>>(new Set());

  // 1. Track Page View on route / search parameter changes
  useEffect(() => {
    const fullPath = searchParams?.toString() ? `${pathname}?${searchParams.toString()}` : pathname;
    trackPageView(fullPath, {
      search: searchParams?.toString() || "",
    });

    // Reset tracked sections on page transition
    trackedSectionsRef.current.clear();
  }, [pathname, searchParams]);

  // 2. Section Visibility Tracking via IntersectionObserver
  useEffect(() => {
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            const sectionName =
              target.getAttribute("data-track-section") ||
              target.getAttribute("id") ||
              target.querySelector("h1, h2, h3")?.textContent?.trim().slice(0, 40) ||
              "unknown_section";

            if (sectionName && !trackedSectionsRef.current.has(sectionName)) {
              trackedSectionsRef.current.add(sectionName);
              trackEvent("cta_clicked", {
                interaction_type: "section_view",
                section: sectionName,
                path: pathname,
              });
            }
          }
        });
      },
      { threshold: 0.25 }
    );

    const sectionElements = document.querySelectorAll("section, [data-track-section], header, footer");
    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, [pathname]);

  // 3. Global click tracking for CTAs, WhatsApp, and Call buttons
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a, button");
      if (!target) return;

      const href = target.getAttribute("href") || "";
      const text = target.textContent?.trim().slice(0, 50) || "";
      const closestSection = target.closest("section, [data-track-section], header, footer");
      const sectionName =
        closestSection?.getAttribute("data-track-section") ||
        closestSection?.getAttribute("id") ||
        "page";

      if (href.startsWith("https://wa.me") || href.includes("whatsapp") || target.getAttribute("aria-label")?.includes("WhatsApp")) {
        trackEvent("whatsapp_clicked", {
          section: sectionName,
          target_url: href,
          label: text,
        });
        return;
      }

      if (href.startsWith("tel:")) {
        trackEvent("call_clicked", {
          section: sectionName,
          phone: href.replace("tel:", ""),
          label: text,
        });
        return;
      }

      if (text.toLowerCase().includes("enquire") || text.toLowerCase().includes("inquire")) {
        trackEvent("enquiry_started", {
          section: sectionName,
          cta_label: text,
        });
        return;
      }

      if (target.tagName.toLowerCase() === "button" || target.classList.contains("btn") || target.getAttribute("role") === "button") {
        trackEvent("cta_clicked", {
          section: sectionName,
          cta_label: text,
          href,
        });
      }
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, [pathname]);

  return null;
}
