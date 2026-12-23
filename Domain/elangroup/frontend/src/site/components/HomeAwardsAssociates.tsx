"use client";

import Image from "next/image";
import { homeData } from "@/site/lib/home-data";
import AwardsCarousel from "@/site/components/about/AwardsCarousel";

export function HomeAwards() {
  const { awards } = homeData;
  return (
    <section className="py-16 lg:py-24 bg-burgundy-dark border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
          {awards.eyebrow}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mb-12 max-w-3xl leading-tight">
          {awards.title}
        </h2>
        <AwardsCarousel items={awards.items} />
      </div>
    </section>
  );
}

export function HomeAssociates() {
  const { associates } = homeData;
  const logos = [...associates.logos, ...associates.logos];

  return (
    <section className="relative min-h-[420px] sm:min-h-[500px] lg:min-h-[560px] flex items-center overflow-hidden border-t border-white/[0.06]">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster={associates.backgroundImage}
        className="absolute inset-0 w-full h-full object-cover grayscale"
      >
        <source src={associates.backgroundVideo} type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/65" aria-hidden="true" />

      <div className="relative z-10 w-full py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12 lg:mb-16">
          <p className="text-white/90 text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
            {associates.eyebrow}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] text-white font-medium leading-tight">
            {associates.title}
          </h2>
        </div>

        {/* Right → left marquee, transparent logos */}
        <div className="relative overflow-hidden">
          <div className="animate-marquee-rtl flex w-max items-center">
            {logos.map((logo, i) => (
              <div
                key={`${logo.alt}-${i}`}
                className="flex h-20 sm:h-24 w-[140px] sm:w-[180px] shrink-0 items-center justify-center border-r border-white/25 px-6 sm:px-8 bg-transparent"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={140}
                  height={70}
                  className="max-h-12 sm:max-h-14 w-auto object-contain bg-transparent"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
