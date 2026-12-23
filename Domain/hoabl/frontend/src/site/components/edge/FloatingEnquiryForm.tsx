import { useState } from "react";
import { EdgeButton } from "./EdgeButton";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";

export function FloatingEnquiryForm() {
  const { mutate, isPending } = useSubmitEnquiry();
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    const form = e.currentTarget;
    const data = new FormData(form);
    const dialCode = String(data.get("dialCode") || "+91");
    const rawPhone = String(data.get("phone") || "").trim();
    const fullPhone = rawPhone.startsWith("+") ? rawPhone : `${dialCode} ${rawPhone}`;
    const name = String(data.get("name") || "").trim();
    const villa = String(data.get("villa") || "The Edge Mashobra Villa");
    const message = String(data.get("message") || "").trim();

    mutate(
      {
        name: name || "Website Visitor",
        phone: fullPhone,
        property_id: "the-edge-mashobra",
        budget: villa,
        source: `The Edge Mashobra Hero Form - ${villa}`,
      },
      {
        onSuccess: () => {
          window.location.href = "/thankyou";
        },
        onError: (err: any) => {
          setErrorMsg(err?.message || "Failed to submit. Please try again.");
        },
      }
    );
  };

  return (
    <div className="w-full max-w-[90%] sm:max-w-md mx-auto">
      <div className="w-full bg-[var(--domain-bg,#F3EEE3)] p-3 sm:p-6 shadow-2xl rounded-lg border border-[var(--domain-border)]">
        <h3 className="mb-2 sm:mb-4 text-center font-display text-base sm:text-xl text-[var(--domain-text,#1F3D30)]">
          The Edge Mashobra
        </h3>

        <form onSubmit={onSubmit} className="space-y-2 sm:space-y-3">
          <div>
            <label className="mb-0.5 sm:mb-1 block text-[9px] sm:text-xs font-semibold uppercase text-[var(--domain-text,#1F3D30)]">
              Name
            </label>
            <input
              required
              name="name"
              type="text"
              placeholder="Your name"
              className="w-full border-b border-[var(--domain-border)] bg-transparent py-1 sm:py-2 text-[10px] sm:text-sm outline-none text-black placeholder:text-gray-400"
            />
          </div>
          <div>
            <label className="mb-0.5 sm:mb-1 block text-[9px] sm:text-xs font-semibold uppercase text-[var(--domain-text,#1F3D30)]">
              Mobile no.
            </label>
            <div className="flex gap-1.5 sm:gap-2">
              <select
                name="dialCode"
                defaultValue="+91"
                className="w-14 sm:w-20 border-b border-[var(--domain-border)] bg-transparent py-1 sm:py-2 text-[10px] sm:text-sm outline-none text-black"
              >
                <option value="+91">+91</option>
                <option value="+971">+971</option>
                <option value="+1">+1</option>
                <option value="+44">+44</option>
              </select>
              <input
                required
                name="phone"
                type="tel"
                placeholder="Your mobile number"
                className="flex-1 border-b border-[var(--domain-border)] bg-transparent py-1 sm:py-2 text-[10px] sm:text-sm outline-none text-black placeholder:text-gray-400"
              />
            </div>
          </div>
          <div>
            <label className="mb-0.5 sm:mb-1 block text-[9px] sm:text-xs font-semibold uppercase text-[var(--domain-text,#1F3D30)]">
              Interested In
            </label>
            <select
              required
              name="villa"
              defaultValue="4 BHK Villa"
              className="w-full border-b border-[var(--domain-border)] bg-transparent py-1 sm:py-2 text-[10px] sm:text-sm outline-none text-black"
            >
              <option value="">Select Villa</option>
              <option value="3 BHK Villa">3 BHK Villa</option>
              <option value="4 BHK Villa">4 BHK Villa</option>
            </select>
          </div>
          <div>
            <label className="mb-0.5 sm:mb-1 block text-[9px] sm:text-xs font-semibold uppercase text-[var(--domain-text,#1F3D30)]">
              Message
            </label>
            <textarea
              name="message"
              rows={2}
              defaultValue="Hello I am interested in The Edge Mashobra"
              className="w-full border-b border-[var(--domain-border)] bg-transparent py-1 sm:py-2 text-[10px] sm:text-sm outline-none text-black resize-none"
            />
          </div>
          <div className="flex items-start gap-1.5 sm:gap-2 pt-1 sm:pt-2">
            <input type="checkbox" required defaultChecked className="mt-0.5 sm:mt-1 w-2.5 h-2.5 sm:w-4 sm:h-4 flex-shrink-0" />
            <p className="text-[8px] sm:text-[10px] text-[var(--domain-muted)] leading-tight">
              I agree to receive calls and messages regarding this project.
            </p>
          </div>
          {errorMsg ? (
            <p className="text-[10px] sm:text-xs text-red-600">{errorMsg}</p>
          ) : null}
          <EdgeButton
            type="submit"
            disabled={isPending}
            className="mt-2 sm:mt-4 w-full btn-border-fill py-1.5 sm:py-3 text-[10px] sm:text-base font-semibold"
          >
            {isPending ? "SUBMITTING..." : "REQUEST DETAILS"}
          </EdgeButton>
        </form>
      </div>
    </div>
  );
}
