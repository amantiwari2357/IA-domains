import Image from "next/image";
import Link from "next/link";

export default function SimilarProjects({
  similarProjects,
}: {
  similarProjects: any[];
}) {
  return (
    <section className="bg-[#f9faf8] py-8 sm:py-10 lg:py-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#23753b] tracking-tight uppercase font-sans">
            Similar Projects
          </h2>
          <p className="text-gray-600 text-sm sm:text-base mt-2 leading-relaxed max-w-xl mx-auto">
            Discover other prestigious residential and commercial developments by Signature Global in prime corridors of Gurugram.
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-xs font-bold text-[#1c6b34] hover:text-[#155729] uppercase tracking-wider group"
          >
            <span>View All Projects</span>
            <span className="text-base group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="flex overflow-x-auto pb-4 gap-4 sm:gap-8 snap-x snap-mandatory md:grid md:grid-cols-2 lg:grid-cols-3 md:overflow-visible scrollbar-none -mr-4 pr-4 sm:mr-0 sm:pr-0">
          {similarProjects.map((item) => {
            const img =
              item.banner_image ||
              item.main_image ||
              item.hero_image ||
              item.image ||
              (Array.isArray(item.images) && item.images[0]?.image) ||
              "";
            const itemTitle = item.name || item.title || "";
            const loc = item.location ? `${item.location}, ${item.city || "Gurugram"}` : item.city || "Gurugram";
            const price =
              item.price_range ||
              item.starting_price ||
              item.price ||
              (item.pricing && (typeof item.pricing === "string" ? item.pricing : item.pricing.price_range || item.pricing.display)) ||
              "";
            const typ = item.project_type || item.type || "Luxury Residences";

            return (
              <Link
                key={item.id}
                href={`/${item.slug}`}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#1c6b34]/40 transition-all duration-300 hover:-translate-y-1 w-[78vw] xs:w-[75vw] md:w-auto max-w-[320px] md:max-w-none snap-start shrink-0 md:shrink"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-900">
                  {img ? (
                    <Image
                      src={img}
                      alt={itemTitle}
                      fill
                      unoptimized
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white/40 text-xs font-semibold">
                      Signature Global
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  <span className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md text-[#1c6b34] text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {typ}
                  </span>

                  <span className="absolute top-3.5 right-3.5 bg-black/60 backdrop-blur-md text-white text-[10px] sm:text-[11px] font-medium px-3 py-1 rounded-full shadow-sm">
                    {loc}
                  </span>
                </div>

                <div className="p-5 flex flex-col flex-1 justify-between bg-[#23753b]">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white line-clamp-1 mb-3">
                      {itemTitle}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-white/20 flex items-center justify-between">
                    {price ? (
                      <span className="text-xs font-extrabold text-white">
                        Starting {price}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-white/70">
                        Price on Request
                      </span>
                    )}
                    <span className="text-white text-xs font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>Explore</span>
                      <span>→</span>
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
