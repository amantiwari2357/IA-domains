"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { X, Check, ArrowRight } from "@/site/components/edge/icons";
import { useSubmitEnquiry } from "@/site/hooks/useEnquiry";
import { EdgeButton } from "./EdgeButton";

type EnquireContextValue = {
  enquire: (source: string) => void;
};

const EnquireContext = createContext<EnquireContextValue | null>(null);

export function useEnquire() {
  const ctx = useContext(EnquireContext);
  if (!ctx) {
    return { enquire: (_source: string) => undefined };
  }
  return ctx;
}

export function EnquireProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [source, setSource] = useState("Private consultation");
  const [submitted, setSubmitted] = useState(false);
  const { mutate, isPending, isError, error, reset } = useSubmitEnquiry();

  const enquire = useCallback((nextSource: string) => {
    setSource(nextSource);
    setSubmitted(false);
    reset();
    setOpen(true);
  }, [reset]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) return;
    const data = new FormData(form);
    const preference = String(data.get("buyerType") || source);
    mutate(
      {
        name: String(data.get("name") || ""),
        phone: String(data.get("phone") || ""),
        property_id: preference.slice(0, 64),
        budget: preference.slice(0, 64),
      },
      {
        onSuccess: () => {
          setSubmitted(true);
          window.location.href = "/thankyou";
        },
      },
    );
  };

  return (
    <EnquireContext.Provider value={{ enquire }}>
      {children}
      {open ? (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-3 sm:px-4">
          <button
            type="button"
            className="absolute inset-0 bg-[var(--domain-forest,#1F3D30)]/75 backdrop-blur-sm"
            aria-label="Close enquiry overlay"
            onClick={() => setOpen(false)}
          />
          <div className="relative max-h-[90svh] w-full max-w-[380px] sm:max-w-[600px] overflow-y-auto bg-[var(--domain-bg,#F3EEE3)] p-5 sm:p-8 lg:p-12 text-[var(--domain-text,#1F3D30)] shadow-2xl">
            <EdgeButton
              variant="ghost"
              size="icon"
              className="absolute right-2 top-2 sm:right-3 sm:top-3"
              aria-label="Close form"
              onClick={() => setOpen(false)}
            >
              <div className="hidden sm:block">
                <X size={18} />
              </div>
              <div className="sm:hidden">
                <X size={16} />
              </div>
            </EdgeButton>

            {submitted ? (
              <div className="flex min-h-48 sm:min-h-80 flex-col items-center justify-center text-center">
                <div className="grid size-12 sm:size-14 place-items-center rounded-full bg-[var(--domain-primary,#1F3D30)] text-[var(--domain-forest-fg,#F3EEE3)]">
                  <div className="hidden sm:block">
                    <Check size={22} />
                  </div>
                  <div className="sm:hidden">
                    <Check size={18} />
                  </div>
                </div>
                <h3 className="mt-3 sm:mt-6 font-display text-3xl sm:text-5xl">Thank you.</h3>
                <p className="mt-2 sm:mt-4 max-w-md text-xs sm:text-sm text-[var(--domain-muted)]">
                  Your interest has been noted. Our team will continue the conversation with you.
                </p>
                <EdgeButton className="mt-4 sm:mt-8 text-sm sm:text-base" onClick={() => setOpen(false)}>
                  Close
                </EdgeButton>
              </div>
            ) : (
              <>
                <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[var(--domain-primary,#1F3D30)]">
                  {source}
                </p>
                <h3 className="mt-1.5 sm:mt-3 font-display text-2xl sm:text-4xl lg:text-5xl">
                  Begin a private conversation
                </h3>
                <p className="hidden sm:block mt-3 sm:mt-4 text-xs sm:text-sm leading-5 sm:leading-6 text-[var(--domain-muted)]">
                  Share your preferences and our team can continue the conversation with you.
                </p>
                <form onSubmit={onSubmit} className="mt-4 sm:mt-8 grid gap-3 sm:gap-5 sm:grid-cols-2">
                  <Field label="Full name">
                    <input required name="name" autoComplete="name" />
                  </Field>
                  <Field label="Phone number">
                    <input required name="phone" type="tel" autoComplete="tel" />
                  </Field>
                  <Field label="I am interested in" wide>
                    <select required name="buyerType" defaultValue="3 BHK Villa">
                      <option value="" disabled>
                        Select preference
                      </option>
                      <option>3 BHK Villa</option>
                      <option>4 BHK Villa</option>
                      <option>Site visit</option>
                      <option>Brochure</option>
                    </select>
                  </Field>
                  <div className="sm:col-span-2">
                    <EdgeButton type="submit" className="w-full btn-border-fill text-xs sm:text-sm py-2 sm:py-3" disabled={isPending}>
                      {isPending ? "Submitting…" : "Submit interest"}
                      <div className="hidden sm:block">
                        <ArrowRight size={15} />
                      </div>
                      <div className="sm:hidden">
                        <ArrowRight size={12} />
                      </div>
                    </EdgeButton>
                    {isError ? (
                      <p className="mt-2 sm:mt-3 text-center text-[10px] sm:text-xs text-red-700">
                        {(error as Error)?.message || "Could not submit. Please try again."}
                      </p>
                    ) : (
                      <p className="mt-2 sm:mt-3 text-center text-[0.6rem] sm:text-[0.65rem] text-[var(--domain-muted)]">
                        Your details are sent securely to our enquiry desk.
                      </p>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      ) : null}
    </EnquireContext.Provider>
  );
}

function Field({
  label,
  children,
  wide = false,
}: {
  label: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <label
      className={`grid gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.08em] ${
        wide ? "sm:col-span-2" : ""
      }`}
    >
      {label}
      <div className="[&_input]:h-10 sm:[&_input]:h-12 [&_input]:w-full [&_input]:border-b [&_input]:border-[var(--domain-border)] [&_input]:bg-transparent [&_input]:px-1 [&_input]:text-xs sm:[&_input]:text-sm [&_input]:outline-none [&_select]:h-10 sm:[&_select]:h-12 [&_select]:w-full [&_select]:border-b [&_select]:border-[var(--domain-border)] [&_select]:bg-transparent [&_select]:text-xs sm:[&_select]:text-sm [&_select]:outline-none [&_textarea]:w-full [&_textarea]:border-b [&_textarea]:border-[var(--domain-border)] [&_textarea]:bg-transparent [&_textarea]:p-1 [&_textarea]:text-xs sm:[&_textarea]:text-sm [&_textarea]:outline-none">
        {children}
      </div>
    </label>
  );
}
