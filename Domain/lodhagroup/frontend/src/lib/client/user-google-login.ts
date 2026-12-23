"use client";

import { API_ENDPOINT } from "@/lib/constants/URL";






export function getUserGoogleLoginNavigateUrl(): string {
  const apiBase = process.env.NEXT_PUBLIC_API_URL?.trim().replace(/\/$/, "");
  if (apiBase) {
    return `${apiBase}/${API_ENDPOINT.AUTH.GOOGLE_LOGIN}`;
  }
  if (typeof window !== "undefined") {
    return `${window.location.origin}/api/${API_ENDPOINT.AUTH.GOOGLE_LOGIN}`;
  }
  return `/api/${API_ENDPOINT.AUTH.GOOGLE_LOGIN}`;
}

export function navigateToUserGoogleLogin(): void {
  if (typeof window === "undefined") return;
  window.location.assign(getUserGoogleLoginNavigateUrl());
}
