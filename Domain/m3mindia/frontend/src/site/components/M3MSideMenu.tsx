"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { m3mImages } from "@/site/lib/m3m-images";
import { openEnquiryModal } from "@/site/components/AutoEnquiryModal";
import {
  PROJECT_TYPES_DATA,
  getAvailableSubtypesForType,
} from "@/site/lib/project-filters";
import { projects as staticProjects } from "@/site/lib/projects";
import { usePropertyLists } from "@/site/services/PropertyLists";

type M3MSideMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
};

export default function M3MSideMenu({ isOpen, onClose }: M3MSideMenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const { data } = usePropertyLists({ page_size: 100 });

  const categoriesWithSubtypes = useMemo(() => {
    const source = data?.data && data.data.length > 0 ? data.data : staticProjects;
    return PROJECT_TYPES_DATA.map((cat) => ({
      ...cat,
      availableSubtypes: getAvailableSubtypesForType(source, cat.key),
    }));
  }, [data]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const toggleCategory = (key: string) => {
    setExpandedCategory(expandedCategory === key ? null : key);
  };

  return (
    <>
      {/* Backdrop with smooth fade */}
      <div
        className={`fixed inset-0 z-[120] bg-black/80 backdrop-blur-sm transition-opacity duration-300 ease-in-out ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Slide-over Drawer from right with ease-in-out */}
      <aside
        className={`fixed top-0 right-0 z-[121] h-full w-full max-w-[320px] bg-[#0C0612] text-white shadow-2xl border-l border-white/10 flex flex-col transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="M3M Menu"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 shrink-0">
          <span className="text-sm font-bold">Menu</span>

          <button
            type="button"
            onClick={onClose}
            className="flex items-center justify-center w-8 h-8 rounded-full text-white/70 hover:text-white transition-all"
            aria-label="Close menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Simple Links */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          <div className="space-y-1">
            {categoriesWithSubtypes.map((cat) => (
              <div key={cat.key}>
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.key)}
                  className="w-full py-3 px-4 rounded-lg text-sm text-white/90 hover:text-white hover:bg-white/10 transition-all flex items-center justify-between"
                >
                  <span>{cat.label}</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${
                      expandedCategory === cat.key ? "rotate-180" : ""
                    }`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {expandedCategory === cat.key && (
                  <div className="mt-1 ml-4 space-y-1">
                    {cat.availableSubtypes.map((sub) => (
                      <Link
                        key={sub.key}
                        href={
                          sub.key === "all"
                            ? `/projects?type=${cat.key}`
                            : `/projects?type=${cat.key}&subtype=${sub.key}`
                        }
                        onClick={onClose}
                        className="flex items-center justify-between py-2 px-3 rounded-lg text-xs text-white/70 hover:text-white hover:bg-white/5 transition-all"
                      >
                        <span>{sub.label}</span>
                        <span className="text-[10px] text-white/40">{sub.count}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/projects"
              onClick={onClose}
              className="block py-3 px-4 rounded-lg text-sm text-white/90 hover:text-white hover:bg-white/10 transition-all mt-2"
            >
              All Projects
            </Link>
          </div>
        </div>

        {/* Bottom Enquire Button */}
        <div className="p-5 border-t border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              openEnquiryModal();
            }}
            className="w-full py-3 px-4 rounded-lg bg-[#E8C547] text-[#0C0612] font-bold text-sm transition-all cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </aside>
    </>
  );
}
