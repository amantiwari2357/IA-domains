"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { triggerEnquiryModal } from "@/site/components/EnquiryModal";

export interface NavItem {
  label: string;
  href: string;
}

interface NavigationDrawerProps {
  open: boolean;
  onClose: () => void;
  logoSrc?: string;
  navItems?: NavItem[];
  contactPhone?: string;
  phoneTel?: string;
}

export default function NavigationDrawer({
  open,
  onClose,
  logoSrc = "/images/sg-logo-main.svg",
  navItems = [],
  contactPhone = "+91 80599 12000",
  phoneTel = "tel:+918059912000",
}: NavigationDrawerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock scroll when drawer is open
  useEffect(() => {
    if (!mounted) return;
    if (open) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [open, mounted]);

  // Close on Escape key
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!mounted || !open) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] flex justify-end bg-black/75 backdrop-blur-sm transition-opacity duration-300 animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-sm sm:max-w-md bg-white text-gray-900 h-full p-6 sm:p-8 flex flex-col justify-between overflow-y-auto border-l border-gray-200 shadow-2xl transition-transform duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header with Logo and Close */}
          <div className="flex items-center justify-between pb-6 border-b border-gray-200">
            <Image
              src={logoSrc}
              alt="Signature Global"
              width={160}
              height={40}
              className="h-8 w-auto object-contain"
            />
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-gray-500 hover:text-gray-900 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
              aria-label="Close menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Navigation Links */}
          <div className="mt-8 space-y-5">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#1c6b34] uppercase">
              Navigation
            </p>
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="block text-xl font-medium text-gray-900 hover:text-[#1c6b34] transition-colors py-1"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/nri-desk"
              onClick={onClose}
              className="flex items-center justify-between text-xl font-semibold text-[#1c6b34] hover:text-[#155729] transition-colors py-1 group"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#1c6b34] animate-pulse" />
                <span>NRI DESK</span>
              </span>
              <span className="text-[10px] tracking-wider uppercase bg-[#1c6b34]/10 border border-[#1c6b34]/30 px-2 py-0.5 rounded text-gray-900 font-mono group-hover:bg-[#1c6b34]/20">
                Global Concierge
              </span>
            </Link>
            <Link
              href="/projects"
              onClick={onClose}
              className="block text-xl font-medium text-gray-900 hover:text-[#1c6b34] transition-colors py-1"
            >
              ALL PROJECTS
            </Link>
            <Link
              href="/contact"
              onClick={onClose}
              className="block text-xl font-medium text-gray-900 hover:text-[#1c6b34] transition-colors py-1"
            >
              CONTACT US
            </Link>
          </div>
        </div>

        {/* Footer Contact & Enquire Button */}
        <div className="pt-8 border-t border-gray-200 space-y-4">
          <a
            href={phoneTel}
            className="flex items-center gap-3 text-sm text-gray-600 hover:text-gray-900"
          >
            <span className="w-8 h-8 rounded-full bg-[#1c6b34]/10 flex items-center justify-center text-[#1c6b34]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            </span>
            <span>{contactPhone}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              onClose();
              triggerEnquiryModal();
            }}
            className="block w-full py-3 text-center bg-[#1c6b34] hover:bg-[#155729] text-white font-semibold rounded-lg text-sm transition-colors shadow-md uppercase tracking-wider cursor-pointer"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
