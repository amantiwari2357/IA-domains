"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/lib/site";

type Props = {
  projectName?: string;
  projectSlug?: string;
  compact?: boolean;
};

export function EnquiryForm({ projectName, projectSlug, compact = false }: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const pageUrl = projectSlug
        ? `${site.url}/projects/${projectSlug}/`
        : typeof window !== "undefined"
          ? window.location.href
          : site.url;
      const res = await fetch(`${site.apiUrl}/api/public/pre_inquiry/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: String(data.get("name") || "").trim(),
          email: String(data.get("email") || "").trim(),
          phone: String(data.get("phone") || "").trim(),
          page_url: pageUrl,
          source: site.slug,
          domain: site.slug,
          ...(projectName ? { project_name: projectName } : {}),
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("done");
      form.reset();
      setMessage("Thank you! Our team will contact you shortly.");
    } catch {
      setStatus("error");
      setMessage("Something went wrong. Please try again or call us directly.");
    }
  }

  const input =
    "w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none transition focus:border-[#16305c] focus:ring-2 focus:ring-[#16305c]/10";

  return (
    <form onSubmit={onSubmit} className={compact ? "space-y-3" : "grid gap-3 sm:grid-cols-2"}>
      <input name="name" required placeholder="Your name" className={input} />
      <input name="phone" required type="tel" placeholder="Phone / WhatsApp" className={input} />
      <input name="email" type="email" placeholder="Email (optional)" className={`${input} sm:col-span-2`} />
      {projectName ? (
        <p className="text-xs text-slate-500 sm:col-span-2">
          Enquiry for: <span className="font-semibold text-[#16305c]">{projectName}</span>
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-[#16305c] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#0f2340] disabled:opacity-60 sm:col-span-2"
      >
        {status === "sending" ? "Sending…" : "Request Callback"}
      </button>
      {message ? (
        <p className={`text-sm sm:col-span-2 ${status === "done" ? "text-[#249f62]" : "text-red-600"}`}>{message}</p>
      ) : null}
    </form>
  );
}
