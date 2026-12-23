"use client";

import React from "react";
import type { UniversalThemeArchitecture } from "@investoravenue/theme-types";
import { useDomainRuntime } from "../context/domain-context";
import { generateThemeStyleSheet } from "../style/token-engine";
import { RuntimeHeader } from "../components/header/RuntimeHeader";
import { RuntimeFooter } from "../components/footer/RuntimeFooter";
import { NodeRenderer } from "./node-renderer";
import { RuntimeInquiryModal } from "../components/modal/RuntimeInquiryModal";

export function PageRenderer({
  theme,
  templateName = "home",
}: {
  theme: UniversalThemeArchitecture;
  templateName?: string;
}) {
  const { domain } = useDomainRuntime();

  const template = theme.templates?.[templateName] || theme.templates?.["home"];
  const cssText = generateThemeStyleSheet(theme.tokens);

  const maxWidthClass = theme.layout?.maxWidth || "max-w-7xl";

  return (
    <>
      {/* Theme CSS Variables */}
      <style dangerouslySetInnerHTML={{ __html: cssText }} />

      <div
        className="min-h-screen text-[var(--theme-text,#ffffff)] flex flex-col font-sans"
        style={{
          background: "var(--theme-background, #0a0310)",
        }}
      >
        {/* Header Architecture */}
        <RuntimeHeader config={theme.header} />

        {/* Main Template Content */}
        <main className="flex-1 w-full">
          {template && Array.isArray(template.rootNodes) ? (
            template.rootNodes.map((node) => (
              <NodeRenderer key={node.id} node={node} />
            ))
          ) : (
            <div className="py-24 text-center text-white/50">
              Template "{templateName}" contains no nodes.
            </div>
          )}
        </main>

        {/* Footer Architecture */}
        <RuntimeFooter config={theme.footer} />

        {/* Declarative Inquiry Modal */}
        <RuntimeInquiryModal />
      </div>
    </>
  );
}
