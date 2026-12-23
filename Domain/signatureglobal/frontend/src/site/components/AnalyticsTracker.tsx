"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { API_BASE_URL, DOMAIN_SLUG } from "@/site/api/env";

function generateUUID(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getAnonymousId(): string {
  if (typeof window === "undefined") return generateUUID();
  let id = localStorage.getItem("ia_anonymous_id");
  if (!id) {
    id = generateUUID();
    localStorage.setItem("ia_anonymous_id", id);
  }
  return id;
}

function getSessionId(): string {
  if (typeof window === "undefined") return generateUUID();
  let id = sessionStorage.getItem("ia_session_id");
  if (!id) {
    id = generateUUID();
    sessionStorage.setItem("ia_session_id", id);
  }
  return id;
}

export function sendAnalyticsEvent(
  eventType: string,
  extraProperties: Record<string, unknown> = {}
) {
  if (typeof window === "undefined") return;

  try {
    const anonymousId = getAnonymousId();
    const sessionId = getSessionId();
    const eventId = generateUUID();

    const urlParams = new URLSearchParams(window.location.search);
    const utmSource = urlParams.get("utm_source") || "";
    const utmMedium = urlParams.get("utm_medium") || "";
    const utmCampaign = urlParams.get("utm_campaign") || "";

    const payload = {
      events: [
        {
          event_id: eventId,
          session_id: sessionId,
          anonymous_id: anonymousId,
          event_type: eventType,
          timestamp: new Date().toISOString(),
          properties: {
            domain: DOMAIN_SLUG || "signatureglobal",
            path: window.location.pathname,
            url: window.location.href,
            title: document.title,
            referrer: document.referrer || "",
            utm_source: utmSource,
            utm_medium: utmMedium,
            utm_campaign: utmCampaign,
            ...extraProperties,
          },
        },
      ],
    };

    const base = (API_BASE_URL || "http://localhost:8000").replace(/\/+$/, "").replace(/\/api$/i, "");
    const endpoint = `${base}/api/analytics/collect/`;

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([JSON.stringify(payload)], { type: "application/json" });
      const sent = navigator.sendBeacon(endpoint, blob);
      if (sent) return;
    }

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: true,
    }).catch(() => {
      // Silently catch network failures so user experience is never impacted
    });
  } catch {
    // Silently ignore
  }
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastPath = useRef("");

  useEffect(() => {
    const currentUrl = `${pathname}${searchParams ? `?${searchParams.toString()}` : ""}`;
    if (lastPath.current === currentUrl) return;
    lastPath.current = currentUrl;

    // Project ID if on project detail
    let projectId = "";
    if (pathname.startsWith("/projects/")) {
      projectId = pathname.replace("/projects/", "").replace(/\/+$/, "");
    }

    sendAnalyticsEvent("page_view", {
      project_id: projectId || undefined,
    });
  }, [pathname, searchParams]);

  // Global click listeners for Tel, WhatsApp, and CTA buttons
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const link = target.closest("a");
      if (link) {
        const href = link.getAttribute("href") || "";
        if (href.startsWith("tel:")) {
          sendAnalyticsEvent("call_clicked", { phone: href.replace("tel:", "") });
          return;
        }
        if (href.includes("whatsapp.com") || href.includes("wa.me")) {
          sendAnalyticsEvent("whatsapp_clicked", { url: href });
          return;
        }
      }

      const button = target.closest("button");
      if (button) {
        const text = (button.innerText || button.getAttribute("aria-label") || "").trim().slice(0, 50);
        if (text) {
          sendAnalyticsEvent("cta_clicked", { label: text });
        }
      }
    };

    window.addEventListener("click", handleClick, { passive: true });
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return null;
}
