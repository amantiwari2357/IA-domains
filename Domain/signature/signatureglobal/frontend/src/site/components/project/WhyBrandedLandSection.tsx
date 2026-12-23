import Image from "next/image";
import { siteData } from "@/site/lib/site-data";

export type BrandedLandItem = {
  title: string;
  description: string;
  image: string;
};

type WhyBrandedLandSectionProps = {
  title?: string;
  items?: BrandedLandItem[];
  className?: string;
};

function BrandedLandCard({
  title,
  description,
  image,
}: {
  title: string;
  description: string;
  image: string;
}) {
  return (
    <div className="group text-center lg:text-left flex flex-col items-center lg:items-start">
      <div className="mb-6 flex justify-center lg:justify-start w-full">
        <div className="relative flex flex-col items-center">
          <div className="relative flex items-end justify-center w-[72px] h-[64px] sm:w-[88px] sm:h-[72px]">
            <div
              className="absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 sm:w-24 sm:h-24 rounded-full opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none blur-md"
              style={{
                background:
                  "radial-gradient(circle, rgba(234, 196, 90, 0.55) 0%, rgba(212, 175, 55, 0.25) 35%, transparent 72%)",
              }}
              aria-hidden="true"
            />
            {image ? (
              <Image
                src={image}
                alt=""
                width={88}
                height={72}
                unoptimized={image.startsWith("http")}
                className="relative z-10 h-12 sm:h-14 w-auto object-contain object-bottom transition-transform duration-500 ease-out group-hover:scale-105"
              />
            ) : null}
          </div>
          {/* Purple pedestal under icon — HoABL style */}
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
      <h3 className="text-white font-semibold text-sm sm:text-base mb-3 leading-snug text-center lg:text-left w-full">
        {title}
      </h3>
      <p className="text-[#8E90A2] text-xs sm:text-sm leading-relaxed max-w-[220px] mx-auto lg:mx-0 text-center lg:text-left">
        {description}
      </p>
    </div>
  );
}

export default function WhyBrandedLandSection({
  title = "Why Branded Land Is The New Legacy",
  items = siteData.whyBrandedLand,
  className = "bg-[#0a0310]",
}: WhyBrandedLandSectionProps) {
  return (
    <section className={`${className} text-white py-16 lg:py-24`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.5rem] font-medium mb-12 lg:mb-16 max-w-2xl leading-tight text-center lg:text-left mx-auto lg:mx-0">
          {title}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {items.map((item) => (
            <BrandedLandCard
              key={item.title}
              title={item.title}
              description={item.description}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
