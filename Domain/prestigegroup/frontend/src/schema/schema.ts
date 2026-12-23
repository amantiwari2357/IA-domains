import { z } from "zod";

export const isValidUrl = (val: string | undefined) => {
    if (!val) return false;
    try {
      new URL(val);
      return true;
    } catch {
      return false;
    }
  };

export const isValidEmail = (val: string | undefined) => {
    if (!val) return false;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
};


export const mandatory = (message: string) =>
  z.union([
    z.string().trim().min(1, message),
    z.undefined().transform(() => "").pipe(z.string().min(1, message)),
  ]);


export const requiredPhone10Digits = (
  requiredMessage = "Phone number is required",
) =>
  mandatory(requiredMessage).pipe(
    z
      .string()
      .regex(/^\d{10}$/, "Enter exactly 10 digits (numbers only)")
      .refine((s) => Number(s) > 0, "Enter a valid phone number"),
  );


export const optionalPhone10Digits = () =>
  z.preprocess((v) => {
    if (v === undefined || v === null) return undefined;
    const s = String(v).trim();
    return s === "" ? undefined : s;
  }, z.union([
    z.undefined(),
    z
      .string()
      .regex(/^\d{10}$/, "Enter exactly 10 digits (numbers only)")
      .refine((s) => Number(s) > 0, "Enter a valid phone number"),
  ]));


export const optionalUrl = z
.string()
.trim()
.optional()
.or(z.literal(""))
.transform((v) => (v ? v : undefined))
.refine((v) => !v || /^https?:\/\//.test(v), "Invalid URL");