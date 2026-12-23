import { apiClient } from "./client";
import { DOMAIN_SLUG } from "./env";

/** Same Investors Avenue public enquiry endpoint (shared InquiryFormResponse). */
const PRE_INQUIRY = "/public/pre_inquiry";

export type EnquiryPayload = {
  property_id?: string;
  name: string;
  phone: string;
  email?: string;
  budget?: string;
};

export type EnquiryResponse = {
  statusCode: number;
  message: string | null;
  data?: unknown;
};

export const enquiriesApi = {
  create(payload: EnquiryPayload) {
    return apiClient.post<EnquiryResponse>(PRE_INQUIRY, {
      unwrap: false,
      body: {
        name: payload.name,
        phone: payload.phone,
        email: payload.email,
        page_url: typeof window !== "undefined" ? window.location.href : "",
        source: payload.property_id?.slice(0, 64) || DOMAIN_SLUG,
        property_id: payload.property_id,
        budget: payload.budget ? payload.budget.slice(0, 50) : undefined,
        domain: DOMAIN_SLUG,
      },
    });
  },
};
