export function buildWhatsAppUrl(options: {
  phoneOrWhatsapp?: string;
  brandName?: string;
  defaultNumber?: string;
  customMessage?: string;
}): string {
  const raw = options.phoneOrWhatsapp || options.defaultNumber || "918059912000";
  const digits = raw.replace(/\D/g, "");
  const waNumber = digits.length === 10 ? `91${digits}` : digits || "918059912000";
  const brand = options.brandName || "Luxury Real Estate";
  const message =
    options.customMessage ||
    `Hi ${brand}, I am interested in your luxury developments. Please connect with me.`;
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export function formatPriceIndian(amount: number): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2).replace(/\.00$/, "")} Cr`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2).replace(/\.00$/, "")} L`;
  }
  return `₹${amount.toLocaleString("en-IN")}`;
}
