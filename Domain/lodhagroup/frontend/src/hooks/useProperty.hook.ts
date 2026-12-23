import { ADMIN_LIST_MAX_PER_PAGE } from "@/lib/utils";
import type { SimilarProjectLink } from "@/lib/property/normalize-similar-projects";
import { propertyService } from "@/services/property.service";
import { IPropertyFullInfo } from "@/types/property.type";
import type { DetailPageCreateForm } from "@/schema/detail-page-create.schema";
import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "react-hot-toast";

type UpdatePropertyPayload = {
  id: string | number;
  property: IPropertyFullInfo;
};

type DeletePropertyPayload = {
  id: string | number;
};

type PatchPropertyPayload = {
  id: string | number;
  fields: Record<string, boolean | string | number>;
};

type SetFeaturedPropertyPayload = {
  propertyId: string;
  enabled: boolean;
};

type SetExclusivePropertyPayload = {
  propertyId: string;
  enabled: boolean;
};

type SetApprovedPropertyPayload = {
  propertyId: string;
  enabled: boolean;
};

type SetPropertyFlagsPayload = {
  propertyId: string;
  flags: {
    is_landing_page?: boolean;
    is_featured?: boolean;
    sold_property?: boolean;
  };
};

export const useUpdateProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, property }: UpdatePropertyPayload) =>
      propertyService.updateProperty(id, property),
    onSuccess: async (_data, variables) => {
      toast.success("Property updated successfully");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({ queryKey: ["property", variables.id] }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update property");
    },
  });
};

export type GetPropertiesQueryParams = {
  search: string;
  page: number;
  per_page?: number;
  sold_property?: boolean;
  ordering?: string;
};

export const useGetProperties = (params: GetPropertiesQueryParams) =>
  useQuery({
    queryKey: [
      "properties",
      params.search,
      params.page,
      params.per_page ?? ADMIN_LIST_MAX_PER_PAGE,
      params.sold_property ?? "all",
      params.ordering ?? "",
    ],
    queryFn: () =>
      propertyService.getProperties({
        search: params.search,
        page: params.page,
        per_page: params.per_page,
        sold_property: params.sold_property,
        ordering: params.ordering,
      }),
    placeholderData: keepPreviousData,
  });

export const useGetProperty = (id?: string | number) =>
  useQuery({
    queryKey: ["property", id],
    queryFn: () => propertyService.getProperty(String(id)),
    enabled: Boolean(id),
  });

export const useGetPropertyDetailPage = (id?: string | number) =>
  useQuery({
    queryKey: ["property-detail-page", id],
    queryFn: () => propertyService.getPropertyDetailPage(String(id)),
    enabled: Boolean(id),
  });

export const useGetSimilarProjects = (id?: string | number) =>
  useQuery({
    queryKey: ["property-similar-projects", id],
    queryFn: () => propertyService.getSimilarProjects(String(id)),
    enabled: Boolean(id),
  });

export const SIMILAR_PROPERTY_PICKER_PER_PAGE = 50;

export const useGetPropertiesForPicker = (params: {
  search: string;
  page: number;
  enabled?: boolean;
}) =>
  useQuery({
    queryKey: [
      "properties-picker",
      params.search,
      params.page,
      SIMILAR_PROPERTY_PICKER_PER_PAGE,
    ],
    queryFn: () =>
      propertyService.getPropertiesForPicker({
        search: params.search,
        page: params.page,
        per_page: SIMILAR_PROPERTY_PICKER_PER_PAGE,
      }),
    enabled: params.enabled !== false,
    placeholderData: keepPreviousData,
  });

type SetSimilarProjectsPayload = {
  propertyId: string;
  similarProjects: SimilarProjectLink[];
};

export const useSetSimilarProjects = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ propertyId, similarProjects }: SetSimilarProjectsPayload) =>
      propertyService.setSimilarProjects(propertyId, similarProjects),
    onSuccess: async (_data, variables) => {
      toast.success("Similar properties updated");
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["property-similar-projects", variables.propertyId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["property", variables.propertyId],
        }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update similar properties");
    },
  });
};

type UpdatePropertyDetailPagePayload = {
  id: string | number;
  form: DetailPageCreateForm;
};

export const useCreateProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: DetailPageCreateForm) =>
      propertyService.createProperty(payload),
    onSuccess: async () => {
      toast.success("Property created successfully");
      await queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
    onError: () => {
      toast.error("Failed to create property");
    },
  });
};

export const useUpdatePropertyDetailPage = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, form }: UpdatePropertyDetailPagePayload) =>
      propertyService.updatePropertyDetailPage(id, form),
    onSuccess: async (_data, variables) => {
      toast.success("Property updated successfully");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({
          queryKey: ["property-detail-page", variables.id],
        }),
        queryClient.invalidateQueries({ queryKey: ["property", variables.id] }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update property");
    },
  });
};

export const usePatchProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, fields }: PatchPropertyPayload) =>
      propertyService.patchProperty(id, fields),
    onSuccess: async (_data, variables) => {
      toast.success("Property updated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({ queryKey: ["property", variables.id] }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update property");
    },
  });
};

export const useSetFeaturedProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ propertyId, enabled }: SetFeaturedPropertyPayload) =>
      propertyService.setFeaturedProperty(propertyId, enabled),
    onSuccess: async (_data, variables) => {
      toast.success("Property updated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({
          queryKey: ["property", variables.propertyId],
        }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update featured listing");
    },
  });
};


export const useSetExclusiveProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ propertyId, enabled }: SetExclusivePropertyPayload) =>
      propertyService.setExclusiveProperty(propertyId, enabled),
    onSuccess: async (_data, variables) => {
      toast.success("Property updated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({
          queryKey: ["property", variables.propertyId],
        }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update exclusive listing");
    },
  });
};

export const useSetApprovedProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ propertyId, enabled }: SetApprovedPropertyPayload) =>
      propertyService.setApprovedProperty(propertyId, enabled),
    onSuccess: async (_data, variables) => {
      toast.success("Property updated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({
          queryKey: ["property", variables.propertyId],
        }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update approval status");
    },
  });
};

export const useSetPropertyFlags = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ propertyId, flags }: SetPropertyFlagsPayload) =>
      propertyService.setPropertyFlags(propertyId, flags),
    onSuccess: async (_data, variables) => {
      toast.success("Property flags updated");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({
          queryKey: ["property", variables.propertyId],
        }),
        queryClient.invalidateQueries({
          queryKey: ["property-detail-page", variables.propertyId],
        }),
      ]);
    },
    onError: () => {
      toast.error("Failed to update property flags");
    },
  });
};

export const useDeleteProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: DeletePropertyPayload) =>
      propertyService.deleteProperty(id),
    onSuccess: async (_data, variables) => {
      toast.success("Property deleted successfully");
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["properties"] }),
        queryClient.invalidateQueries({
          queryKey: ["property-detail-page", variables.id],
        }),
        queryClient.invalidateQueries({
          queryKey: ["property", variables.id],
        }),
      ]);
    },
    onError: () => {
      toast.error("Failed to delete property");
    },
  });
};

