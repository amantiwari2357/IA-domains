/** Public contact channels used across the site. */
export const siteContact = {
  phone: "8059912000",
  phoneTel: "tel:8059912000",
  /** Digits only, with country code (no +). Override via NEXT_PUBLIC_WHATSAPP_NUMBER. */
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") ||
    "918059912000",
  whatsappMessage:
    process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
    "Hi, I am interested in Signature Global projects. Please share more details.",
} as const;
