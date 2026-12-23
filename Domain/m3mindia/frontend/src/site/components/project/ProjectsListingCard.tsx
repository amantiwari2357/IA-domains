import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/site/lib/projects";

export type ProjectsListingCardData = Pick<
  Project,
  | "slug"
  | "name"
  | "location"
  | "city"
  | "image"
  | "tagline"
  | "price"
  | "pricePerSqft"
  | "featured"
>;

export default function ProjectsListingCard({
  project,
}: {
  project: ProjectsListingCardData;
}) {
  const badge = project.featured ? "M3M's Flagship" : project.city;
  let imageSrc = (project.image || "").trim();
  if (imageSrc.includes("https://") || imageSrc.includes("http://")) {
    const lastIdx = Math.max(imageSrc.lastIndexOf("https://"), imageSrc.lastIndexOf("http://"));
    if (lastIdx > 0) imageSrc = imageSrc.slice(lastIdx);
  }
  if (imageSrc.includes("key=") || imageSrc.includes("key%3D")) {
    try {
      const match = imageSrc.match(/key(?:=|%3D)([^&"']+)/i);
      if (match) {
        const decodedKey = decodeURIComponent(match[1]).replace(/^\/+/, "");
        imageSrc = `https://cdn.investorsavenue.co.in/${encodeURI(decodedKey)}`;
      }
    } catch {}
  }
  if (imageSrc.includes("investorsavenue-assets-prod.s3") || imageSrc.includes("s3.amazonaws.com")) {
    try {
      const u = new URL(imageSrc);
      imageSrc = `https://cdn.investorsavenue.co.in${u.pathname}`;
    } catch {
      imageSrc = imageSrc.replace(/https?:\/\/[^\/]+/, "https://cdn.investorsavenue.co.in");
    }
  }
  if (!imageSrc) {
    imageSrc = "/images/projects/m3m-the-cullinan/cover.webp";
  }
  const isRemote = imageSrc.startsWith("http");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group relative flex flex-col rounded-2xl overflow-hidden bg-[#15121a] border border-white/[0.06] transition-all duration-500 hover:border-purple-500/40 hover:shadow-[0_0_40px_rgba(139,92,246,0.12)]"
    >
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background:
            "radial-gradient(600px circle at 50% 0%, rgba(212, 175, 55, 0.08) 0%, transparent 55%)",
        }}
        aria-hidden="true"
      />

      <div className="relative h-44 sm:h-48 overflow-hidden bg-[#0d0d12]">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={project.name}
            fill
            unoptimized={isRemote}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
        ) : null}
        <div className="absolute inset-0 bg-gradient-to-t from-[#15121a]/80 via-transparent to-transparent" />
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10 text-white text-[10px] font-medium tracking-wide">
            <svg className="w-3 h-3 text-white/70" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
            </svg>
            {badge}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="relative flex flex-col flex-1 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="font-serif text-lg sm:text-xl text-white font-medium leading-snug group-hover:text-gold-light transition-colors">
            {project.name}
          </h3>
          <svg
            className="w-4 h-4 text-white/40 shrink-0 mt-1 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:text-white/70"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </div>

        <p className="flex items-center gap-1.5 text-white/45 text-xs mb-3">
          <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
          </svg>
          {project.location}
        </p>

        <p className="text-white/50 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-5 flex-1">
          {project.tagline}
        </p>

        <div className="flex items-end justify-between gap-4 pt-4 border-t border-white/[0.08] text-xs">
          <span className="text-white/70">{project.location}</span>
          <span className="text-white/90 text-right font-semibold">
            {project.pricePerSqft || project.price || "On Request"}
          </span>
        </div>
      </div>
    </Link>
  );
}
