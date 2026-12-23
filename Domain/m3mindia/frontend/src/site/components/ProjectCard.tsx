import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/site/lib/projects";

export default function ProjectCard({ project }: { project: Project }) {
  let imageSrc = project.image || "";
  if (imageSrc.includes("investorsavenue-assets-prod.s3") || imageSrc.includes("s3.amazonaws.com")) {
    try {
      const u = new URL(imageSrc);
      imageSrc = `https://cdn.investorsavenue.co.in${u.pathname}`;
    } catch {
      imageSrc = imageSrc.replace(/https?:\/\/[^\/]+/, "https://cdn.investorsavenue.co.in");
    }
  }
  const isRemote = imageSrc.startsWith("http");

  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group bg-[#15121A] rounded-2xl overflow-hidden border border-white/10 hover:shadow-xl hover:border-purple-500/30 transition-all duration-300"
    >
      <div className="relative h-56 sm:h-64 overflow-hidden">
        <Image
          src={imageSrc}
          alt={project.name}
          fill
          unoptimized={isRemote}
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 bg-burgundy text-white text-[10px] font-semibold tracking-wider uppercase rounded-full">
            {project.category}
          </span>
          {project.featured && (
            <span className="px-3 py-1 bg-gold text-burgundy-dark text-[10px] font-semibold tracking-wider uppercase rounded-full">
              Featured
            </span>
          )}
        </div>
      </div>
      <div className="p-5 sm:p-6">
        {project.logo && (
          <Image
            src={project.logo}
            alt=""
            width={64}
            height={28}
            unoptimized={project.logo.startsWith("http")}
            className="h-6 w-auto object-contain mb-3"
          />
        )}
        <h3 className="font-serif text-xl text-white font-medium mb-1 group-hover:text-gold transition-colors">
          {project.name}
        </h3>
        <p className="text-muted text-xs mb-2">{project.location}</p>
        <p className="text-foreground/70 text-sm leading-relaxed mb-4 line-clamp-2">
          {project.tagline}
        </p>
        <div className="flex items-center justify-between text-xs pt-4 border-t border-border">
          <span className="text-muted">{project.size}</span>
          <span className="text-gold font-semibold">{project.pricePerSqft || project.price}</span>
        </div>
      </div>
    </Link>
  );
}
