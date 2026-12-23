import Link from "next/link";
import { siteData } from "@/site/lib/site-data";

export default function Journey() {
  return (
    <section className="py-14 sm:py-20 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-14">
          <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-3">
            Property Ownership Made Simple
          </h2>
          <p className="text-muted text-sm">Start Your Journey</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          <div className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-px bg-border" />
          {siteData.journey.map((item) => (
            <div key={item.step} className="text-center relative">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-cream border-2 border-gold/40 mb-5 relative z-10">
                <span className="font-serif text-gold text-xl font-semibold">
                  {item.step}
                </span>
              </div>
              {item.time && (
                <p className="text-gold text-xs font-semibold tracking-wider uppercase mb-2">
                  {item.time}
                </p>
              )}
              <h3 className="font-serif text-lg text-white font-medium mb-2">
                {item.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed px-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold-light text-burgundy-dark font-semibold text-sm rounded-full hover:bg-gold transition-colors"
          >
            Start Your Journey
          </Link>
        </div>
      </div>
    </section>
  );
}
