"use client";

import Image from "next/image";
import type { FieldErrors, UseFormRegister } from "react-hook-form";
import { LoginInput } from "@/schema/auth.schema";
import { LoaderIcon } from "react-hot-toast";
import logo from "@assets/elan-logo.png";
import loginImage from "@assets/login.png";

export default function AdminLoginModalCard({
  register,
  errors,
  isPending,
  onSubmit,
  onForgotPassword,
}: {
  register: UseFormRegister<LoginInput>;
  errors: FieldErrors<LoginInput>;
  isPending: boolean;
  onSubmit: React.FormEventHandler<HTMLFormElement>;
  onForgotPassword?: () => void;
}) {
  return (
    <form
      onSubmit={onSubmit}
      className="w-full mt-2 space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 md:p-6 shadow-sm"
    >
      <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        <div className="flex min-w-0 flex-col items-center justify-center gap-2 py-2 px-2">
          <Image
            src={logo}
            alt="Logo"
            width={120}
            height={120}
            className="h-[48px] w-[120px] object-contain"
          />
          <h2 className="font-poppins text-[24px] sm:text-[30px] font-[600] mb-2 text-center">
            Admin Log In
          </h2>

          <div className="flex flex-col items-start justify-center gap-1 w-full">
            <label
              htmlFor="email"
              className="font-inter text-[12px] font-[500] text-charcoalBlack"
            >
              Admin Email<span className="text-red-500">*</span>
            </label>
            <input
              id="email"
              {...register("email")}
              type="email"
              placeholder="admin@example.com"
              className="w-full border border-gray-300 rounded-full px-6 py-2.5 text-sm font-[400] text-charcoalBlack outline-none focus:border-[#0B1F36] focus:ring-2 focus:ring-[#2563EB]/20"
            />
            {errors.email?.message && (
              <p className="text-red-500 text-xs">{String(errors.email.message)}</p>
            )}
          </div>

          <div className="flex flex-col items-start justify-center gap-1 w-full">
            <label
              htmlFor="password"
              className="font-inter text-[12px] font-[500] text-charcoalBlack"
            >
              Password<span className="text-red-500">*</span>
            </label>
            <input
              id="password"
              {...register("password")}
              type="password"
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-full px-6 py-2.5 text-sm font-[400] text-charcoalBlack outline-none focus:border-[#0B1F36] focus:ring-2 focus:ring-[#2563EB]/20"
            />
            {errors.password?.message && (
              <p className="text-red-500 text-xs">
                {String(errors.password.message)}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between w-full text-xs text-gray-600 mt-1">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                className="h-3.5 w-3.5 rounded border-[#D1D5DB] text-[#0B1F36] focus:ring-[#2563EB]/60"
                {...register("rememberMe")}
              />
              <span>Keep me signed in</span>
            </label>
            {onForgotPassword ? (
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-[#2563EB] hover:underline"
              >
                Forgot password?
              </button>
            ) : null}
          </div>

          <button
            type="submit"
            className="relative w-full p-2 bg-[#0B1F36] text-white rounded-full px-6 py-2 mb-2 mt-1 flex items-center justify-center gap-2"
          >
            <span className={`font-semibold ${isPending ? "opacity-0" : ""}`}>Sign in</span>
            {isPending ? (
              <LoaderIcon className="absolute h-4 w-4 animate-spin" />
            ) : null}
          </button>
        </div>

        <div className="hidden md:block w-full">
          <Image
            src={loginImage}
            alt="Admin login"
            width={600}
            height={600}
            className="h-[420px] w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </form>
  );
}

