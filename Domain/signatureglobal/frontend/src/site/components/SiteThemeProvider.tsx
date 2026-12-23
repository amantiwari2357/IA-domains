"use client";

import { createContext, useContext, useState } from "react";
import { QueryClientProvider } from "@tanstack/react-query";
import { getQueryClient } from "@/site/api";
import type { PublicDomainTheme } from "@/site/lib/domain-theme";
import { FALLBACK_THEME } from "@/site/lib/domain-theme";

const SiteThemeContext = createContext<PublicDomainTheme>(FALLBACK_THEME);

export function SiteThemeProvider({
  theme,
  children,
}: {
  theme: PublicDomainTheme;
  children: React.ReactNode;
}) {
  const [queryClient] = useState(() => getQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <SiteThemeContext.Provider value={theme}>{children}</SiteThemeContext.Provider>
    </QueryClientProvider>
  );
}

export function useSiteTheme() {
  return useContext(SiteThemeContext);
}
