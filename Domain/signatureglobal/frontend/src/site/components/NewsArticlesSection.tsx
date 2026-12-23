"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { FALLBACK_BLOGS, getDomainBlogs, type BlogPost } from "@/site/lib/blog";

interface NewsItem {
  id: string;
  title: string;
  description: string;
  date: string;
  slug: string;
  image: string;
  category: string;
}

const PLACEHOLDER_IMAGE =
  "https://cdn.investorsavenue.co.in/projects/signature-global-de-luxe-dxp/main/de%20duxe%20dxp%20signature%20global%20%281%29-2d46f9ae.webp";

function formatNewsDate(raw?: string): string {
  if (!raw) return "";
  const d = new Date(raw.includes("T") ? raw : `${raw}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return raw;
  return d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function blogToNewsItem(blog: BlogPost): NewsItem {
  return {
    id: String(blog.id),
    title: blog.title,
    description: blog.excerpt || "",
    date: formatNewsDate(blog.published_at || blog.created_at),
    slug: blog.slug,
    category: blog.category || "News",
    image: blog.featured_image || PLACEHOLDER_IMAGE,
  };
}

function sortNewestFirst(blogs: BlogPost[]): BlogPost[] {
  return [...blogs].sort((a, b) => {
    const ta = new Date(a.published_at || a.created_at).getTime();
    const tb = new Date(b.published_at || b.created_at).getTime();
    return tb - ta;
  });
}

const FALLBACK_NEWS: NewsItem[] = sortNewestFirst(FALLBACK_BLOGS)
  .slice(0, 5)
  .map(blogToNewsItem);

export default function NewsArticlesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [items, setItems] = useState<NewsItem[]>(FALLBACK_NEWS);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const blogs = await getDomainBlogs("signatureglobal");
        if (cancelled || !blogs.length) return;
        const mapped = sortNewestFirst(blogs).slice(0, 8).map(blogToNewsItem);
        if (mapped.length) setItems(mapped);
      } catch {
        // keep fallback
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const scrollLeft = () => {
    if (trackRef.current) {
      const scrollAmount = trackRef.current.clientWidth * 0.8;
      trackRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (trackRef.current) {
      const scrollAmount = trackRef.current.clientWidth * 0.8;
      trackRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-6 sm:py-8 lg:py-10 bg-white text-gray-900 border-t border-gray-200">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <h2
            className="text-3xl sm:text-4xl font-serif font-normal text-gray-900 tracking-tight"
            style={{ fontFamily: "var(--font-austin), var(--font-playfair), Georgia, serif" }}
          >
            Live News Update
          </h2>
          <div className="hidden sm:flex gap-2">
            <button
              type="button"
              onClick={scrollLeft}
              aria-label="Scroll news left"
              className="h-9 w-9 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white transition-colors"
            >
              ←
            </button>
            <button
              type="button"
              onClick={scrollRight}
              aria-label="Scroll news right"
              className="h-9 w-9 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-900 hover:text-white transition-colors"
            >
              →
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scrollbar-hide scroll-smooth snap-x snap-mandatory pb-3"
        >
          {items.map((item) => (
            <Link
              key={item.id}
              href={`/blog/${item.slug}`}
              className="shrink-0 w-[82%] sm:w-[calc(50%-10px)] md:w-[calc(33.333%-14px)] lg:w-[calc(25%-15px)] snap-start bg-white rounded-2xl overflow-hidden flex flex-col justify-between border border-gray-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer group hover:border-[#0e8340]/40"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  unoptimized
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 640px) 82vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />
                {item.category && (
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-[#0e8340] text-[10px] sm:text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm border border-gray-100">
                    {item.category}
                  </span>
                )}
              </div>

              <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[11px] text-gray-500 mb-2">
                    <span className="font-semibold text-[#0e8340]">Official News</span>
                    <span>•</span>
                    <time>{item.date}</time>
                  </div>

                  <h3 className="font-bold text-gray-900 text-sm sm:text-base leading-snug tracking-tight group-hover:text-[#0e8340] transition-colors line-clamp-3">
                    {item.title}
                  </h3>
                </div>

                <div className="pt-3.5 mt-3.5 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-gray-400 text-[11px]">Signature Global</span>
                  <span className="text-[#0e8340] group-hover:translate-x-1 transition-all text-xs font-bold leading-none flex items-center gap-1">
                    <span>Read Article</span>
                    <span className="text-sm">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-10 sm:mt-12 flex justify-center">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 px-8 py-2.5 rounded-full border border-gray-900 bg-white text-gray-900 hover:bg-gray-900 hover:text-white transition-all text-xs sm:text-sm font-semibold tracking-wider uppercase cursor-pointer shadow-sm"
          >
            <span>VIEW MORE ARTICLES</span>
            <span className="text-base leading-none">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
