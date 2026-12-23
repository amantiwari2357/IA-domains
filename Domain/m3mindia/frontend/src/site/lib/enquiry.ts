export interface EnquiryPayload {
  name: string;
  phone: string;
  email?: string;
  domain: string; // "m3mindia" or "elangroup"
  source: string; // "m3m-site-popup", "m3m-project-popup", "m3m-blog-sidebar", etc.
  page_url?: string;
  property_id?: string;
  budget?: string;
  message?: string;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch("/api/public/pre_inquiry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        phone: payload.phone.trim(),
        email: payload.email?.trim() || undefined,
        domain: payload.domain,
        source: payload.source,
        page_url: payload.page_url || (typeof window !== "undefined" ? window.location.href : ""),
        property_id: payload.property_id || undefined,
        budget: payload.budget || undefined,
      }),
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      return { success: false, message: data?.message || "Failed to submit enquiry" };
    }
    return { success: true, message: data?.message || "Enquiry submitted successfully" };
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : "Network error";
    return { success: false, message: errorMsg };
  }
}
