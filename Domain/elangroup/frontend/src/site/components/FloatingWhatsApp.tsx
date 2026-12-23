"use client";

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "") || "918059912000";
const WHATSAPP_MESSAGE = "Hi, I am interested in Elan Group projects.";

export default function FloatingWhatsApp() {
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-[60] inline-flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_28px_rgba(37,211,102,0.45)] transition-transform duration-300 hover:scale-110 hover:shadow-[0_10px_32px_rgba(37,211,102,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366]/50 animate-pulse-border" aria-hidden="true" />
      <svg
        viewBox="0 0 32 32"
        className="relative z-10 h-7 w-7"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.004 3C9.383 3 4 8.383 4 15.004c0 2.652.86 5.104 2.318 7.1L4.7 28.3a.8.8 0 0 0 .98.98l6.2-1.618A11.92 11.92 0 0 0 16.004 27C22.625 27 28 21.617 28 15.004 28 8.383 22.625 3 16.004 3zm0 21.6a9.55 9.55 0 0 1-4.86-1.33l-.35-.2-3.68.96.98-3.58-.22-.37a9.55 9.55 0 0 1-1.49-5.08c0-5.29 4.3-9.6 9.62-9.6s9.62 4.31 9.62 9.6-4.3 9.6-9.62 9.6zm5.27-7.17c-.29-.14-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.14-.19.29-.74.94-.9 1.13-.17.19-.33.21-.62.07-.29-.14-1.2-.44-2.29-1.41-.85-.76-1.42-1.7-1.59-1.99-.17-.29-.02-.44.12-.58.13-.13.29-.33.43-.5.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.36-.26.29-1 1-1 2.43s1.02 2.82 1.16 3.01c.14.19 2.01 3.07 4.87 4.3.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.7-.7 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.33z" />
      </svg>
    </a>
  );
}
