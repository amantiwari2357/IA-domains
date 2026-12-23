import { Suspense, type CSSProperties, type ReactNode } from "react";
import SiteHeader from "@/site/components/Header";
import SiteFooter from "@/site/components/Footer";
import AnalyticsTracker from "@/site/components/AnalyticsTracker";
import { SiteThemeProvider } from "@/site/components/SiteThemeProvider";
import { EnquireProvider } from "@/site/components/edge/EnquireProvider";
import {
  fetchPublishedTheme,
  themeCssText,
  themeToCssVars,
} from "@/site/lib/domain-theme";

export default async function SiteShell({ children }: { children: ReactNode }) {
  const theme = await fetchPublishedTheme();
  const css = themeCssText(theme);
  const styleVars = themeToCssVars(theme);

  return (
    <SiteThemeProvider theme={theme}>
      <EnquireProvider>
        <Suspense fallback={null}>
          <AnalyticsTracker />
        </Suspense>
        <style dangerouslySetInnerHTML={{ __html: css }} />
        <div
          className="marg-public min-h-screen overflow-x-hidden"
          data-layout={theme.layout_mode || "split"}
          data-font={
            String(theme.fonts?.display || "serif").toLowerCase() === "sans"
              ? "sans"
              : "serif"
          }
          style={
            {
              ...styleVars,
              background: "var(--domain-bg)",
              color: "var(--domain-text)",
            } as CSSProperties
          }
        >
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </EnquireProvider>
    </SiteThemeProvider>
  );
}
