import AppInfo from "./web-meta";

export type EnquiryPayload = {
  name: string;
  phone: string;
  email?: string;
  source?: string;
};

export async function submitEnquiry(payload: EnquiryPayload) {
  const res = await fetch("/api/public/pre_inquiry", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-Domain": AppInfo.domainSlug,
    },
    body: JSON.stringify({
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      email: payload.email?.trim() || undefined,
      page_url: typeof window !== "undefined" ? window.location.href : AppInfo.mainUrl,
      source: payload.source || "m3m-billionaire-enquiry",
      domain: AppInfo.domainSlug,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data?.message || "Failed to submit enquiry");
  return data;
}
