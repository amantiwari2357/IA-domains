import Image from "next/image";

export type PromiseItem = {
  title: string;
  description: string;
  image: string;
};

type PromisesSectionProps = {
  title: string;
  subtitle?: string;
  items: PromiseItem[];
  columns?: 4 | 5;
};

function FeatureIcon({ image }: { image: string }) {
  return (
    <div className="mb-6 flex justify-center lg:justify-start w-full">
      <div className="relative flex flex-col items-center">
        <div className="relative flex items-end justify-center w-[72px] h-[64px] sm:w-[88px] sm:h-[72px]">
          {/* Soft gold glow — only on hover */}
          <div
            className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 rounded-full opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none blur-md"
            style={{
              background:
                "radial-gradient(circle, rgba(234, 196, 90, 0.55) 0%, rgba(212, 175, 55, 0.25) 35%, transparent 72%)",
            }}
            aria-hidden="true"
          />
          <Image
            src={image}
            alt=""
            width={88}
            height={72}
            className="relative z-10 h-14 sm:h-16 w-auto object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
        {/* Purple pedestal under icon */}
        <div
          className="relative -mt-1 w-14 sm:w-16 h-3.5 rounded-md"
          style={{
            background:
              "linear-gradient(180deg, #3a1d5c 0%, #260248 55%, #1a0a30 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255,255,255,0.12), 0 4px 12px rgba(0,0,0,0.35)",
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

export default function PromisesSection({
  title,
  subtitle,
  items,
  columns = 4,
}: PromisesSectionProps) {
  const gridCols = columns === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";

  return (
    <section className="relative py-16 lg:py-24 border-t border-white/6 bg-[#08060a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center lg:text-left mb-12 lg:mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium leading-tight max-w-2xl mx-auto lg:mx-0">
            {title}
          </h2>
          {subtitle ? (
            <p className="mt-3 text-white/50 text-sm sm:text-[15px] max-w-xl mx-auto lg:mx-0">
              {subtitle}
            </p>
          ) : null}
        </div>

        <div className={`flex flex-col gap-12 sm:gap-14 lg:grid ${gridCols} lg:gap-8`}>
          {items.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center text-center lg:items-start lg:text-left"
            >
              <FeatureIcon image={item.image} />
              <h3 className="font-serif text-white text-xl sm:text-2xl font-medium mb-2">
                {item.title}
              </h3>
              <p className="text-white/45 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
