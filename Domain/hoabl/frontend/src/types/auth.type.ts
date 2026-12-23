import { User } from "next-auth";

export type LoginDto = {
    email: string;
    password: string;
};

export type RegisterDto = {
    full_name: string;
    email: string;
    phone: string;
    password: string;
    password_confirm: string;
};

export type ForgotPasswordDto = {
    email: string;
    otp?: string;
};

export type VerifyOtpDto = {
    email: string;
    otp: string;
};

export type SetPasswordDto = {
    email: string;
    password: string;
    confirm_password: string;
};

export type ResetPasswordDto = {
    token: string;
    password: string;
};

export type VerifyTokenDto = {
    token: string;
};

export type WishlistToggleDto = {
    property_id: string;
};


export type WishlistPropertyRow = {
    id: string;
};

export type LoginResponse = {
    token: string;
    user: User;
};


export type UserProfile = {
    full_name: string;
    email: string;
    phone: string;
    profile_image: string | null;
    state: string;
    city: string;
    address: string;
    pincode: string;
    country_code: string;
};


export type ChangePasswordDto = {
    old_password: string;
    new_password: string;
    confirm_password: string;
};

export type UserProfileUpdateDto = Partial<
    Pick<
        UserProfile,
        | "full_name"
        | "email"
        | "phone"
        | "state"
        | "city"
        | "address"
        | "pincode"
        | "country_code"
    >
> & {
    profile_image?: File | null;
};


export type AgentProfile = {
    id: string;
    full_name: string | null;
    email: string;
    phone: string | null;
    alternate_phone: string | null;
    image: string | null;
    description: string | null;
    user_type: "AGENT" | string;
};


export type AgentProfileUpdateDto = {
    full_name: string;
    description: string;
    image?: File | null;
    currentImage?: string | null;
};