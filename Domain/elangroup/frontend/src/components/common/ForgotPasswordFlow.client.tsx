"use client";

import Image from "next/image";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderIcon } from "react-hot-toast";
import logo from "@assets/elan-logo.png";
import loginImage from "@assets/login.png";
import {
  forgotPasswordSchema,
  setPasswordSchema,
  verifyOtpSchema,
  type ForgotPasswordInput,
  type SetPasswordInput,
  type VerifyOtpInput,
} from "@/schema/auth.schema";
import {
  useForgotPassword,
  useSetPassword,
  useVerifyOtp,
} from "@/hooks/useAuth.hook";
import { submitForm } from "@/lib/errors/submit-handler";

type FlowStep = "email" | "otp" | "setPassword";

export default function ForgotPasswordFlow({
  onBackToLogin,
  onComplete,
  defaultEmail,
}: {
  onBackToLogin: () => void;
  onComplete?: () => void;
  defaultEmail?: string;
}) {
  const [step, setStep] = useState<FlowStep>("email");
  const [email, setEmail] = useState<string>("");

  return (
    <div className="w-full mt-2 space-y-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 md:p-6 shadow-sm">
      <div className="grid w-full grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
        <div className="flex min-w-0 flex-col items-center justify-center gap-2 py-2 px-2">
          <Image
            src={logo}
            alt="Logo"
            width={120}
            height={120}
            className="h-[48px] w-[120px] object-contain"
          />
          <h2 className="font-poppins text-[30px] font-[600] mb-2">
            {step === "email"
              ? "Forgot password"
              : step === "otp"
                ? "Verify OTP"
                : "Set new password"}
          </h2>

          {step === "email" ? (
            <EmailStep
              defaultEmail={defaultEmail}
              onSuccess={(submittedEmail) => {
                setEmail(submittedEmail);
                setStep("otp");
              }}
              onBackToLogin={onBackToLogin}
            />
          ) : null}

          {step === "otp" ? (
            <OtpStep
              email={email}
              onSuccess={() => setStep("setPassword")}
              onChangeEmail={() => setStep("email")}
              onResend={async () => {
                
                
              }}
            />
          ) : null}

          {step === "setPassword" ? (
            <SetPasswordStep
              email={email}
              onSuccess={() => {
                onComplete?.();
                onBackToLogin();
              }}
            />
          ) : null}
        </div>

        <div className="hidden md:block w-full">
          <Image
            src={loginImage}
            alt="Forgot password"
            width={600}
            height={600}
            className="h-[420px] w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </div>
  );
}

const fieldInputClass =
  "w-full border border-gray-300 rounded-full px-6 py-2.5 text-sm font-[400] text-charcoalBlack outline-none focus:border-[#0B1F36] focus:ring-2 focus:ring-[#2563EB]/20";

const labelClass =
  "font-inter text-[12px] font-[500] text-charcoalBlack";

const primaryButtonClass =
  "relative w-full p-2 bg-[#0B1F36] text-white rounded-full px-6 py-2 mb-2 mt-1 flex items-center justify-center gap-2 disabled:opacity-70";

const ghostLinkClass =
  "font-poppins text-[12px] font-[400] text-[#2563EB] hover:underline";

function EmailStep({
  onSuccess,
  onBackToLogin,
  defaultEmail,
}: {
  onSuccess: (email: string) => void;
  onBackToLogin: () => void;
  defaultEmail?: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: defaultEmail ? { email: defaultEmail } : undefined,
  });
  const { mutateAsync, isPending } = useForgotPassword();

  const onSubmit = async (data: ForgotPasswordInput) => {
    const res = await submitForm(data, mutateAsync);
    if (!res.ok) {
      if (res.statusCode === 422 && res.fields?.email) {
        setError("email", { type: "server", message: res.fields.email });
      }
      return;
    }
    onSuccess(data.email);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-3">
      <p className="w-full text-center font-poppins text-[12px] text-[#6B7280]">
        Enter your email and we&apos;ll send you a one-time code to reset your
        password.
      </p>
      <div className="flex flex-col items-start justify-center gap-1 w-full">
        <label htmlFor="forgot_email" className={labelClass}>
          Email<span className="text-red-500">*</span>
        </label>
        <input
          id="forgot_email"
          type="email"
          placeholder="user@example.com"
          autoComplete="email"
          {...register("email")}
          className={fieldInputClass}
        />
        {errors.email?.message ? (
          <p className="text-red-500 text-xs">{String(errors.email.message)}</p>
        ) : null}
      </div>

      <button type="submit" disabled={isPending} className={primaryButtonClass}>
        <span className={`font-semibold ${isPending ? "opacity-0" : ""}`}>Send OTP</span>
        {isPending ? (
          <LoaderIcon className="absolute h-4 w-4 animate-spin" />
        ) : null}
      </button>

      <div className="flex items-center justify-center w-full">
        <button
          type="button"
          onClick={onBackToLogin}
          className={ghostLinkClass}
        >
          Back to login
        </button>
      </div>
    </form>
  );
}

