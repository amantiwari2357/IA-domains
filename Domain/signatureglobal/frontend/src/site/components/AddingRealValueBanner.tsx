"use client";

import Image from "next/image";

export default function AddingRealValueBanner() {
  return (
    <section className="w-full bg-[#f8faf7] py-6 sm:py-10 lg:py-12 border-t border-gray-100 select-none overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Main Banner Card */}
        <div className="relative w-full rounded-2xl lg:rounded-3xl overflow-hidden shadow-xl border border-gray-200/90 bg-white flex flex-col md:flex-row items-stretch min-h-[380px] md:min-h-[440px] lg:min-h-[480px]">
          
          {/* Left Column: Heading (Adding Real Value To Your Dreams) */}
          <div className="relative z-10 w-full md:w-[40%] lg:w-[38%] bg-white p-6 sm:p-8 lg:p-12 flex flex-col justify-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light tracking-wide text-gray-900 uppercase leading-[1.08]">
              <span className="md:hidden">Adding Real Value To Your </span>
              <span className="hidden md:inline">Adding Real<br />Value To<br />Your<br /></span>
              <span className="font-extrabold text-[#23753b] tracking-wider">Dreams</span>
            </h2>
          </div>

          {/* Overlapping Plant Tree in the Middle (Desktop only) */}
          <div className="hidden md:block absolute left-[34%] lg:left-[33%] bottom-0 h-[92%] z-20 pointer-events-none drop-shadow-2xl">
            <img
              src="/images/signature/Tree.webp"
              alt="Decorative Plant"
              className="h-full w-auto object-contain object-bottom"
            />
          </div>

          {/* Right Column: Leadership Team Photo */}
          <div className="relative w-full md:w-[60%] lg:w-[62%] h-[240px] xs:h-[280px] sm:h-[340px] md:h-auto md:min-h-[440px] lg:min-h-[480px] bg-[#1a1a1a] overflow-hidden">
            <Image
              src="/images/signature/leadership-team.webp"
              alt="Signature Global Leadership Team"
              fill
              unoptimized
              priority
              className="object-cover object-top sm:object-center scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 62vw"
            />

            {/* Subtle Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-l from-black/85 via-black/40 to-transparent pointer-events-none" />

            {/* Desktop Overlaid Statement (Hidden on Mobile so it doesn't cover faces) */}
            <div
              className="hidden md:block absolute right-4 lg:right-7 top-1/2 -translate-y-1/2 w-[220px] lg:w-[250px] max-w-[255px] z-10 p-2 text-left pointer-events-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]"
              style={{ fontFamily: "var(--font-RobotoRegular), 'Roboto', sans-serif" }}
            >
              <h3
                className="text-base lg:text-xl font-bold text-[#acd58c] mb-2 leading-snug"
                style={{ fontFamily: "var(--font-RobotoRegular), 'Roboto', sans-serif" }}
              >
                At Signature Global,
              </h3>
              <p
                className="text-xs lg:text-[13.5px] text-white font-medium leading-[1.58] tracking-normal"
                style={{ fontFamily: "var(--font-RobotoRegular), 'Roboto', sans-serif" }}
              >
                we know that little<br />
                things make a big<br />
                impact. Like, ensuring optimal<br />
                use of vital resources<br />
                results in timely completion<br />
                of all prestigious projects,<br />
                adhering to best practices<br />
                and using finest materials<br />
                ensure better, stronger structures,<br />
                creating sustainable green spaces,<br />
                and fulfilling every promise<br />
                to build dream homes.
              </p>
            </div>
          </div>

          {/* Mobile Dedicated Statement Box (Below photo with zero face overlap) */}
          <div className="block md:hidden bg-[#1c2e21] text-white p-5 sm:p-6 border-t border-[#acd58c]/20">
            <h3
              className="text-sm sm:text-base font-bold text-[#acd58c] mb-2 uppercase tracking-wide"
              style={{ fontFamily: "var(--font-RobotoRegular), 'Roboto', sans-serif" }}
            >
              At Signature Global,
            </h3>
            <p
              className="text-xs sm:text-[13px] text-white/95 font-normal leading-relaxed m-0"
              style={{ fontFamily: "var(--font-RobotoRegular), 'Roboto', sans-serif" }}
            >
              we know that little things make a big impact. Like, ensuring optimal use of vital resources results in timely completion of all prestigious projects, adhering to best practices and using finest materials ensure better, stronger structures, creating sustainable green spaces, and fulfilling every promise to build dream homes.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
