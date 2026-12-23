import { footerService } from "@/services/footer.service";
import type {
  CreateExploreByLocationPayload,
  CreateInvestWithUsPayload,
  CreateReachUsPayload,
} from "@/types/footer.type";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { AppError } from "@/lib/api";

export const FOOTER_EXPLORE_BY_LOCATION_QUERY_KEY = [
  "footer-explore-by-location",
] as const;

export const FOOTER_INVEST_WITH_US_QUERY_KEY = [
  "footer-invest-with-us",
] as const;

export const FOOTER_REACH_US_QUERY_KEY = ["footer-reach-us"] as const;

function toastApiError(err: unknown, fallback: string) {
  if (err instanceof AppError && err.message?.trim()) {
    toast.error(err.message);
    return;
  }
  toast.error(fallback);
}

export function useGetExploreByLocation() {
  return useQuery({
    queryKey: FOOTER_EXPLORE_BY_LOCATION_QUERY_KEY,
    queryFn: footerService.getExploreByLocation,
  });
}

export function useCreateExploreByLocation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateExploreByLocationPayload) =>
      footerService.createExploreByLocation(payload),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Footer item created");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_EXPLORE_BY_LOCATION_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to create footer item");
    },
  });
}

export function useDeleteExploreByLocation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: string) => footerService.deleteExploreByLocation(itemId),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Footer item deleted");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_EXPLORE_BY_LOCATION_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to delete footer item");
    },
  });
}

export function useUpdateExploreByLocation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      itemId,
      payload,
    }: {
      itemId: string;
      payload: CreateExploreByLocationPayload;
    }) => footerService.updateExploreByLocation(itemId, payload),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Footer item updated");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_EXPLORE_BY_LOCATION_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to update footer item");
    },
  });
}

export function useGetInvestWithUs(enabled = true) {
  return useQuery({
    queryKey: FOOTER_INVEST_WITH_US_QUERY_KEY,
    queryFn: footerService.getInvestWithUs,
    enabled,
  });
}

export function useCreateInvestWithUs() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateInvestWithUsPayload) =>
      footerService.createInvestWithUs(payload),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Invest with us item created");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_INVEST_WITH_US_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to create invest with us item");
    },
  });
}

export function useUpdateInvestWithUs() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      itemId,
      payload,
    }: {
      itemId: string;
      payload: CreateInvestWithUsPayload;
    }) => footerService.updateInvestWithUs(itemId, payload),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Invest with us item updated");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_INVEST_WITH_US_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to update invest with us item");
    },
  });
}

export function useDeleteInvestWithUs() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: string) => footerService.deleteInvestWithUs(itemId),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Invest with us item deleted");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_INVEST_WITH_US_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to delete invest with us item");
    },
  });
}

export function useGetReachUs(enabled = true) {
  return useQuery({
    queryKey: FOOTER_REACH_US_QUERY_KEY,
    queryFn: footerService.getReachUs,
    enabled,
  });
}

export function useCreateReachUs() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateReachUsPayload) =>
      footerService.createReachUs(payload),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Reach us item created");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_REACH_US_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to create reach us item");
    },
  });
}

export function useUpdateReachUs() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      itemId,
      payload,
    }: {
      itemId: string;
      payload: CreateReachUsPayload;
    }) => footerService.updateReachUs(itemId, payload),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Reach us item updated");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_REACH_US_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to update reach us item");
    },
  });
}

export function useDeleteReachUs() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (itemId: string) => footerService.deleteReachUs(itemId),
    onSuccess: async (res) => {
      toast.success(res.message?.trim() || "Reach us item deleted");
      await queryClient.invalidateQueries({
        queryKey: FOOTER_REACH_US_QUERY_KEY,
      });
    },
    onError: (err: unknown) => {
      toastApiError(err, "Failed to delete reach us item");
    },
  });
}

export function useGetFooterSettings() {
  return useQuery({
    queryKey: ["footer-settings"],
    queryFn: async () => ({
      data: {
        theme_primary_color: "#ac8336",
        theme_accent_color: "#ddbd81",
        theme_dark_color: "#0a0310",
      },
    }),
  });
}

export function useUpdateThemeColors() {
  return useMutation({
    mutationFn: async (payload: import("@/types/footer.type").UpdateThemeColorsPayload) => payload,
    onSuccess: () => {
      toast.success("Theme colors updated");
    },
  });
}
