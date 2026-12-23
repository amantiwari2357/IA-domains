import { persistAgentSession, type AgentLoginData } from "@/lib/auth/persist-session";
import { api } from "@/lib/api";
import { API_ENDPOINT } from "@/lib/constants/URL";
import {
    AgentProfileUpdateDto,
    ChangePasswordDto,
    ForgotPasswordDto,
    LoginDto,
    LoginResponse,
    RegisterDto,
    ResetPasswordDto,
    SetPasswordDto,
    UserProfile,
    UserProfileUpdateDto,
    VerifyOtpDto,
    VerifyTokenDto,
    WishlistPropertyRow,
    WishlistToggleDto,
} from "@/types/auth.type";

const register = async (payload: RegisterDto) => {

  return api(API_ENDPOINT.AUTH.REGISTER, {
    method: "POST",
    body: payload,
  });
};

const login = async (payload: LoginDto) => {

  return api<LoginResponse>(API_ENDPOINT.AUTH.LOGIN, {
    method: "POST",
    body: payload,
  });
};

const forgotPassword = async (payload: ForgotPasswordDto) => {
  return api(API_ENDPOINT.AUTH.FORGOT_PASSWORD, {
    method: "POST",
    body: {
      email: payload.email,
      otp: payload.otp ?? "",
    },
  });
};

const verifyOtp = async (payload: VerifyOtpDto) => {
  return api(API_ENDPOINT.AUTH.FORGOT_PASSWORD, {
    method: "POST",
    body: {
      email: payload.email,
      otp: payload.otp,
    },
  });
};

const setPassword = async (payload: SetPasswordDto) => {
  return api(API_ENDPOINT.AUTH.SET_PASSWORD, {
    method: "POST",
    body: payload,
  });
};

const resetPassword = async (payload: ResetPasswordDto) => {

  return api(API_ENDPOINT.AUTH.RESET_PASSWORD, {
    method: "POST",
    body: payload,
  });
};

const verifyToken = async ({ token }: VerifyTokenDto) => {
  return api(API_ENDPOINT.AUTH.VERIFY_TOKEN, {
    method: "POST",
    body: { token },
  });
};

const adminLogin = async (payload: LoginDto & { rememberMe?: boolean }) => {
  const res = await api<AgentLoginData>(API_ENDPOINT.AUTH.AGENT_LOGIN, {
    method: "POST",
    body: {
      email: payload.email,
      password: payload.password,
    },
  });
  await persistAgentSession(res.data, Boolean(payload.rememberMe));
  return res;
};


const adminResetPassword = async (payload: ResetPasswordDto) => {

  return api(API_ENDPOINT.AUTH.AGENT_RESET_PASSWORD, {
    method: "POST",
    body: payload,
  });
};

const logout = async () => {
  return api(API_ENDPOINT.AUTH.LOGOUT, {
    method: "POST",
  });
};

const adminLogout = async () => {
  try {
    await api(API_ENDPOINT.AUTH.AGENT_LOGOUT, {
      method: "POST",
    });
  } catch {
    
  }
};

const adminChangePassword = async (payload: ChangePasswordDto) => {
  return api(API_ENDPOINT.AUTH.AGENT_CHANGE_PASSWORD, {
    method: "POST",
    body: {
      old_password: payload.old_password,
      new_password: payload.new_password,
      confirm_password: payload.confirm_password,
    },
  });
};

const updateAdminProfile = async (payload: AgentProfileUpdateDto) => {
  if (payload.image instanceof File) {
    const form = new FormData();
    form.append("full_name", payload.full_name);
    form.append("description", payload.description ?? "");
    form.append("image", payload.image);
    return api(API_ENDPOINT.AUTH.AGENT_PROFILE, {
      method: "PATCH",
      body: form,
    });
  }

  return api(API_ENDPOINT.AUTH.AGENT_PROFILE, {
    method: "PATCH",
    body: {
      full_name: payload.full_name,
      description: payload.description ?? "",
    },
  });
};

const toggleWishlist = async (payload: WishlistToggleDto) => {
  
  
  
  return api(API_ENDPOINT.AUTH.USER_WISHLIST, {
    method: "POST",
    body: payload,
  });
};

const getWishlist = async () => {
  return api<WishlistPropertyRow[]>(API_ENDPOINT.AUTH.USER_WISHLIST, {
    method: "GET",
  });
};

const getUserProfile = async () => {
  return api<UserProfile>(API_ENDPOINT.AUTH.USER_PROFILE, {
    method: "GET",
  });
};

const updateUserProfile = async (payload: UserProfileUpdateDto) => {
  const form = new FormData();
  if (payload.full_name != null) form.append("full_name", payload.full_name);
  if (payload.email != null) form.append("email", payload.email);
  if (payload.phone != null) form.append("phone", payload.phone);
  if (payload.state != null) form.append("state", payload.state);
  if (payload.city != null) form.append("city", payload.city);
  if (payload.address != null) form.append("address", payload.address);
  if (payload.pincode != null) form.append("pincode", payload.pincode);
  if (payload.country_code != null) form.append("country_code", payload.country_code);
  if (payload.profile_image) {
    form.append("profile_image", payload.profile_image);
  }

  return api<UserProfile>(API_ENDPOINT.AUTH.USER_PROFILE, {
    method: "PATCH",
    body: form,
  });
};

const changePassword = async (payload: ChangePasswordDto) => {
  return api(API_ENDPOINT.AUTH.USER_CHANGE_PASSWORD, {
    method: "POST",
    body: payload,
  });
};

export const authService = {
  register,
  login,
  forgotPassword,
  verifyOtp,
  setPassword,
  resetPassword,
  verifyToken,
  logout,
  toggleWishlist,
  getWishlist,
  getUserProfile,
  updateUserProfile,
  changePassword,
} as const;

export const adminService = {
  adminLogin,
  adminResetPassword,
  adminLogout,
  adminChangePassword,
  updateAdminProfile,
} as const;