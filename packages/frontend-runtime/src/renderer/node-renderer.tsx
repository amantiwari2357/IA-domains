"use client";

import React from "react";
import type { ArchitectureNode } from "@investoravenue/theme-types";
import { useDomainRuntime } from "../context/domain-context";
import { resolvePropsWithBindings } from "../binding/data-resolver";
import { RuntimeHero } from "../components/primitives/RuntimeHero";
import { RuntimeProjectGrid } from "../components/primitives/RuntimeProjectGrid";
import { RuntimeProjectCard } from "../components/primitives/RuntimeProjectCard";
import { RuntimeStatsGrid } from "../components/primitives/RuntimeStatsGrid";
import { RuntimeInquiryBanner } from "../components/primitives/RuntimeInquiryBanner";
import { RuntimeFeatureSplit } from "../components/primitives/RuntimeFeatureSplit";
import { RuntimeProjectDetailHero } from "../components/primitives/RuntimeProjectDetailHero";
import { RuntimeSpecsGrid } from "../components/primitives/RuntimeSpecsGrid";
import { RuntimeAmenitiesGrid } from "../components/primitives/RuntimeAmenitiesGrid";
import { RuntimeFloorPlanViewer } from "../components/primitives/RuntimeFloorPlanViewer";
import { RuntimeContactCards } from "../components/primitives/RuntimeContactCards";

const COMPONENT_MAP: Record<string, React.ComponentType<any>> = {
  Hero: RuntimeHero,
  ProjectGrid: RuntimeProjectGrid,
  ProjectCard: RuntimeProjectCard,
  StatsGrid: RuntimeStatsGrid,
  InquiryBanner: RuntimeInquiryBanner,
  FeatureSplit: RuntimeFeatureSplit,
  ProjectDetailHero: RuntimeProjectDetailHero,
  SpecsGrid: RuntimeSpecsGrid,
  AmenitiesGrid: RuntimeAmenitiesGrid,
  FloorPlanViewer: RuntimeFloorPlanViewer,
  ContactCards: RuntimeContactCards,
};

export function NodeRenderer({ node }: { node: ArchitectureNode }) {
  const context = useDomainRuntime();

  if (!node || typeof node !== "object") {
    return null;
  }

  // Bind dynamic domain data (e.g. "domain.name", "domain.contact.phone")
  const resolvedProps = resolvePropsWithBindings(
    node.props || {},
    node.bindings || {},
    context as any
  );

  const Component = COMPONENT_MAP[node.type];

  if (Component) {
    return <Component {...resolvedProps} className={node.className} />;
  }

  // Section or Container wrapper
  if (node.type === "Section" || node.type === "Container") {
    const Tag = node.type === "Section" ? "section" : "div";
    return (
      <Tag id={node.id} className={node.className || ""}>
        {Array.isArray(node.children) &&
          node.children.map((childNode) => (
            <NodeRenderer key={childNode.id} node={childNode} />
          ))}
      </Tag>
    );
  }

  // Graceful fallback: If unknown component type, render children without crashing
  if (Array.isArray(node.children) && node.children.length > 0) {
    return (
      <div data-unknown-node={node.type} className={node.className}>
        {node.children.map((childNode) => (
          <NodeRenderer key={childNode.id} node={childNode} />
        ))}
      </div>
    );
  }

  return null;
}
