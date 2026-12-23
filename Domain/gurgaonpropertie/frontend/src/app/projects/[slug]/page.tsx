import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fetchProjectDetail, fetchSearch, inScope, type ProjectListItem } from "@/lib/api";
import { site, siteUrl } from "@/lib/site";
import { EnquiryForm } from "@/components/EnquiryForm";

export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs: { slug: string }[] = [];
  try {
    for (let page = 1; page <= 30; page++) {
      const res = await fetchSearch({ page, per_page: 100 });
      const items = (res.data || []).filter(inScope);
      items.forEach((p) => p.slug && slugs.push({ slug: p.slug as string }));
      if (!res.hasNextPage) break;
    }
  } catch {
    // API unreachable at build — no detail pages generated.
  }
  return slugs;
}

function name(p: ProjectListItem) {
  return p.project_name || p.title || "Project";
}

function images(p: ProjectListItem): string[] {
  const out: string[] = [];
  if (p.main_image) out.push(p.main_image);
  (p.property_images || []).forEach((i) => i?.image && out.push(i.image));
  return [...new Set(out)];
}

function asList(value: unknown): string[] {
  if (!value) return [];
  if (Array.isArray(value)) {
    return value
      .map((v) => (typeof v === "string" ? v : (v as Record<string, unknown>)?.name || (v as Record<string, unknown>)?.title || ""))
      .map(String)
      .filter(Boolean);
  }
  if (typeof value === "string") return value.split(/[,\n]/).map((s) => s.trim()).filter(Boolean);
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  try {
    const p = await fetchProjectDetail(slug);
    if (!p || !inScope(p)) return {};
    return {
      title: p.meta_title || `${name(p)} — ${p.locality || p.sector || site.areaLabel}`,
      description: p.meta_description || p.description?.slice(0, 160) || `Details, pricing and RERA information for ${name(p)} in ${site.areaLabel}.`,
      alternates: { canonical: `/projects/${slug}/` },
      openGraph: { title: name(p), description: p.meta_description || undefined, images: images(p).slice(0, 1) },
    };
  } catch {
    return {};
  }
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  let project: ProjectListItem | null = null;
  try {
    project = await fetchProjectDetail(slug);
  } catch {
    project = null;
  }
  if (!project || !inScope(project)) notFound();

  const imgs = images(project);
  const title = name(project);
  const location = [project.locality || project.sector, project.corridor, project.city].filter(Boolean).join(", ");
  const price = project.price_range || project.asking_price || project.min_price || "";
  const highlights = asList(project.highlights_text || project.highlights);
  const amenities = asList(project.amenities);
  const faqs = (project.faqs || [])
    .map((f) => ({ q: f.question || f.q || "", a: f.answer || f.a || "" }))
    .filter((f) => f.q && f.a);
  const configs = asList(project.configurations);
  const floorPlans = (project.floor_plan_images || [])
    .map((f) => (typeof f === "string" ? f : f?.image))
    .filter((x): x is string => Boolean(x));
  const brochure = project.brochure || "";

  const specs: Array<[string, string]> = [
    ["Configuration", project.configuration || configs.join(", ")],
    ["Property type", [project.property_type, project.property_subtype].filter(Boolean).join(" · ")],
    ["Status", project.project_status || ""],
    ["Possession", project.possession_date || project.posession || ""],
    ["Carpet area", project.carpet_area ? `${project.carpet_area} sq.ft` : ""],
    ["Built-up area", project.built_up_area ? `${project.built_up_area} sq.ft` : ""],
    ["Super area", project.super_area ? `${project.super_area} sq.ft` : ""],
    ["Plot area", project.plot_area ? `${project.plot_area} ${project.plot_area_unit || "sq.yd"}` : ""],
    ["Price/sqft", project.price_per_sqft || ""],
    ["RERA", project.rera_registration_no || (project.is_rera_approved ? "Approved" : "")],
    ["Listing type", project.listing_type || ""],
  ].filter(([, v]) => v) as Array<[string, string]>;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Breadcrumb */}
      <nav className="mb-4 text-xs text-slate-500">
        <Link href="/" className="hover:text-[#16305c]">Home</Link>
        {" / "}
        <Link href="/projects/" className="hover:text-[#16305c]">Projects</Link>
        {" / "}
        <span className="text-slate-800">{title}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-[1fr_360px]">
        <div>
          {/* Gallery */}
          <div className="overflow-hidden rounded-2xl bg-slate-100">
            {imgs[0] ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={imgs[0]} alt={title} className="h-72 w-full object-cover sm:h-96" />
            ) : (
              <div className="flex h-72 items-center justify-center text-slate-400 sm:h-96">No image available</div>
            )}
          </div>
          {imgs.length > 1 ? (
            <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-6">
              {imgs.slice(1, 13).map((src, i) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={i} src={src} alt={`${title} ${i + 2}`} loading="lazy" className="h-20 w-full rounded-lg object-cover" />
              ))}
            </div>
          ) : null}

          {/* Title block */}
          <div className="mt-6">
            <div className="flex flex-wrap gap-2">
              {project.is_rera_approved ? <span className="rounded-full bg-green-50 px-3 py-1 text-[11px] font-bold text-[#249f62]">RERA APPROVED</span> : null}
              {project.is_exclusive || project.exclusive_property ? <span className="rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-700">EXCLUSIVE</span> : null}
              {project.is_resale ? <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">RESALE</span> : null}
              {project.project_status ? <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">{project.project_status}</span> : null}
            </div>
            <h1 className="mt-3 text-2xl font-black text-[#16305c] sm:text-3xl">{title}</h1>
            <p className="mt-1 text-sm text-slate-500">{location}</p>
            {(project.developer_brand_name || project.developer_name) ? (
              <p className="mt-1 text-sm text-slate-500">by <span className="font-semibold text-slate-700">{project.developer_brand_name || project.developer_name}</span></p>
            ) : null}
          </div>

          {price ? (
            <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Price</p>
              <p className="mt-1 text-2xl font-black text-[#16305c]">{price}</p>
              {project.price_per_sqft ? <p className="text-xs text-slate-500">₹{project.price_per_sqft}/sqft</p> : null}
            </div>
          ) : null}

          {/* Specs */}
          {specs.length ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">Overview</h2>
              <dl className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                {specs.map(([k, v]) => (
                  <div key={k} className="rounded-xl border border-slate-200 bg-white p-3">
                    <dt className="text-[11px] font-bold uppercase tracking-wide text-slate-400">{k}</dt>
                    <dd className="mt-1 text-sm font-bold text-slate-800">{v}</dd>
                  </div>
                ))}
              </dl>
            </section>
          ) : null}

          {/* Highlights */}
          {highlights.length ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">Highlights</h2>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2 rounded-xl bg-green-50/60 px-4 py-3 text-sm text-slate-700">
                    <span className="mt-0.5 text-[#249f62]">✓</span>{h}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}

          {/* Amenities */}
          {amenities.length ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">Amenities</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {amenities.map((a, i) => (
                  <span key={i} className="rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600">{a}</span>
                ))}
              </div>
            </section>
          ) : null}

          {/* Configurations */}
          {configs.length ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">Configurations</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {configs.map((c, i) => (
                  <span key={i} className="rounded-xl bg-[#16305c] px-4 py-2 text-sm font-bold text-white">{c}</span>
                ))}
              </div>
            </section>
          ) : null}

          {/* Floor plans */}
          {floorPlans.length ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">Floor plans</h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {floorPlans.map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={i} src={src} alt={`${title} floor plan ${i + 1}`} loading="lazy" className="w-full rounded-xl border border-slate-200 object-cover" />
                ))}
              </div>
            </section>
          ) : null}

          {/* Description */}
          {project.description ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">About this project</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-slate-600">{project.description}</p>
            </section>
          ) : null}

          {/* Brochure */}
          {brochure ? (
            <section className="mt-8">
              <a href={brochure} target="_blank" rel="noopener noreferrer" className="inline-flex rounded-lg border border-[#16305c] px-5 py-2.5 text-sm font-bold text-[#16305c] hover:bg-[#16305c] hover:text-white">
                Download Brochure
              </a>
            </section>
          ) : null}

          {/* FAQs */}
          {faqs.length ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">FAQs</h2>
              <div className="mt-3 space-y-3">
                {faqs.map((f, i) => (
                  <details key={i} className="group rounded-xl border border-slate-200 bg-white px-5 py-4">
                    <summary className="cursor-pointer list-none text-sm font-bold text-[#16305c]">{f.q}<span className="float-right text-slate-400 group-open:rotate-45">+</span></summary>
                    <p className="mt-2 text-sm text-slate-600">{f.a}</p>
                  </details>
                ))}
              </div>
            </section>
          ) : null}

          {/* Map */}
          {project.google_map_url ? (
            <section className="mt-8">
              <h2 className="text-lg font-extrabold text-[#16305c]">Location</h2>
              <a href={project.google_map_url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm font-bold text-[#249f62] hover:underline">
                View on Google Maps →
              </a>
            </section>
          ) : null}
        </div>

        {/* Sidebar: enquiry */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-extrabold text-[#16305c]">Enquire about {title}</h2>
            <p className="mt-1 text-xs text-slate-500">Get pricing, floor plans and site-visit slots.</p>
            <div className="mt-4">
              <EnquiryForm projectName={title} projectSlug={slug} compact />
            </div>
            <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm">
              <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`Hi, I am interested in ${title} (${siteUrl(`/projects/${slug}/`)})`)}`} target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-[#e9f7f0] px-4 py-2.5 text-center text-sm font-bold text-[#249f62] hover:bg-green-100">
                WhatsApp {site.phoneDisplay}
              </a>
              <a href={site.phoneHref} className="block rounded-lg bg-[#16305c] px-4 py-2.5 text-center text-sm font-bold text-white hover:bg-[#0f2340]">
                Call {site.phoneDisplay}
              </a>
            </div>
          </div>
        </aside>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "RealEstateListing",
            name: title,
            url: siteUrl(`/projects/${slug}/`),
            image: imgs[0] || undefined,
            description: project.description?.slice(0, 300) || undefined,
            address: { "@type": "PostalAddress", addressLocality: project.locality || site.city, addressRegion: site.state, addressCountry: "IN" },
            offers: price ? { "@type": "Offer", priceCurrency: "INR", description: price } : undefined,
          }),
        }}
      />
    </div>
  );
}
