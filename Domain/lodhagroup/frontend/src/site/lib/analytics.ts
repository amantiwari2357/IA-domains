"use client";

import { API_BASE_URL } from "@/site/api/env";

const ANONYMOUS_ID_KEY = "ia_analytics_anon_id";
const SESSION_ID_KEY = "ia_analytics_session_id";
const SESSION_LAST_ACTIVE_KEY = "ia_analytics_session_last_active";
const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

function generateUUID(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    try {
      return crypto.randomUUID();
    } catch {
      // Fallback below
    }
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getAnonymousId(): string {
  if (typeof window === "undefined") return "00000000-0000-0000-0000-000000000000";
  try {
    let anonId = localStorage.getItem(ANONYMOUS_ID_KEY);
    if (!anonId || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(anonId)) {
      anonId = generateUUID();
      localStorage.setItem(ANONYMOUS_ID_KEY, anonId);
    }
    return anonId;
  } catch {
    return generateUUID();
  }
}

export function getSessionId(): string {
  if (typeof window === "undefined") return "00000000-0000-0000-0000-000000000000";
  try {
    const now = Date.now();
    const lastActiveStr = sessionStorage.getItem(SESSION_LAST_ACTIVE_KEY);
    const lastActive = lastActiveStr ? parseInt(lastActiveStr, 10) : 0;
    let sessionId = sessionStorage.getItem(SESSION_ID_KEY);

    const isExpired = !lastActive || now - lastActive > SESSION_TIMEOUT_MS;
    const isValid = sessionId && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(sessionId);

    if (!isValid || isExpired || !sessionId) {
      sessionId = generateUUID();
      sessionStorage.setItem(SESSION_ID_KEY, sessionId);
    }
    sessionStorage.setItem(SESSION_LAST_ACTIVE_KEY, now.toString());
    return sessionId;
  } catch {
    return generateUUID();
  }
}

export type AnalyticsEventType =
  | "page_view"
  | "search_started"
  | "search_submitted"
  | "search_results_viewed"
  | "search_filter_applied"
  | "project_impression"
  | "project_clicked"
  | "project_viewed"
  | "project_gallery_opened"
  | "project_floor_plan_viewed"
  | "project_brochure_clicked"
  | "whatsapp_clicked"
  | "call_clicked"
  | "cta_clicked"
  | "enquiry_started"
  | "enquiry_submitted";

export interface AnalyticsEventPayload {
  event_id: string;
  session_id: string;
  anonymous_id: string;
  event_type: AnalyticsEventType;
  timestamp: string;
  properties: Record<string, unknown>;
}

// Global buffer for batching
let eventQueue: AnalyticsEventPayload[] = [];
let flushTimeout: ReturnType<typeof setTimeout> | null = null;

function getUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const utms: Record<string, string> = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].forEach((key) => {
    const val = params.get(key);
    if (val) utms[key] = val;
  });
  return utms;
}

export async function flushEvents() {
  if (eventQueue.length === 0) return;
  const batch = [...eventQueue];
  eventQueue = [];

  const endpoint =
    typeof window !== "undefined"
      ? "/api/analytics/collect/"
      : `${API_BASE_URL.replace(/\/+$/, "")}/api/analytics/collect/`;

  try {
    const payload = JSON.stringify({ events: batch });
    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      const ok = navigator.sendBeacon(endpoint, blob);
      if (ok) return;
    }

    await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    });
  } catch (err) {
    console.debug("[Analytics] Failed to send events:", err);
  }
}

export function trackEvent(eventType: AnalyticsEventType, properties: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;

  const event: AnalyticsEventPayload = {
    event_id: generateUUID(),
    session_id: getSessionId(),
    anonymous_id: getAnonymousId(),
    event_type: eventType,
    timestamp: new Date().toISOString(),
    properties: {
      domain: "lodhagroup",
      path: window.location.pathname,
      url: window.location.href,
      title: document.title,
      referrer: document.referrer || "",
      ...getUtmParams(),
      ...properties,
    },
  };

  eventQueue.push(event);

  if (flushTimeout) clearTimeout(flushTimeout);

  // High priority events send immediately
  if (["enquiry_submitted", "enquiry_started", "whatsapp_clicked", "call_clicked"].includes(eventType)) {
    void flushEvents();
  } else {
    flushTimeout = setTimeout(() => {
      void flushEvents();
    }, 1000);
  }
}

export function trackPageView(path = typeof window !== "undefined" ? window.location.pathname : "/", properties: Record<string, unknown> = {}) {
  trackEvent("page_view", {
    path,
    title: typeof document !== "undefined" ? document.title : "",
    url: typeof window !== "undefined" ? window.location.href : "",
    ...properties,
  });
}

export function trackSectionView(sectionName: string, properties: Record<string, unknown> = {}) {
  trackEvent("cta_clicked", {
    section: sectionName,
    interaction_type: "section_view",
    ...properties,
  });
}

export function trackProjectClick(project: { id?: string | number; name?: string; slug?: string }, section = "listing") {
  trackEvent("project_clicked", {
    project_id: project.slug || String(project.id || ""),
    project_name: project.name || "",
    section,
  });
}

export function trackCtaClick(ctaName: string, section?: string, additionalProps?: Record<string, unknown>) {
  trackEvent("cta_clicked", {
    cta_name: ctaName,
    section: section || "page",
    ...additionalProps,
  });
}
