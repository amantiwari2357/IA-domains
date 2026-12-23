"use client";

import { FormEvent, useState } from "react";
import { submitEnquiry } from "@/lib/enquire";

export function EnquireForm() {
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
      await submitEnquiry({
        name,
        phone,
        email,
        source: "oberoi-gurgaon-enquiry",
      });
      setStatus("ok");
      setMessage("Thank you. Our team will reach out shortly.");
      e.currentTarget.reset();
    } catch {
      setStatus("err");
      setMessage("Something went wrong. Please try again.");
    }
  }

  return (
    <>
      {status === "ok" ? (
        <p aria-live="polite" className="form-success" role="status">
          {message}
        </p>
      ) : null}
      {status === "err" ? (
        <p aria-live="polite" className="form-error" role="status">
          {message}
        </p>
      ) : null}
      <form className="inquiry-form" onSubmit={onSubmit}>
        <label>
          <span>Your name</span>
          <input autoComplete="name" name="name" placeholder="Full name" required />
        </label>
        <label>
          <span>Phone number</span>
          <input autoComplete="tel" name="phone" placeholder="+91" type="tel" required />
        </label>
        <label>
          <span>
            Email address <small>Optional</small>
          </span>
          <input
            autoComplete="email"
            name="email"
            placeholder="you@example.com"
            type="email"
          />
        </label>
        <button className="inquiry-submit" type="submit" disabled={status === "loading"}>
          {status === "loading" ? "Sending…" : "Send an enquiry"}{" "}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </button>
      </form>
    </>
  );
}
