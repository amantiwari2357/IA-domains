export const queryKeys = {
  projects: {
    all: ["projects"] as const,
    lists: () => [...queryKeys.projects.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.projects.lists(), filters] as const,
    details: () => [...queryKeys.projects.all, "detail"] as const,
    detail: (slug: string) => [...queryKeys.projects.details(), slug] as const,
  },
  propertyLists: {
    all: ["propertyLists"] as const,
    lists: () => [...queryKeys.propertyLists.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.propertyLists.lists(), filters] as const,
    detail: (slug: string) =>
      [...queryKeys.propertyLists.all, "detail", slug] as const,
  },
  footer: {
    all: ["footer"] as const,
    exploreByLocation: ["footer", "exploreByLocation"] as const,
    investWithUs: ["footer", "investWithUs"] as const,
    reachUs: ["footer", "reachUs"] as const,
  },
  landingPage: {
    all: ["landingPage"] as const,
  },
};
