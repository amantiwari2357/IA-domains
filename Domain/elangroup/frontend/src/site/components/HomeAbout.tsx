"use client";

import Image from "next/image";
import Link from "next/link";
import { homeData } from "@/site/lib/home-data";

export default function HomeAbout() {
  const { about } = homeData;

  return (
    <section id="about" className="py-16 lg:py-24 bg-burgundy-dark border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 xl:gap-20 items-center">
          {/* Left — About image */}
          <div className="order-1 w-full">
            <div className="relative w-full aspect-[4/5] sm:aspect-[3/4] lg:aspect-[4/5] rounded-2xl overflow-hidden border border-white/[0.1] shadow-[0_24px_80px_rgba(0,0,0,0.45)]">
              <Image
                src={about.image}
                alt="About Elan Group"
                fill
                priority
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(10,3,16,0.35) 100%)",
                }}
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Right — copy */}
          <div className="order-2">
            <p className="text-gold text-xs tracking-[0.25em] uppercase mb-4 font-semibold">
              {about.eyebrow}
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-[2.25rem] text-white font-medium leading-tight mb-5">
              {about.title}
            </h2>
            <p className="text-white/55 text-sm sm:text-base leading-relaxed mb-10">
              {about.body}
            </p>

            <div className="grid grid-cols-3 gap-2 sm:gap-6">
              {about.services.map((service) => (
                <Link
                  key={service.title}
                  href={service.href}
                  className="group text-center border-r border-white/10 last:border-0 pr-2 last:pr-0"
                >
                  <div className="relative mx-auto mb-3 h-12 w-12 sm:h-14 sm:w-14">
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      className="object-contain transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <p className="text-white/80 text-[11px] sm:text-sm font-medium group-hover:text-gold-light transition-colors leading-tight">
                    {service.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
