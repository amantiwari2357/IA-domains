"use client";

import { useEffect } from "react";
import AppInfo from "@/lib/web-meta";

function uuid() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export default function AnalyticsBeacon() {
  useEffect(() => {
    try {
      const anonKey = "ia_analytics_anon_id";
      const sessKey = "ia_analytics_session_id";
      let anon = localStorage.getItem(anonKey);
      if (!anon) {
        anon = uuid();
        localStorage.setItem(anonKey, anon);
      }
      let sess = sessionStorage.getItem(sessKey);
      if (!sess) {
        sess = uuid();
        sessionStorage.setItem(sessKey, sess);
      }

      const payload = JSON.stringify({
        events: [
          {
            event_id: uuid(),
            session_id: sess,
            anonymous_id: anon,
            event_type: "page_view",
            timestamp: new Date().toISOString(),
            properties: {
              domain: AppInfo.domainSlug,
              path: window.location.pathname,
              url: window.location.href,
              title: document.title,
              referrer: document.referrer || "",
            },
          },
        ],
      });

      const endpoint = "/api/analytics/collect/";
      if (navigator.sendBeacon) {
        navigator.sendBeacon(endpoint, new Blob([payload], { type: "application/json" }));
      } else {
        void fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: payload,
          keepalive: true,
        });
      }
    } catch {
      // non-blocking
    }
  }, []);

  return null;
}
