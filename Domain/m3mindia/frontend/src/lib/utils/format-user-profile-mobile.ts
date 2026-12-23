import type { UserProfile } from "@/types/auth.type";





export function formatUserProfileMobile(
  profile: Pick<UserProfile, "country_code" | "phone">,
): string {
  const code = profile.country_code?.trim() ?? "";
  const phone = profile.phone?.trim() ?? "";
  if (!phone) return code;
  if (!code) return phone;
  if (phone.startsWith("+")) return phone;

  const codeDigits = code.replace(/\D/g, "");
  if (codeDigits.length > 0) {
    const phoneDigits = phone.replace(/\D/g, "");
    if (phoneDigits.startsWith(codeDigits)) return phone;
  }

  if (phone.startsWith(code)) return phone;

  return `${code} ${phone}`.replace(/\s+/g, " ").trim();
}
