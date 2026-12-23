"use client";

import { useRouter } from "next/navigation";
import { type ReactNode } from "react";

export function BackButtonClient({
  children,
  className,
  ariaLabel = "Go back",
  fallbackHref = "/",
  onNavigate,
}: {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
  fallbackHref?: string;
  onNavigate?: () => void;
}) {
  const router = useRouter();

  const handleBack = () => {
    if (onNavigate) {
      onNavigate();
      return;
    }
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }
    router.push(fallbackHref);
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

