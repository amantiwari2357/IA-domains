import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You | The Ridge Mashobra - HOABL",
  description: "Thank you for reaching out. We have received your enquiry and our team will get in touch with you shortly.",
  alternates: { canonical: "https://hoablproperties.in/thankyou" },
};

export default function ThankYouPage() {
  return (
    <main className="min-h-[85vh] flex items-center justify-center bg-white px-4 py-12 sm:py-20">
      <div className="w-full max-w-lg mx-auto text-center">
        {/* Envelope Illustration matching design */}
        <div className="flex justify-center mb-6 sm:mb-8">
          <div className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full drop-shadow-sm"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Soft pastel background cloud/blob */}
              <path
                d="M100 18C145 16 182 45 186 90C190 135 156 172 112 182C68 192 26 162 16 118C6 74 55 20 100 18Z"
                fill="#EEF2FF"
              />

              {/* Emerging ticket / letter */}
              <rect
                x="64"
                y="42"
                width="72"
                height="56"
                rx="4"
                fill="#FFFFFF"
                stroke="#0047FF"
                strokeWidth="5"
              />
              <rect x="74" y="54" width="52" height="6" rx="3" fill="#0047FF" />
              <rect x="74" y="66" width="52" height="6" rx="3" fill="#0047FF" />
              <rect x="74" y="78" width="34" height="6" rx="3" fill="#0047FF" />

              {/* Envelope Body */}
              <path
                d="M40 82L100 128L160 82V148C160 152.4 156.4 156 152 156H48C43.6 156 40 152.4 40 148V82Z"
                fill="#FF2D6C"
                stroke="#0047FF"
                strokeWidth="5"
                strokeLinejoin="round"
              />

              {/* Envelope Flap Lines */}
              <path
                d="M40 82L100 128L160 82"
                stroke="#0047FF"
                strokeWidth="5"
                strokeLinejoin="round"
              />
              <path
                d="M41 155L86 116"
                stroke="#0047FF"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M159 155L114 116"
                stroke="#0047FF"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Heading */}
        <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#1E293B] tracking-tight mb-3 sm:mb-4">
          Thank You!
        </h1>

        {/* Subtitle */}
        <p className="text-gray-600 text-sm sm:text-base max-w-sm sm:max-w-md mx-auto leading-relaxed mb-8 sm:mb-10">
          We have received your enquiry for <span className="font-semibold text-[#1E293B]">The Ridge Mashobra</span>. Our luxury villa advisor will get in touch with you shortly.
        </p>

        {/* Back Home Button */}
        <div className="mb-10 sm:mb-14">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#FF2D6C] to-[#E61E58] hover:from-[#E61E58] hover:to-[#D01549] text-white font-semibold text-sm sm:text-base rounded-full shadow-lg shadow-[#FF2D6C]/30 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            ← Back Home
          </Link>
        </div>

        {/* Footer Link */}
        <p className="text-xs sm:text-sm text-gray-500">
          If you have any issues{" "}
          <Link href="/contact" className="font-semibold text-[#1E293B] hover:underline">
            contact us
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
