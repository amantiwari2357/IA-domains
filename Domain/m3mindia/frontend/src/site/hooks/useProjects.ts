"use client";

import { useQuery } from "@tanstack/react-query";
import { projectsApi, queryKeys, type ProjectListFilters } from "@/site/api";

export function useProjects(filters?: ProjectListFilters) {
  return useQuery({
    queryKey: queryKeys.projects.list(filters),
    queryFn: () => projectsApi.list(filters),
  });
}

export function useProject(slug: string) {
  return useQuery({
    queryKey: queryKeys.projects.detail(slug),
    queryFn: () => projectsApi.getBySlug(slug),
    enabled: Boolean(slug),
  });
}
