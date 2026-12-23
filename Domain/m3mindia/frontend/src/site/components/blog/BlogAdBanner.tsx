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
  buttonText = "Explore Projects",
  buttonHref = "/projects",
}: Props) {
  if (!title) return null;
  return (
    <div className="relative overflow-hidden rounded-2xl border border-[#E8C547]/40 bg-gradient-to-br from-[#2A143F] via-[#1A0A2A] to-[#120520] p-6 text-white shadow-2xl">
      <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-[#E8C547]/10 rounded-full blur-2xl pointer-events-none" />
      
      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#E8C547]/20 border border-[#E8C547]/40 text-[#E8C547] text-[10px] font-bold uppercase tracking-wider mb-2">
        Featured Opportunity
      </span>
      
      <h4 className="text-base font-bold text-white leading-snug">
        {title}
      </h4>
      
      <p className="text-xs text-white/70 mt-2 leading-relaxed">
        {subtitle}
      </p>

      <div className="mt-4 pt-4 border-t border-white/10 flex items-center justify-between">
        <div>
          <span className="block text-[10px] text-white/50 uppercase tracking-wider">Starting From</span>
          <span className="text-sm font-bold text-[#E8C547]">₹1.50 Cr* Onwards</span>
        </div>
        <Link
          href={buttonHref}
          className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#E8C547] to-[#d4af37] text-xs font-bold text-[#160B24] uppercase tracking-wider hover:brightness-105 transition-all shadow"
        >
          {buttonText}
        </Link>
      </div>
    </div>
  );
}
