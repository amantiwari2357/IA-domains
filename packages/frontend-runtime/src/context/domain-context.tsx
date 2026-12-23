"use client";

import React, { createContext, useContext, useState, useCallback, useMemo } from "react";
import type { PublicDomainTheme, UniversalThemeArchitecture, DeclarativeAction } from "@investoravenue/theme-types";

export interface DomainRuntimeContextValue {
  domain: PublicDomainTheme;
  projects: any[];
  activeTheme?: UniversalThemeArchitecture;
  inquiryModal: {
    isOpen: boolean;
    projectTitle?: string;
    openModal: (projectTitle?: string) => void;
    closeModal: () => void;
  };
  dispatchAction: (action: DeclarativeAction) => void;
}

const DomainRuntimeContext = createContext<DomainRuntimeContextValue | null>(null);

export function DomainRuntimeProvider({
  domain,
  projects = [],
  activeTheme,
  children,
}: {
  domain: PublicDomainTheme;
  projects?: any[];
  activeTheme?: UniversalThemeArchitecture;
  children: React.ReactNode;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | undefined>();

  const openModal = useCallback((projectTitle?: string) => {
    setSelectedProject(projectTitle);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedProject(undefined);
  }, []);

  const dispatchAction = useCallback(
    (action: DeclarativeAction) => {
      switch (action.type) {
        case "open-inquiry":
        case "open-modal":
          openModal(action.payload?.projectTitle);
          break;
        case "close-modal":
          closeModal();
          break;
        case "scroll-to":
          if (action.payload?.targetId) {
            const el = document.getElementById(action.payload.targetId);
            el?.scrollIntoView({ behavior: "smooth" });
          }
          break;
        case "call-phone":
          if (action.payload?.phone || domain.contact?.phone) {
            const ph = String(action.payload?.phone || domain.contact?.phone).replace(/[^0-9+]/g, "");
            window.location.href = `tel:${ph}`;
          }
          break;
        case "open-whatsapp":
          if (action.payload?.phone || domain.contact?.whatsapp || domain.contact?.phone) {
            const num = String(action.payload?.phone || domain.contact?.whatsapp || domain.contact?.phone).replace(/[^0-9]/g, "");
            const msg = encodeURIComponent(action.payload?.message || `Hi, I am interested in ${domain.name} properties.`);
            window.open(`https://wa.me/${num}?text=${msg}`, "_blank");
          }
          break;
        case "navigate":
          if (action.payload?.href) {
            window.location.href = action.payload.href;
          }
          break;
        default:
          break;
      }
    },
    [domain, openModal, closeModal]
  );

  const value = useMemo(
    () => ({
      domain,
      projects,
      activeTheme,
      inquiryModal: {
        isOpen: isModalOpen,
        projectTitle: selectedProject,
        openModal,
        closeModal,
      },
      dispatchAction,
    }),
    [domain, projects, activeTheme, isModalOpen, selectedProject, openModal, closeModal, dispatchAction]
  );

  return (
    <DomainRuntimeContext.Provider value={value}>
      {children}
    </DomainRuntimeContext.Provider>
  );
}

export function useDomainRuntime(): DomainRuntimeContextValue {
  const ctx = useContext(DomainRuntimeContext);
  if (!ctx) {
    throw new Error("useDomainRuntime must be used within a DomainRuntimeProvider");
  }
  return ctx;
}
