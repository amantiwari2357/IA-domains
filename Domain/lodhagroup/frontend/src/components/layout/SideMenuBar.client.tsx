"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import closeIcon from "@assets/icon/arrow-left.png";
import favoriteOutlineIcon from "@assets/icon/favorite-outline.png";
import profileIcon from "@assets/icon/profile.png";
import { AccordionWrapper } from "@comp/forms/Accordian";
import { LISTING_MEGA_MENU_FORMAT } from "@/components/layout/listing-mega-menu";
import MobileSignupButton from "@/components/common/MobileSignupButton";
import { useLogout } from "@/hooks/useAuth.hook";
import { getUserTypeFromCookie } from "@/lib/client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone } from "@fortawesome/free-solid-svg-icons";
import { BrandLogo } from "@/components/common/BrandLogo";
import AppInfo from "@/utils/web-meta";

function closeMenu() {
  const el = document.getElementById("menu") as HTMLInputElement | null;
  if (el) el.checked = false;
}

function buildTelHref(raw: string): string {
  const trimmed = String(raw ?? "").trim();
  if (!trimmed) return "";
  const normalized = trimmed.replace(/[^\d+]/g, "");
  if (!normalized || normalized === "+") return "";
  return `tel:${normalized}`;
}

export function SideMenuBar() {
  const [userType, setUserType] = useState<string | null>(null);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const { mutateAsync: logout, isPending: isLoggingOut } = useLogout();
  const contactHref = buildTelHref(AppInfo.phone);

  useEffect(() => {
    setUserType(getUserTypeFromCookie());
  }, []);

  const isLoggedInUser = userType === "USER";

  const handleConfirmLogout = async () => {
    try {
      await logout();
    } finally {
      setShowLogoutConfirm(false);
      closeMenu();
      window.location.href = "/";
    }
  };

  return (
    <aside
      className="
            fixed top-0 left-0 z-10000 h-[100dvh] w-[80%] bg-white
            -translate-x-full
            peer-checked:translate-x-0
            transition-transform duration-400
            flex flex-col
            rounded-r-xl
            overflow-y-auto
          "
    >
      <div className="flex items-center justify-between px-4 py-2.5 shadow">
        <label
          htmlFor="menu"
          className="flex cursor-pointer items-center gap-2"
        >
          <Image
            src={closeIcon}
            alt="Close"
            width={16}
            height={16}
            className="h-4 w-auto"
          />
          <p className="text-[14px] font-[400]">Back</p>
        </label>
        <Link href="/" onClick={closeMenu}>
          <BrandLogo className="h-7 w-auto" />
        </Link>
        <div aria-hidden="true" className="w-10" />
      </div>

      <nav
        id="menu-body"
        className="p-4 font-semibold flex flex-col flex-grow w-[100%] justify-between gap-4"
      >
        <div>
          <AccordionWrapper>
            {LISTING_MEGA_MENU_FORMAT.map((top) => (
              <details
                key={top.purpose}
                data-accordion
                className="pb-2 group bg-[#F2F7FF] rounded-lg p-2 mb-4"
              >
                <summary className="flex cursor-pointer items-center justify-between list-none pe-2">
                  <div className="text-[14px] font-[500] font-poppins px-2">
                    {top.label}
                  </div>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform duration-200 group-open:rotate-180"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <div className="my-2 flex flex-col gap-2 px-2">
                  {top.sections.map((section) => (
                    <details
                      key={`${top.purpose}-${section.slug}`}
                      className="group/inner rounded-md bg-white/60 px-2 py-1"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between text-[13px] font-[500] text-[#1A1F36]">
                        {section.title}
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="transition-transform duration-200 group-open/inner:rotate-180"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </summary>
                      <div className="mt-2 flex flex-col gap-1.5 pb-1 ps-1">
                        {section.items.map((sub) => (
                          <Link
                            key={`${section.slug}-${sub.slug}`}
                            href={sub.href}
                            onClick={closeMenu}
                            className="text-[14px] font-[400] font-poppins text-[#374151]"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    </details>
                  ))}
                </div>
              </details>
            ))}
          </AccordionWrapper>

          {isLoggedInUser ? (
            <>
              <Link
                href="/saved-property"
                onClick={closeMenu}
                className="mb-4 flex w-full items-center justify-between gap-2 rounded-lg bg-[#F2F7FF] p-2 px-4 font-poppins text-[14px] font-[400]"
              >
                <span>Saved Property</span>
                <Image
                  src={favoriteOutlineIcon}
                  alt=""
                  width={14}
                  height={14}
                />
              </Link>
              <Link
                href="/profile"
                onClick={closeMenu}
                className="text-[14px] font-[400] font-poppins bg-[#F2F7FF] rounded-lg p-2 mb-4 px-4 flex w-full items-center justify-between gap-2"
              >
                <span>Profile</span>
                <Image src={profileIcon} alt="" width={14} height={14} />
              </Link>
              <Link
                href="/profile/change-password"
                onClick={closeMenu}
                className="text-[14px] font-[400] font-poppins bg-[#F2F7FF] rounded-lg p-2 mb-4 px-4 flex w-full items-center justify-between gap-2"
              >
                <span>Change password</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-[14px] w-[14px] text-[#1A1F36]"
                  aria-hidden="true"
                >
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              </Link>
            </>
          ) : null}
        </div>

        <div className="pb-2">
          {contactHref ? (
            <Link
              href={contactHref}
              onClick={closeMenu}
              className="mb-3 flex w-full items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] px-4 py-2 text-[14px] font-[500] text-[#1A1F36] hover:bg-gray-50"
            >
              <span className="text-[14px]" aria-hidden="true">🇮🇳</span>
              <FontAwesomeIcon icon={faPhone} className="text-[13px]" />
              <span>{AppInfo.phone}</span>
            </Link>
          ) : null}
          {isLoggedInUser ? (
            <button
              type="button"
              onClick={() => setShowLogoutConfirm(true)}
              disabled={isLoggingOut}
              className="w-full rounded-lg bg-charcoalBlack px-5 py-2.5 font-poppins text-[14px] font-[500] text-white disabled:opacity-60"
            >
              {isLoggingOut ? "Logging out..." : "Logout"}
            </button>
          ) : (
            <MobileSignupButton />
          )}
        </div>
      </nav>

      {showLogoutConfirm ? (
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
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-[14px] font-[500] text-[#374151] hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmLogout}
                disabled={isLoggingOut}
                className="rounded-lg bg-[#1A407D] px-4 py-2 text-[14px] font-[600] text-white hover:bg-[#16366A] disabled:opacity-60"
              >
                {isLoggingOut ? "Logging out..." : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </aside>
  );
}
