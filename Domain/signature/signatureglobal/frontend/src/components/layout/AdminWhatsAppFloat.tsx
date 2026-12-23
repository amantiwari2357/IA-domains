"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import AppInfo from "@/utils/web-meta";

export default function AdminWhatsAppFloat() {
  const pathname = usePathname() ?? "";
  const showOnAdmin =
    pathname.startsWith("/admin") ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/signup") ||
    pathname.startsWith("/admin-login");

  if (!showOnAdmin) return null;

  const whatsappDigits = AppInfo.phone.replace(/\D/g, "");
  const whatsappHref = `https://wa.me/${whatsappDigits}`;

  return (
    <Link
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-[9999] inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_28px_rgba(37,211,102,0.35)] transition-colors hover:bg-[#1FB95A]"
    >
      <FontAwesomeIcon icon={faWhatsapp as IconDefinition} className="text-3xl" />
    </Link>
  );
}
