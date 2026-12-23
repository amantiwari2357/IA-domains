"use client";

import { createContext, useContext } from "react";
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
  return (
    <SiteThemeContext.Provider value={theme}>{children}</SiteThemeContext.Provider>
  );
}

export function useSiteTheme() {
  return useContext(SiteThemeContext);
}
