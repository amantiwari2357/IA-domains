import { submitEnquiry } from "@/site/lib/enquiry";

export type EnquiryPayload = {
  property_id?: string;
  name: string;
  phone: string;
  budget?: string;
  email?: string;
  domain?: string;
  source?: string;
};

export type EnquiryResponse = {
  statusCode: number;
  message: string | null;
  data?: unknown;
};

export const enquiriesApi = {
  async create(payload: EnquiryPayload) {
    const res = await submitEnquiry({
      name: payload.name,
      phone: payload.phone,
      email: payload.email,
      domain: payload.domain || "elangroup",
      source: payload.source || (payload.property_id ? `elan-project:${payload.property_id}` : "elan-enquiry-form"),
      property_id: payload.property_id,
      budget: payload.budget,
    });
    if (!res.success) {
      throw new Error(res.message || "Failed to submit enquiry");
    }
    return {
      statusCode: 201,
      message: res.message || "Enquiry submitted successfully",
      data: res,
    };
  },
};
