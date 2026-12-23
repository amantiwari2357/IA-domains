"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import closeIcon from "@assets/icon/arrow-left.png";
import { SideMenuBar } from "./SideMenuBar.client";
import { BrandLogo } from "@/components/common/BrandLogo";
import { forceClearAuthSession } from "@/lib/auth/clear-session";
import { useAdminLogout } from "@/hooks/useAuth.hook";

function closeMenu() {
  const el = document.getElementById("menu") as HTMLInputElement | null;
  if (el) el.checked = false;
}

function AdminSideMenuBar() {
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const { mutateAsync: adminLogout, isPending: isLoggingOut } = useAdminLogout();

  const handleConfirmLogout = async () => {
    setShowLogoutConfirm(false);
    closeMenu();
    try {
      await adminLogout();
    } catch {
      
    } finally {
      forceClearAuthSession("/login?role=agent");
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
        <label htmlFor="menu" className="flex cursor-pointer items-center gap-2">
          <Image
            src={closeIcon}
            alt="Close"
            width={16}
            height={16}
            className="h-4 w-auto"
          />
          <p className="text-[14px] font-[400]">Back</p>
        </label>
        <Link href="/admin/properties" onClick={closeMenu}>
          <BrandLogo className="h-8 w-auto" />
        </Link>
        <div aria-hidden="true" className="w-10" />
      </div>

      <nav className="p-4 font-semibold flex flex-col flex-grow w-[100%] justify-between gap-4">
        <div className="flex flex-col gap-4">
          <Link
            href="/admin/properties"
            onClick={closeMenu}
            className="text-[14px] font-[400] font-poppins bg-[#F2F7FF] rounded-lg p-3 block"
          >
            Properties
          </Link>
          <Link
            href="/admin/footer"
            onClick={closeMenu}
            className="text-[14px] font-[400] font-poppins bg-[#F2F7FF] rounded-lg p-3 block"
          >
            Footer
          </Link>
          <Link
            href="/admin/contact-inquiries"
            onClick={closeMenu}
            className="text-[14px] font-[400] font-poppins bg-[#F2F7FF] rounded-lg p-3 block"
          >
            Contact inquiries
          </Link>
        </div>

        <div className="pb-2">
          <div className="mb-3 flex flex-col gap-2">
            <Link
              href="/admin/profile"
              onClick={closeMenu}
              className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-[14px] font-[500] font-poppins text-[#1A1F36] hover:bg-gray-50"
            >
              Profile
            </Link>
            <Link
              href="/admin/change-password"
              onClick={closeMenu}
              className="rounded-lg border border-[#E5E7EB] px-4 py-2 text-[14px] font-[500] font-poppins text-[#1A1F36] hover:bg-gray-50"
            >
              Change password
            </Link>
          </div>
          <button
            type="button"
            onClick={() => setShowLogoutConfirm(true)}
            disabled={isLoggingOut}
            className="w-full rounded-lg border-2 border-charcoalBlack bg-charcoalBlack px-5 py-2.5 font-poppins text-[14px] font-[500] text-white disabled:opacity-60"
          >
            {isLoggingOut ? "Logging out..." : "Logout"}
          </button>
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

export default function SideMenuBarRouter() {
  const pathname = usePathname() ?? "";
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  return isAdmin ? <AdminSideMenuBar /> : <SideMenuBar />;
}

