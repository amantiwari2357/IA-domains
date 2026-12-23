'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { forceClearAuthSession } from "@/lib/auth/clear-session";
import { getUserTypeFromCookie } from "@/lib/client";
import { useAdminLogout, useLogout } from "@/hooks/useAuth.hook";
import profileIcon from "@assets/icon/profile.png";
import favoriteOutlineIcon from "@assets/icon/favorite-outline.png";
import arrowLeftIcon from "@assets/icon/arrow-left.png";

type DesktopSignupButtonProps = {
    loginType?: "agent" | "user";
    variant?: "light" | "dark";
};

export default function DesktopSignupButton({
    loginType = "agent",
    variant = "light",
}: DesktopSignupButtonProps) {
    const [userType, setUserType] = useState<string | null>(null);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [confirmTarget, setConfirmTarget] = useState<"user" | "agent" | null>(null);
    const menuRef = useRef<HTMLDivElement | null>(null);
    const { mutateAsync: logout, isPending: isLoggingOut } = useLogout();
    const { mutateAsync: adminLogout, isPending: isAdminLoggingOut } = useAdminLogout();
    const isDark = variant === "dark";
    const triggerClass = isDark
        ? "font-poppins text-[14px] font-[400] px-2 lg:px-4 py-1.5 rounded-lg border border-white/40 text-white hover:bg-white/10"
        : "font-poppins text-[14px] font-[400] px-2 lg:px-5 py-1.5 rounded-lg hover:bg-gray-200 border-2 border-charcoalBlack";
    const iconClass = isDark
        ? "inline-block w-5 h-5 invert"
        : "inline-block w-5 h-5";

    useEffect(() => {
        const syncUserType = () => setUserType(getUserTypeFromCookie());
        syncUserType();
        window.addEventListener("pageshow", syncUserType);
        return () => window.removeEventListener("pageshow", syncUserType);
    }, []);

    useEffect(() => {
        if (!isMenuOpen) return;

        const handleOutsideClick = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, [isMenuOpen]);

    const handleConfirmLogout = async () => {
        const target = confirmTarget;
        const loginHref = "/login?role=agent";
        setIsMenuOpen(false);
        setConfirmTarget(null);
        try {
            if (target === "user") {
                await logout();
                forceClearAuthSession("/login?role=agent");
            } else if (target === "agent") {
                await adminLogout();
                forceClearAuthSession("/login?role=agent");
            }
        } catch {
            forceClearAuthSession(loginHref);
        }
    };

    if (userType === "USER") {
        return (
            <>
                <div className="relative" ref={menuRef}>
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className={triggerClass}
                        aria-label="Open profile menu"
                    >
                        <Image src={profileIcon} alt="Profile" width={20} height={20} className={iconClass} />
                        <span className="hidden lg:inline-block ml-2">Account</span>
                    </button>

                    {isMenuOpen ? (
                        <div className="absolute right-0 mt-2 w-40 rounded-lg border border-gray-200 bg-white shadow-lg z-200 overflow-hidden">
                            <Link
                                href="/profile"
                                className="flex items-center gap-2 px-4 py-2 text-[14px] font-poppins hover:bg-gray-100"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Image src={profileIcon} alt="Profile" width={16} height={16} className="h-4 w-4 object-contain" />
                                <span>Profile</span>
                            </Link>
                            <Link
                                href="/saved-property"
                                className="flex items-center gap-2 px-4 py-2 text-[14px] font-poppins hover:bg-gray-100"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Image src={favoriteOutlineIcon} alt="Wishlist" width={16} height={16} className="h-4 w-4 object-contain" />
                                <span>Wishlist</span>
                            </Link>
                            <Link
                                href="/profile/change-password"
                                className="flex items-center gap-2 px-4 py-2 text-[14px] font-poppins hover:bg-gray-100"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-4 w-4 text-[#1A1F36]"
                                    aria-hidden="true"
                                >
                                    <rect x="3" y="11" width="18" height="10" rx="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span>Change password</span>
                            </Link>
                            <button
                                type="button"
                                onClick={() => setConfirmTarget("user")}
                                className="w-full flex items-center gap-2 text-left px-4 py-2 text-[14px] font-poppins hover:bg-gray-100 disabled:opacity-60"
                                disabled={isLoggingOut}
                            >
                                <Image src={arrowLeftIcon} alt="Logout" width={16} height={16} className="h-4 w-4 object-contain" />
                                <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
                            </button>
                        </div>
                    ) : null}
                </div>
                {confirmTarget ? (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 px-4">
                        <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
                            <h3 className="font-poppins text-[18px] font-[600] text-[#1A1F36]">
                                Confirm logout
                            </h3>
                            <p className="mt-2 text-[14px] text-[#6B7280]">
                                Are you sure you want to logout?
                            </p>
                            <div className="mt-5 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setConfirmTarget(null)}
                                    className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-[14px] font-[500] text-[#374151] hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleConfirmLogout}
                                    disabled={isLoggingOut || isAdminLoggingOut}
                                    className="rounded-lg bg-[#1A407D] px-4 py-2 text-[14px] font-[600] text-white hover:bg-[#16366A] disabled:opacity-60"
                                >
                                    {isLoggingOut || isAdminLoggingOut ? "Logging out..." : "Confirm"}
                                </button>
                            </div>
                        </div>
                    </div>
                ) : null}
            </>
        );
    }

    if (userType === "AGENT") {
        return (
            <>
                <div className="relative" ref={menuRef}>
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen((prev) => !prev)}
                        className={triggerClass}
                        aria-label="Open account menu"
                    >
                        <Image src={profileIcon} alt="Profile" width={20} height={20} className={iconClass} />
                        <span className="hidden lg:inline-block ml-2">Account</span>
                    </button>
                    {isMenuOpen ? (
                        <div className="absolute right-0 mt-2 w-40 rounded-lg border border-gray-200 bg-white shadow-lg z-200 overflow-hidden">
                            <Link
                                href="/admin/profile"
                                className="flex items-center gap-2 px-4 py-2 text-[14px] font-poppins hover:bg-gray-100"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <Image src={profileIcon} alt="Profile" width={16} height={16} className="h-4 w-4 object-contain" />
                                <span>Profile</span>
                            </Link>
                            <Link
                                href="/admin/change-password"
                                className="flex items-center gap-2 px-4 py-2 text-[14px] font-poppins hover:bg-gray-100"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-4 w-4 text-[#1A1F36]"
                                    aria-hidden="true"
                                >
                                    <rect x="3" y="11" width="18" height="10" rx="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                                <span>Password</span>
                            </Link>
                            <button
                                type="button"
                                onClick={() => setConfirmTarget("agent")}
                                className="w-full flex items-center gap-2 text-left px-4 py-2 text-[14px] font-poppins hover:bg-gray-100 disabled:opacity-60"
                                disabled={isAdminLoggingOut}
                            >
                                <Image src={arrowLeftIcon} alt="Logout" width={16} height={16} className="h-4 w-4 object-contain" />
                                <span>{isAdminLoggingOut ? "Logging out..." : "Logout"}</span>
                            </button>
                        </div>
                    ) : null}
                </div>
                {confirmTarget ? (
                    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/40 px-4">
                        <div className="w-full max-w-md rounded-xl bg-white p-5 shadow-xl">
                            <h3 className="font-poppins text-[18px] font-[600] text-[#1A1F36]">
                                Confirm logout
                            </h3>
                            <p className="mt-2 text-[14px] text-[#6B7280]">
                                Are you sure you want to logout?
                            </p>
                            <div className="mt-5 flex items-center justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setConfirmTarget(null)}
                                    className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-[14px] font-[500] text-[#374151] hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="button"
                                    onClick={handleConfirmLogout}
                                    disabled={isLoggingOut || isAdminLoggingOut}
                                    className="rounded-lg bg-[#1A407D] px-4 py-2 text-[14px] font-[600] text-white hover:bg-[#16366A] disabled:opacity-60"
                                >
                                    {isLoggingOut || isAdminLoggingOut ? "Logging out..." : "Confirm"}
                                </button>
                            </div>
                        </div>
                    </div>
                ) : null}
            </>
        );
    }

    return (
        <>
            <Link
                href={`/login?role=${loginType}`}
                className={triggerClass}
            >
                    <Image src={profileIcon} alt="Profile" width={20} height={20} className={iconClass} /> <span className="hidden lg:inline-block ml-2">Login</span>
            </Link>

        </>
    )
}