function OtpStep({
  email,
  onSuccess,
  onChangeEmail,
}: {
  email: string;
  onSuccess: () => void;
  onChangeEmail: () => void;
  onResend?: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<VerifyOtpInput>({
    resolver: zodResolver(verifyOtpSchema),
  });
  const { mutateAsync: verify, isPending } = useVerifyOtp();
  const { mutateAsync: resend, isPending: isResending } = useForgotPassword();

  const onSubmit = async (data: VerifyOtpInput) => {
    const res = await submitForm({ email, otp: data.otp.trim() }, verify);
    if (!res.ok) {
      if (res.statusCode === 422 && res.fields?.otp) {
        setError("otp", { type: "server", message: res.fields.otp });
      }
      return;
    }
    onSuccess();
  };

  const handleResend = async () => {
    await submitForm({ email }, resend);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-3">
      <p className="w-full text-center font-poppins text-[12px] text-[#6B7280]">
        Enter the OTP sent to{" "}
        <span className="font-[600] text-charcoalBlack">{email}</span>.
      </p>
      <div className="flex flex-col items-start justify-center gap-1 w-full">
        <label htmlFor="otp" className={labelClass}>
          OTP<span className="text-red-500">*</span>
        </label>
        <input
          id="otp"
          inputMode="numeric"
          autoComplete="one-time-code"
          placeholder="Enter the code"
          {...register("otp")}
          className={fieldInputClass}
        />
        {errors.otp?.message ? (
          <p className="text-red-500 text-xs">{String(errors.otp.message)}</p>
        ) : null}
      </div>

      <button type="submit" disabled={isPending} className={primaryButtonClass}>
        <span className={`font-semibold ${isPending ? "opacity-0" : ""}`}>Verify OTP</span>
        {isPending ? (
          <LoaderIcon className="absolute h-4 w-4 animate-spin" />
        ) : null}
      </button>

      <div className="flex items-center justify-between w-full">
        <button
          type="button"
          onClick={onChangeEmail}
          className={ghostLinkClass}
        >
          Change email
        </button>
        <button
          type="button"
          onClick={handleResend}
          disabled={isResending}
          className={ghostLinkClass}
        >
          {isResending ? "Sending..." : "Resend OTP"}
        </button>
      </div>
    </form>
  );
}

function SetPasswordStep({
  email,
  onSuccess,
}: {
  email: string;
  onSuccess: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
  } = useForm<SetPasswordInput>({
    resolver: zodResolver(setPasswordSchema),
  });
  const { mutateAsync, isPending } = useSetPassword();

  const onSubmit = async (data: SetPasswordInput) => {
    const payload = {
      email,
      password: data.password,
      confirm_password: data.confirmPassword,
    };
    const res = await submitForm(payload, mutateAsync);
    if (!res.ok) {
      if (res.statusCode === 422 && res.fields) {
        if (res.fields.password) {
          setError("password", { type: "server", message: res.fields.password });
        }
        if (res.fields.confirm_password) {
          setError("confirmPassword", {
            type: "server",
            message: res.fields.confirm_password,
          });
        }
      }
      return;
    }
    onSuccess();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full space-y-3">
      <p className="w-full text-center font-poppins text-[12px] text-[#6B7280]">
        Choose a new password for{" "}
        <span className="font-[600] text-charcoalBlack">{email}</span>.
      </p>
      <div className="flex flex-col items-start justify-center gap-1 w-full">
        <label htmlFor="new_password" className={labelClass}>
          New password<span className="text-red-500">*</span>
        </label>
        <input
          id="new_password"
          type="password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          {...register("password")}
          className={fieldInputClass}
        />
        {errors.password?.message ? (
          <p className="text-red-500 text-xs">
            {String(errors.password.message)}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col items-start justify-center gap-1 w-full">
        <label htmlFor="confirm_new_password" className={labelClass}>
          Confirm password<span className="text-red-500">*</span>
        </label>
        <input
          id="confirm_new_password"
          type="password"
          placeholder="Re-enter new password"
          autoComplete="new-password"
          {...register("confirmPassword")}
          className={fieldInputClass}
        />
        {errors.confirmPassword?.message ? (
          <p className="text-red-500 text-xs">
            {String(errors.confirmPassword.message)}
          </p>
        ) : null}
      </div>

      <button type="submit" disabled={isPending} className={primaryButtonClass}>
        <span className={`font-semibold ${isPending ? "opacity-0" : ""}`}>Update password</span>
        {isPending ? (
          <LoaderIcon className="absolute h-4 w-4 animate-spin" />
        ) : null}
      </button>
    </form>
  );
}
