import Image from "next/image";
import { m3mImages } from "@/site/lib/m3m-images";

const trending = [
  {
    title: "International Yoga Day Celebration at YOG-A-FAIR Retreat",
    image: m3mImages.trending.yogaDay,
  },
  {
    title: "Partners with ELLE Impact 2026: Shaping Conscious Luxury",
    image: m3mImages.trending.elleImpact,
  },
  {
    title: "Premium Retail Partner at PRC 2026",
    image: m3mImages.trending.prc2026,
  },
  {
    title: "ONE Atmosphere Brings Global Hospitality Living to Gurugram",
    image: m3mImages.trending.oneAtmosphere,
  },
  {
    title: "Commences Possession at Antalya Hills, Sector 79",
    image: m3mImages.trending.antalyaHills,
  },
  {
    title: "Indian Pickleball League Announces Six Franchises",
    image: m3mImages.trending.pickleball,
  },
];

export default function Trending() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <p className="text-gold text-sm tracking-[0.25em] uppercase mb-3 font-medium">
            Latest Updates
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-navy font-medium">
            What&apos;s Trending
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {trending.map((item) => (
            <article
              key={item.title}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-sm h-[220px] mb-4">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
              </div>
              <h3 className="font-serif text-lg text-navy font-medium leading-snug group-hover:text-gold transition-colors">
                {item.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
