"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import AppInfo from "@/utils/web-meta";

export default function AdminWhatsAppFloat() {
  const pathname = usePathname() ?? "";
  const hideOnAdmin =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup") ||
    pathname.startsWith("/admin-login");

  if (hideOnAdmin) return null;

  const whatsappDigits = AppInfo.phone.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappDigits}`;
  const phoneDigits = AppInfo.phone.replace(/\D/g, "");
  const phoneHref = `tel:${phoneDigits}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3 items-end">
      <Link
        href={phoneHref}
        aria-label="Call us"
        className="inline-flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gray-700 text-white shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition-colors hover:bg-gray-800 animate-shake"
      >
        <FontAwesomeIcon icon={faPhone as IconDefinition} className="text-lg sm:text-2xl" />
      </Link>
      <Link
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="inline-flex h-10 w-10 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.35)] transition-colors hover:bg-[#1FB95A] animate-shake"
      >
        <FontAwesomeIcon icon={faWhatsapp as IconDefinition} className="text-xl sm:text-3xl" />
      </Link>
    </div>
  );
}
