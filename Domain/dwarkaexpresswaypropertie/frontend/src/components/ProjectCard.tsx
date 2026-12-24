import Link from "next/link";
import type { ProjectListItem } from "@/lib/api";
import { site } from "@/lib/site";

function projectImage(p: ProjectListItem): string {
  if (p.main_image) return p.main_image;
  const imgs = p.property_images || [];
  const primary = imgs.find((i) => i?.is_primary)?.image || imgs[0]?.image;
  return primary || "";
}

function projectName(p: ProjectListItem): string {
  return p.project_name || p.title || "Project";
}

function locationLine(p: ProjectListItem): string {
  return [p.locality || p.sector, p.corridor, p.city].filter(Boolean).join(", ");
}

function priceLine(p: ProjectListItem): string {
  return p.price_range || p.asking_price || p.min_price || "Price on request";
}

function badges(p: ProjectListItem) {
  const out: string[] = [];
  if (p.exclusive_property || p.is_exclusive) out.push("EXCLUSIVE");
  if (p.is_rera_approved) out.push("RERA APPROVED");
  if (p.is_resale) out.push("RESALE");
  if (p.is_trending || p.trending_property) out.push("TRENDING");
  return out;
}

export function ProjectCard({ project, priority = false }: { project: ProjectListItem; priority?: boolean }) {
  const name = projectName(project);
  const img = projectImage(project);
  const href = `/projects/${encodeURIComponent(project.slug || "")}/`;
  const dev = project.developer_brand_name || project.developer_name || "Developer";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_10px_rgba(0,0,0,0.08)] transition hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(0,0,0,0.16)]">
      <Link href={href} className="relative block h-44 overflow-hidden bg-slate-100 sm:h-52" aria-label={`View ${name}`}>
        {img ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={img}
            alt={name}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400">No image</div>
        )}
        {badges(project).length ? (
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
            {badges(project).map((b) => (
              <span key={b} className="rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-bold text-white shadow">{b}</span>
            ))}
          </div>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={href} className="block">
          <p className="mb-0.5 truncate text-[11px] font-bold text-gray-500 uppercase">{dev}</p>
          <h3 className="truncate text-[15px] font-extrabold text-gray-800 transition hover:text-gray-600">{name}</h3>
          <p className="mt-0.5 truncate text-xs text-slate-500 flex items-center gap-1">
            <span className="inline-block h-3 w-3 rounded-full bg-gray-400"></span>
            {locationLine(project)}
          </p>
          {project.configuration ? (
            <p className="mt-1 truncate text-[11px] font-medium text-slate-400">{project.configuration}</p>
          ) : null}
        </Link>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="text-[15px] font-black text-gray-800">{priceLine(project)}</p>
            {project.price_per_sqft ? (
              <p className="text-[11px] text-slate-400">₹{project.price_per_sqft}/sqft</p>
            ) : null}
          </div>
          <Link
            href={href}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500 text-white transition hover:bg-orange-600"
            aria-label="View details"
          >
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  );
}
