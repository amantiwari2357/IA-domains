import Image from "next/image";
import { m3mImages } from "@/site/lib/m3m-images";

const hubs = [
  {
    title: "Career at RAM Estates",
    description:
      "Join a dynamic team where careers flourish in a culture of collaboration, learning, and growth.",
    image: m3mImages.assets.career,
  },
  {
    title: "Media Hub",
    description:
      "Your go-to source for all the latest updates, releases, and announcements.",
    image: m3mImages.assets.mediaHub,
  },
  {
    title: "Blog",
    description:
      "Your go-to resource for the latest in real estate and land investment.",
    image: m3mImages.assets.blog,
  },
];

export default function HubCards() {
  return (
    <section className="py-16 lg:py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-6">
          {hubs.map((hub) => (
            <div
              key={hub.title}
              className="group relative overflow-hidden rounded-sm h-[200px] cursor-pointer"
            >
              <Image
                src={hub.image}
                alt={hub.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-navy/60 group-hover:bg-navy/50 transition-colors" />
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="font-serif text-xl text-white font-medium mb-1">
                  {hub.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed line-clamp-2">
                  {hub.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
