import type {
  PropertyDetailPageApiResponse,
  PropertyListApiResponse,
} from "@/site/types/type";
import { apiClient } from "./client";
import { API_ENDPOINTS } from "@/site/conatant";

export type ProjectListFilters = {
  sold_property?: boolean;
  search?: string;
  ordering?: string;
  page?: number;
  page_size?: number;
};

export const projectsApi = {
  list(filters?: ProjectListFilters) {
    return apiClient.get<PropertyListApiResponse>(API_ENDPOINTS.propertyLists, {
      unwrap: false,
      params: {
        sold_property: filters?.sold_property,
        search: filters?.search?.trim() || undefined,
        ordering: filters?.ordering,
        page: filters?.page,
        page_size: filters?.page_size,
      },
    });
  },
  getById(id: string) {
    return apiClient.get<PropertyDetailPageApiResponse>(
      API_ENDPOINTS.propertyDetailPage(id),
      { unwrap: false }
    );
  },
  getBySlug(slug: string) {
    return this.getById(slug);
  },
};
