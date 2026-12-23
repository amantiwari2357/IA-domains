export type AnalyticsEvent = {
  eventName: string;
  domain: string;
  properties?: Record<string, unknown>;
  timestamp?: number;
};

export function trackEvent(event: AnalyticsEvent) {
  if (typeof window !== "undefined" && (window as any).dataLayer) {
    (window as any).dataLayer.push({
      event: event.eventName,
      domain: event.domain,
      ...event.properties,
      timestamp: event.timestamp || Date.now(),
    });
  }
}
