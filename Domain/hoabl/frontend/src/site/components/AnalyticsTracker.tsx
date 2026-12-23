"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { trackPageView, trackEvent, flushEvents } from "@/site/lib/analytics";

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

  // 3. Global Click Listener for Enquire, CTA, & WhatsApp buttons
  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest("a, button");
      if (!target) return;

      const href = target.getAttribute("href") || "";
      const text = target.textContent?.trim().slice(0, 50) || "";
      const isWhatsApp = href.includes("wa.me") || href.includes("whatsapp.com") || text.toLowerCase().includes("whatsapp");
      const isCall = href.startsWith("tel:") || text.toLowerCase().includes("call");
      const isEnquire = text.toLowerCase().includes("enquire") || text.toLowerCase().includes("brochure") || text.toLowerCase().includes("viewing");

      if (isWhatsApp) {
        trackEvent("whatsapp_clicked", {
          cta_name: text || "WhatsApp",
          href,
          path: pathname,
        });
      } else if (isCall) {
        trackEvent("call_clicked", {
          cta_name: text || "Call",
          href,
          path: pathname,
        });
      } else if (isEnquire) {
        trackEvent("enquiry_started", {
          cta_name: text || "Enquire",
          path: pathname,
        });
      }
    };

    window.addEventListener("click", handleClick, { capture: true });

    // Flush pending events on page unload
    const handleUnload = () => {
      void flushEvents();
    };
    window.addEventListener("beforeunload", handleUnload);
    window.addEventListener("pagehide", handleUnload);

    return () => {
      window.removeEventListener("click", handleClick, { capture: true });
      window.removeEventListener("beforeunload", handleUnload);
      window.removeEventListener("pagehide", handleUnload);
    };
  }, [pathname]);

  return null;
}
