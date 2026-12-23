"use client";

import { FormEvent, useState } from "react";
import { submitEnquiry } from "@/lib/enquire";

export function InterestForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "");
    const phone = String(fd.get("phone") || "");
    const email = String(fd.get("email") || "");
    if (!name.trim() || !phone.trim()) {
      setStatus("err");
      setMessage("Name and phone are required.");
      return;
    }
    setStatus("loading");
    try {
      await submitEnquiry({ name, phone, email, source: "elan-jw-enquiry" });
      setStatus("ok");
      setMessage("Interest registered. We will update you when RERA details are available.");
      e.currentTarget.reset();
    } catch {
      setStatus("err");
      setMessage("Could not submit. Please try again.");
    }
  }

  return (
    <form className="elan-form" onSubmit={onSubmit}>
      <input name="name" placeholder="Full name" required autoComplete="name" />
      <input name="phone" placeholder="Phone" required autoComplete="tel" />
      <input name="email" type="email" placeholder="Email (optional)" autoComplete="email" />
      <button type="submit" disabled={status === "loading"}>
        {status === "loading" ? "Sending…" : "Register interest"}
      </button>
      {message ? (
        <p style={{ fontSize: "0.9rem", color: status === "ok" ? "var(--elan-ink)" : "#8b3a2a" }}>
          {message}
        </p>
      ) : null}
    </form>
  );
}
