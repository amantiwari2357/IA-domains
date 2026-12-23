import Image from "next/image";
import Link from "next/link";
import type { LandingPageItem } from "@/site/types/type";
import { landingLocation, landingPrice } from "@/site/services/LandingPage";

export default function LandingPropertyCard({
  item,
}: {
  item: LandingPageItem;
}) {
  let image = item.main_image?.trim() ?? "";
  if (image.includes("investorsavenue-assets-prod.s3") || image.includes("s3.amazonaws.com")) {
    try {
      const u = new URL(image);
      image = `https://cdn.investorsavenue.co.in${u.pathname}`;
    } catch {
      image = image.replace(/https?:\/\/[^\/]+/, "https://cdn.investorsavenue.co.in");
    }
  }
  const isRemote = image.startsWith("http");
  const location = landingLocation(item);

  return (
    <Link
      href={`/projects/${item.slug || item.id}`}
      className="group bg-[#15121A] rounded-2xl overflow-hidden border border-white/10 hover:shadow-xl hover:border-purple-500/30 transition-all duration-300"
    >
      <div className="relative h-56 sm:h-64 overflow-hidden bg-[#0d0d12]">
        {image ? (
          <Image
            src={image}
            alt={item.title}
            fill
            unoptimized={isRemote}
            className="object-cover group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : null}
        <div className="absolute top-4 left-4 flex gap-2">
          {item.is_featured ? (
            <span className="px-3 py-1 bg-gold text-burgundy-dark text-[10px] font-semibold tracking-wider uppercase rounded-full">
              Featured
            </span>
          ) : null}
          {item.sold_property ? (
            <span className="px-3 py-1 bg-burgundy text-white text-[10px] font-semibold tracking-wider uppercase rounded-full">
              Delivered
            </span>
          ) : (
            <span className="px-3 py-1 bg-burgundy text-white text-[10px] font-semibold tracking-wider uppercase rounded-full">
              Ongoing
            </span>
          )}
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-serif text-xl text-white font-medium mb-1 group-hover:text-gold transition-colors">
          {item.title}
        </h3>
        {location ? (
          <p className="text-muted text-xs mb-2">{location}</p>
        ) : null}
        <p className="text-foreground/70 text-sm leading-relaxed mb-4 line-clamp-2">
          {item.description}
        </p>
        <div className="flex items-center justify-between text-xs pt-4 border-t border-border">
          <span className="text-gold font-semibold">
            {landingPrice(item.price_per_sqft)}
          </span>
        </div>
      </div>
    </Link>
  );
}
