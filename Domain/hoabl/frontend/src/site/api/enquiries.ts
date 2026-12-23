import { DOMAIN_SLUG } from "./env";
import { getSessionId, trackEvent } from "../lib/analytics";

/** Same Investors Avenue public enquiry endpoint (shared InquiryFormResponse). */
const PRE_INQUIRY_ENDPOINT = "/api/public/pre_inquiry";

export type EnquiryPayload = {
  property_id?: string;
  name: string;
  phone: string;
  budget?: string;
  email?: string;
  source?: string;
  page_url?: string;
  domain?: string;
};

export type EnquiryResponse = {
  statusCode: number;
  message: string | null;
  data?: unknown;
};

export async function submitEnquiry(payload: EnquiryPayload): Promise<EnquiryResponse> {
  const baseUrl =
    typeof window !== "undefined"
      ? ""
      : (process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL || "https://api.investorsavenue.co.in").replace(/\/+$/, "");

  const sessionId = typeof window !== "undefined" ? getSessionId() : undefined;

  const res = await fetch(`${baseUrl}${PRE_INQUIRY_ENDPOINT}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Domain": payload.domain || DOMAIN_SLUG || "hoabl",
      ...(sessionId ? { "X-Session-ID": sessionId } : {}),
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || undefined,
      page_url: payload.page_url || (typeof window !== "undefined" ? window.location.href : ""),
      source: payload.source || (payload.property_id ? `hoabl-project:${payload.property_id}` : "hoabl-enquiry-form"),
      property_id: payload.property_id || undefined,
      budget: payload.budget || undefined,
      domain: payload.domain || DOMAIN_SLUG || "hoabl",
      session_id: sessionId,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data?.message || "Failed to submit enquiry");
  }

  // Authoritative client-side conversion event
  try {
    trackEvent("enquiry_submitted", {
      lead_name: payload.name.trim(),
      domain: payload.domain || DOMAIN_SLUG || "hoabl",
      source: payload.source || "hoabl-enquiry",
      property_id: payload.property_id,
    });
  } catch {
    // Non-blocking
  }

  return data;
}

export const enquiriesApi = {
  create(payload: EnquiryPayload) {
    return submitEnquiry(payload);
  },
};
