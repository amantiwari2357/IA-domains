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
  const waText = `Hi, I am interested in ${name} listed on ${site.name}. Please share more details.\n${site.url}${href}`;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-[0_2px_10px_rgba(22,48,92,0.08)] transition hover:-translate-y-1 hover:shadow-[0_16px_32px_rgba(22,48,92,0.16)]">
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
              <span key={b} className="rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#16305c] shadow">
                {b}
              </span>
            ))}
          </div>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col p-4">
        <Link href={href} className="block">
          <h3 className="truncate text-[15px] font-extrabold text-[#16305c] transition hover:text-black">{name}</h3>
          <p className="mt-0.5 truncate text-xs text-slate-500">{locationLine(project)}</p>
          {project.developer_brand_name || project.developer_name ? (
            <p className="mt-1 truncate text-[11px] font-medium text-slate-400">
              by {project.developer_brand_name || project.developer_name}
            </p>
          ) : null}
        </Link>
        <div className="mt-auto flex items-end justify-between gap-2 pt-3">
          <div>
            <p className="text-[15px] font-bold text-black">{priceLine(project)}</p>
            {project.price_per_sqft ? (
              <p className="text-[11px] text-slate-400">₹{project.price_per_sqft}/sqft</p>
            ) : null}
          </div>
          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(waText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg bg-[#e9f7f0] px-3 py-2 text-[11px] font-bold text-[#249f62] transition hover:bg-green-100"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}
