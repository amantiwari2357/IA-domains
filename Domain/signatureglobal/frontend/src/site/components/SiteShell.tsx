import type { CSSProperties, ReactNode } from "react";
import SiteHeader from "@/site/components/Header";
import SiteFooter from "@/site/components/Footer";
import StickyWidgets from "@/site/components/StickyWidgets";
import EnquiryModal from "@/site/components/EnquiryModal";
import AnalyticsTracker from "@/site/components/AnalyticsTracker";
import { SiteThemeProvider } from "@/site/components/SiteThemeProvider";
import {
  fetchPublishedTheme,
  themeCssText,
  themeToCssVars,
} from "@/site/lib/domain-theme";

export default async function SiteShell({ children }: { children: ReactNode }) {
  const theme = await fetchPublishedTheme();
  const css = themeCssText(theme);
  const styleVars = themeToCssVars(theme);
  const arch =
    theme.architecture && typeof theme.architecture === "object"
      ? (theme.architecture as Record<string, any>)
      : null;
  const headerVariant = String(arch?.header?.variant || "default");
  const shellStyle = String(arch?.layout?.shellStyle || "dark");
  const heroStyle = String(theme.hero_style || "full-bleed");

  return (
    <SiteThemeProvider theme={theme}>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div
        className="marg-public min-h-screen overflow-x-hidden text-gray-900 bg-white"
        data-font={String(theme.fonts?.display || "sans").toLowerCase() === "sans" ? "sans" : "serif"}
        data-header={headerVariant}
        data-shell={shellStyle}
        data-hero={heroStyle}
        data-arch={theme.architecture_theme_id || ""}
        style={
          {
            ...styleVars,
            background: "var(--domain-bg)",
            color: "var(--domain-text)",
          } as CSSProperties
        }
      >
        <SiteHeader />
        <main className="w-full">{children}</main>
        <SiteFooter />
        <StickyWidgets />
        <EnquiryModal />
        <AnalyticsTracker />
      </div>
    </SiteThemeProvider>
  );
}
