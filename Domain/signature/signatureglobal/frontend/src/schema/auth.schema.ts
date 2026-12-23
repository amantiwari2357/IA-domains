import { z } from "zod";

export const loginSchema = z.object({
    email: z.string().email("Invalid email address").trim().toLowerCase(),
    password: z.string().min(4, "Password must be at least 4 characters long"),
    rememberMe: z.boolean().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const registerSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address").trim().toLowerCase(),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    password: z.string().min(4, "Password must be at least 4 characters long"),
});

export type RegisterInput = z.infer<typeof registerSchema>;

export const signupSchema = z
    .object({
        name: z.string().min(1, "Full name is required"),
        email: z.string().email("Invalid email address").trim().toLowerCase(),
        phone: z
            .string()
            .regex(/^[0-9]{10,15}$/, "Phone number must be 10 to 15 digits"),
        password: z.string().min(4, "Password must be at least 4 characters long"),
        confirmPassword: z.string().min(4, "Confirm password is required"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export type SignupInput = z.infer<typeof signupSchema>;

export const forgotPasswordSchema = z.object({
    email: z.string().email("Invalid email address").trim().toLowerCase(),
});

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;

export const verifyOtpSchema = z.object({
    otp: z
        .string()
        .trim()
        .regex(/^[0-9]{4,8}$/, "Enter the OTP sent to your email"),
});

export type VerifyOtpInput = z.infer<typeof verifyOtpSchema>;

export const setPasswordSchema = z
    .object({
        password: z.string().min(8, "Password must be at least 8 characters long"),
        confirmPassword: z.string().min(8, "Please confirm your password"),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "Passwords do not match",
        path: ["confirmPassword"],
    });

export type SetPasswordInput = z.infer<typeof setPasswordSchema>;

export const resetPasswordSchema = z.object({
    password: z.string().min(4, "Password must be at least 4 characters long"),
    confirmPassword: z.string().min(4, "Password must be at least 4 characters long"),
});

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;