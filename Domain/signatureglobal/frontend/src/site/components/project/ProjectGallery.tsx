import Image from "next/image";

export default function ProjectGallery({
  project,
  activeGalleryIndex,
  setActiveGalleryIndex,
  isGalleryHovered,
  setIsGalleryHovered,
  prevGallery,
  nextGallery,
}: {
  project: any;
  activeGalleryIndex: number;
  setActiveGalleryIndex: (index: number) => void;
  isGalleryHovered: boolean;
  setIsGalleryHovered: (hovered: boolean) => void;
  prevGallery: () => void;
  nextGallery: () => void;
}) {
  return (
    <section className="bg-gradient-to-b from-[#eef2ee] to-white py-6 sm:py-8 lg:py-10 border-y border-gray-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Title & Subtitle */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="w-fit">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#23753b]/10 text-[#23753b] text-xs font-bold uppercase tracking-wider mb-3">
                <span className="w-2 h-2 rounded-full bg-[#23753b]" />
                Visual Showcase
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black text-[#23753b] tracking-tight uppercase my-1">
                Gallery
              </h2>
              {project.gallerySubtitle && (
                <p className="mt-3 sm:mt-4 text-xs sm:text-sm font-bold tracking-[0.14em] text-gray-900 uppercase leading-relaxed max-w-md">
                  {project.gallerySubtitle}
                </p>
              )}

              {/* Left / Right Navigation Buttons (Below Subtitle) */}
              {project.galleryImages.length > 1 && (
                <div className="flex items-center gap-3 mt-6 sm:mt-8">
                  <button
                    type="button"
                    onClick={prevGallery}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#23753b] bg-white hover:bg-[#23753b] text-[#23753b] hover:text-white flex items-center justify-center transition-all cursor-pointer shadow-sm hover:shadow-md hover:scale-105 active:scale-95 group"
                    aria-label="Previous gallery image"
                  >
                    <svg className="w-5 h-5 fill-none stroke-current transition-transform group-hover:-translate-x-0.5" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>

                  <button
                    type="button"
                    onClick={nextGallery}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 border-[#23753b] bg-[#23753b] hover:bg-[#1b5e2f] text-white flex items-center justify-center transition-all cursor-pointer shadow-sm hover:shadow-md hover:scale-105 active:scale-95 group"
                    aria-label="Next gallery image"
                  >
                    <svg className="w-5 h-5 fill-none stroke-current transition-transform group-hover:translate-x-0.5" strokeWidth={2.5} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>

                  {/* Current Slide Number / Total */}
                  <span className="text-xs font-mono font-bold text-gray-500 ml-2">
                    {activeGalleryIndex + 1} / {project.galleryImages.length}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Single Image Slider with Left/Right Buttons on Image */}
          <div
            className="lg:col-span-7"
            onMouseEnter={() => setIsGalleryHovered(true)}
            onMouseLeave={() => setIsGalleryHovered(false)}
          >
            <div className="relative aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl bg-gray-100 border border-gray-200 group">
              {/* Active Image */}
              <Image
                src={
                  project.galleryImages[activeGalleryIndex]?.image ||
                  project.galleryImages[0]?.image
                }
                alt={
                  project.galleryImages[activeGalleryIndex]?.title ||
                  `${project.name} Gallery View`
                }
                fill
                unoptimized
                className="object-cover object-center transition-all duration-500"
              />

              {/* Vignette Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20 pointer-events-none" />

              {/* Left Arrow Button (Directly on Image) - Mobile Only */}
              {project.galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={prevGallery}
                  className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#23753b] backdrop-blur-md text-white border border-white/30 flex items-center justify-center transition-all cursor-pointer hover:scale-110 active:scale-95 shadow-xl sm:hidden md:hidden lg:hidden"
                  aria-label="Previous gallery image"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-none stroke-current" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}

              {/* Right Arrow Button (Directly on Image) - Mobile Only */}
              {project.galleryImages.length > 1 && (
                <button
                  type="button"
                  onClick={nextGallery}
                  className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#23753b] backdrop-blur-md text-white border border-white/30 flex items-center justify-center transition-all cursor-pointer hover:scale-110 active:scale-95 shadow-xl sm:hidden md:hidden lg:hidden"
                  aria-label="Next gallery image"
                >
                  <svg className="w-5 h-5 sm:w-6 sm:h-6 fill-none stroke-current" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}

              {/* Bottom Overlay Caption & Counter - Mobile Only */}
              <div className="absolute bottom-3 sm:bottom-4 left-4 right-4 flex items-center justify-between text-white z-10 sm:hidden md:hidden lg:hidden">
                <span className="font-bold text-xs sm:text-sm tracking-wide drop-shadow-md truncate pr-3">
                  {project.galleryImages[activeGalleryIndex]?.title || ""}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md text-[10px] sm:text-xs font-mono font-semibold text-white rounded-md border border-white/20">
                    {activeGalleryIndex + 1} / {project.galleryImages.length}
                  </span>
                </div>
              </div>
            </div>

            {/* Indicator Dots Below - Mobile Only */}
            {project.galleryImages.length > 1 && (
              <div className="flex items-center justify-center gap-2 mt-3.5 sm:hidden md:hidden lg:hidden">
                {project.galleryImages.map((_: any, idx: number) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveGalleryIndex(idx)}
                    className={`h-1.5 sm:h-2 rounded-full transition-all cursor-pointer ${
                      idx === activeGalleryIndex
                        ? "w-6 sm:w-8 bg-[#23753b]"
                        : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
