import Link from "next/link";

interface Props {
  title?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
}

export default function BlogAdBanner({
  title,
  subtitle,
  buttonText = "Explore Elan Projects",
  buttonHref = "/projects",
}: Props) {
  if (!title) return null;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-gradient-to-br from-[#270E2C] via-[#1B0A1E] to-[#120516] p-6 text-white shadow-2xl">
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-2xl pointer-events-none" />
      
      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] text-[10px] font-bold uppercase tracking-wider mb-2 font-sans">
        Signature Landmark
      </span>
      
      <h4 className="text-base font-bold text-white leading-snug font-serif">
        {title}
      </h4>
      
      <p className="text-xs text-white/70 mt-2 leading-relaxed">
        {subtitle}
      </p>

      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
        <div>
          <span className="block text-[10px] text-white/50 uppercase tracking-wider">Prices From</span>
          <span className="text-sm font-bold text-[#D4AF37]">₹1.75 Cr* Onwards</span>
        </div>
        <Link
          href={buttonHref}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#C9A050] text-xs font-bold text-[#1A0B1E] uppercase tracking-wider hover:brightness-105 transition-all shadow"
        >
          {buttonText}
        </Link>
      </div>
    </div>
  );
}
