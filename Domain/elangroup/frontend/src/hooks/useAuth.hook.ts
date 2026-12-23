import { authService, adminService } from "@/services/auth.service";
import {
  ChangePasswordDto,
  ForgotPasswordDto,
  LoginDto,
  RegisterDto,
  ResetPasswordDto,
  SetPasswordDto,
  UserProfileUpdateDto,
  VerifyOtpDto,
  VerifyTokenDto,
  WishlistToggleDto,
} from "@/types/auth.type";
import { createMutationHook } from "./useFactory.hook";

export const useRegister = createMutationHook<RegisterDto>(authService.register, "Registration successful", "Registration failed");

export const useLogin = createMutationHook<LoginDto>(authService.login, "Login successful", "Login failed");

export const useForgotPassword = createMutationHook<ForgotPasswordDto>(authService.forgotPassword, "OTP sent to your email", "Could not send OTP");

export const useVerifyOtp = createMutationHook<VerifyOtpDto>(authService.verifyOtp, "OTP verified", "OTP verification failed");

export const useSetPassword = createMutationHook<SetPasswordDto>(authService.setPassword, "Password updated", "Could not set password");

export const useResetPassword = createMutationHook<ResetPasswordDto>(authService.resetPassword, "Reset password successful", "Reset password failed");

export const useVerifyToken = createMutationHook<VerifyTokenDto>(authService.verifyToken, "Verify token successful", "Verify token failed");

export const useAdminLogin = createMutationHook<LoginDto>(adminService.adminLogin, "Admin login successful", "Admin login failed");







export const useLogout = createMutationHook<void>(authService.logout, "Logout successful", "Logout failed");

export const useAdminLogout = createMutationHook<void>(adminService.adminLogout, "Admin logout successful", "Admin logout failed");

export const useToggleWishlist = createMutationHook<WishlistToggleDto>(
  authService.toggleWishlist,
  "Wishlist updated",
  "Wishlist update failed",
  { showSuccessToast: false },
);

export const useUpdateUserProfile = createMutationHook<UserProfileUpdateDto>(
  authService.updateUserProfile,
  "Profile updated",
  "Could not update profile",
);

export const useChangePassword = createMutationHook<ChangePasswordDto>(
  authService.changePassword,
  "Password changed",
  "Could not change password",
);