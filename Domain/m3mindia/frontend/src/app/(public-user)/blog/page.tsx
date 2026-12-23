import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getDomainBlogs } from "@/site/lib/blog";

export const metadata: Metadata = {
  title: { absolute: "Blogs & News | M3M India" },
  description: "Stay updated with the latest news, insights, and developments across M3M India projects.",
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const blogs = await getDomainBlogs("m3mindia");

  return (
    <main className="min-h-screen bg-[#0C0612] text-white pt-24 pb-20 px-4 sm:px-6 lg:px-10 max-w-[1400px] mx-auto font-euclid">
      <div className="mb-12">
        <span className="text-[#E8C547] text-xs font-semibold tracking-widest uppercase">
          M3M Articles & Updates
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold mt-2 text-white">
          Latest Insights & Blogs
        </h1>
        <p className="text-white/60 text-sm sm:text-base mt-3 max-w-2xl">
          Discover comprehensive analysis, project guides, and luxury lifestyle trends from M3M India.
        </p>
      </div>

      {blogs.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center">
          <p className="text-white/60">No articles available currently for M3M India.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="group flex flex-col rounded-2xl border border-white/10 bg-[#160b24]/60 overflow-hidden hover:border-[#E8C547]/50 transition-all duration-300"
            >
              <Link href={`/blog/${blog.slug}`} className="block relative h-52 w-full overflow-hidden bg-white/5">
                {blog.featured_image ? (
                  <Image
                    src={blog.featured_image}
                    alt={blog.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-white/30 text-sm">
                    M3M India
                  </div>
                )}
                {blog.category && (
                  <span className="absolute top-4 left-4 bg-[#E8C547] text-[#1a1408] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    {blog.category}
                  </span>
                )}
              </Link>

              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-3 text-xs text-white/50 mb-3">
                  <span>{blog.author || "M3M India"}</span>
                  <span>•</span>
                  <span>{blog.published_at ? new Date(blog.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Recent"}</span>
                </div>

                <h2 className="text-lg font-semibold line-clamp-2 text-white group-hover:text-[#E8C547] transition-colors">
                  <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                </h2>

                <p className="text-white/70 text-sm mt-3 line-clamp-3 leading-relaxed flex-1">
                  {blog.excerpt}
                </p>

                <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="text-xs font-semibold text-[#E8C547] flex items-center gap-1.5 hover:gap-2.5 transition-all"
                  >
                    Read Full Article
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
