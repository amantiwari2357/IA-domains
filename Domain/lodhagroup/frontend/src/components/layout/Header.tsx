"use client";

import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faBars, faPhone } from "@fortawesome/free-solid-svg-icons";
import { useState } from "react";
import DesktopSignupButton from "@comp/common/DesktopSignupButton";
import SideMenuBarRouter from "@/components/layout/SideMenuBarRouter.client";
import { BrandLogo } from "@/components/common/BrandLogo";
import AppInfo from "@/utils/web-meta";
import {
    LISTING_MEGA_MENU_FORMAT,
    type ListingMegaMenuFormat,
} from "@/components/layout/listing-mega-menu";

function buildTelHref(raw: string): string {
    const trimmed = String(raw ?? "").trim();
    if (!trimmed) return "";
    const normalized = trimmed.replace(/[^\d+]/g, "");
    if (!normalized || normalized === "+") return "";
    return `tel:${normalized}`;
}

export default function Header() {
    const contactHref = buildTelHref(AppInfo.phone);
    return (
        <header className="sticky top-0 z-[11000] flex justify-between items-center p-4 bg-white shadow-sm">
            <input type="checkbox" id="menu" className="peer hidden" />
            <div className="flex items-center gap-3">
                <label htmlFor="menu" className="cursor-pointer lg:hidden" aria-label="Open menu">
                    <FontAwesomeIcon icon={faBars} className="text-[20px] text-[#1A1F36]" />
                </label>
                <div className="flex flex-col items-start gap-1 lg:flex-row lg:items-center lg:gap-2">
                    <Link href="/" className="flex items-center gap-2">
                    <BrandLogo priority className="h-8 w-auto" />
                    </Link>
                </div>
            </div>
            <div className="hidden lg:block">
                <MegaMenu menu={LISTING_MEGA_MENU_FORMAT} />
            </div>
            <div className="flex items-center gap-5">
                {contactHref ? (
                    <Link
                        href={contactHref}
                        className="hidden lg:inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] px-3 py-1.5 text-[14px] font-[500] text-[#1A1F36] hover:bg-[#F8FAFC]"
                        aria-label={`Call ${AppInfo.phone}`}
                    >
                        <span className="text-[14px]" aria-hidden="true">🇮🇳</span>
                        <FontAwesomeIcon icon={faPhone} className="text-[13px]" />
                        <span>{AppInfo.phone}</span>
                    </Link>
                ) : null}
                <DesktopSignupButton loginType="agent" />
            </div>
            <SideMenuBarRouter />
            <label
                htmlFor="menu"
                className="fixed inset-0 z-40 bg-black/40 opacity-0 pointer-events-none peer-checked:opacity-100 peer-checked:pointer-events-auto transition-opacity lg:hidden"
            />
        </header>
    );
};

const AdminHeader = () => {
    return (
        <header className="sticky top-0 z-[11000] flex justify-between items-center p-4 bg-white shadow-lg">
            <div className="flex flex-col items-start gap-1 lg:flex-row lg:items-center lg:gap-2">
                <Link href="/" className="flex items-center gap-2">
                <BrandLogo priority className="h-8 w-auto" />
                </Link>
            </div>
            <div className="">
                <AdminMenu ADMIN_MEGA_MENU_FORMAT={ADMIN_MEGA_MENU_FORMAT} />
            </div>
            <div className="flex items-center gap-5">

                <DesktopSignupButton loginType="agent" />
            </div>
        </header>
    );
};

export { AdminHeader };

const ADMIN_MEGA_MENU_FORMAT = [
    {
        label: "Properties",
        slug: "/admin/properties"
    },
    {
        label: "Footer",
        slug: "/admin/footer",
    },
]
function AdminMenu({ ADMIN_MEGA_MENU_FORMAT }: { ADMIN_MEGA_MENU_FORMAT: { label: string; slug: string; items?: { label: string; slug: string }[] }[] }) {
    return (
        <div className="relative flex items-center justify-center gap-2 md:gap-6 mt-4">
            {ADMIN_MEGA_MENU_FORMAT.map((item, index) => (
                <Link key={index} href={`${item.slug}`} className="group cursor-pointer">
                    <span className="flex items-center font-poppins text-[14px] font-[400] px-2 md:px-4">
                        {item.label}
                    </span>
                </Link>
            ))}
        </div>
    )
}
function MegaMenu({ menu }: { menu: ListingMegaMenuFormat[] }) {
    return (
        <div className="relative flex items-center justify-center gap-2 md:gap-6 mt-4">
            {menu.map((item, index) => (
                <MegaMenuItem key={index} item={item} />
            ))}
        </div>
    )
}

function MegaMenuItem({ item }: { item: ListingMegaMenuFormat }) {
    const [activeSectionIndex, setActiveSectionIndex] = useState(0);
    const activeSection = item.sections[activeSectionIndex] ?? item.sections[0];
    const activeItemChunks = activeSection
        ? Array.from(
            { length: Math.ceil(activeSection.items.length / 4) },
            (_, i) => activeSection.items.slice(i * 4, i * 4 + 4),
        )
        : [];

    return (
        <div className="group cursor-pointer">
            <div className="flex items-center font-poppins text-[14px] font-[400] px-2 md:px-4">
                {item.label}
                <FontAwesomeIcon
                    icon={faAngleDown}
                    className="ml-2 transition-transform duration-200 group-hover:rotate-180"
                />
            </div>

            <div
                className="absolute top-full left-1/2 -translate-x-1/2 mt-4.25
                           w-[min(720px,calc(100vw-1.5rem))] bg-white shadow-[0_12px_40px_rgba(15,23,42,0.18)] z-20
                           opacity-0 invisible
                           group-hover:opacity-100 group-hover:visible
                           transition-all duration-200 rounded-xl overflow-hidden"
            >
                <div className="flex">
                    <div className="w-52 bg-[#F3F6FB] border-r border-gray-200 py-4">
                        {item.sections.map((section, sIndex) => (
                            <button
                                key={sIndex}
                                type="button"
                                onMouseEnter={() => setActiveSectionIndex(sIndex)}
                                className={`w-full text-left px-5 py-2.5 text-[13px] font-poppins ${
                                    sIndex === activeSectionIndex
                                        ? "bg-white text-[#1A1F36] font-medium rounded-r-full"
                                        : "text-gray-600 hover:bg-white hover:text-[#1A1F36]"
                                }`}
                            >
                                {section.title}
                            </button>
                        ))}
                    </div>

                    <div className="flex-1 p-6">
                        <h5 className="text-sm font-semibold text-[#6B7280] tracking-wide mb-3">
                            PROPERTY SERVICES
                        </h5>
                        <div className="grid grid-cols-2 gap-x-8 gap-y-2">
                            {activeItemChunks.map((chunk, chunkIndex) => (
                                <div key={`${activeSection?.slug}-chunk-${chunkIndex}`} className="space-y-2">
                                    {chunk.map((subItem) => (
                                        <Link
                                            key={`${activeSection?.slug}-${subItem.slug}`}
                                            href={subItem.href}
                                            className="block text-sm font-poppins text-[#1A1F36] hover:text-[#2563EB]"
                                        >
                                            {subItem.label}
                                        </Link>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
