import { siteData } from "@/site/lib/site-data";

const medalIcon = (
  <svg className="w-8 h-8 text-gold" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2l2.4 7.4H22l-6 4.6 2.3 7-6.3-4.6L6 21l2.3-7-6-4.6h7.6z" />
  </svg>
);

export default function Promises() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-gold text-xs tracking-[0.25em] uppercase mb-3 font-semibold">
            We Promise
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium mb-4">
            Real Estate, Simplified
          </h2>
          <p className="text-muted text-base leading-relaxed">
            Whether you&apos;re starting small or thinking big, every investor
            deserves access to the right opportunities. Because owning property
            should feel easy, not overwhelming.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siteData.promises.map((item) => (
            <div
              key={item.title}
              className="bg-cream border border-border rounded-2xl p-7 hover:shadow-md hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="mb-5">{medalIcon}</div>
              <p className="text-[10px] text-gold uppercase tracking-widest font-semibold mb-2">
                We promise
              </p>
              <h3 className="font-serif text-xl text-white font-medium mb-3">
                {item.title}
              </h3>
              <p className="text-muted text-sm leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
