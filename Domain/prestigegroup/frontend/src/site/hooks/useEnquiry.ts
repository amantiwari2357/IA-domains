"use client";

import { useMutation } from "@tanstack/react-query";
import { enquiriesApi } from "@/site/api";

export function useSubmitEnquiry() {
  return useMutation({
    mutationFn: enquiriesApi.create,
  });
}
