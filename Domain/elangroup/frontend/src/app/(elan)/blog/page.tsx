import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Header from "@/site/components/Header";
import Footer from "@/site/components/Footer";
import { getDomainBlogs } from "@/site/lib/blog";

export const metadata: Metadata = {
  title: { absolute: "Blogs & Updates | Elan Group" },
  description: "Explore the latest insights, project highlights, and commercial opportunities from Elan Group.",
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function ElanBlogPage() {
  const blogs = await getDomainBlogs("elangroup");

  return (
    <>
      <Header />
      <main className="min-h-screen bg-[#08000F] text-white pt-24 lg:pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
          <span className="text-[#C5A880] text-xs font-semibold tracking-widest uppercase">
            Elan Group Chronicles
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-medium mt-2 text-white">
            Editorial & Project Updates
          </h1>
          <p className="text-white/60 text-sm sm:text-base mt-3 max-w-2xl font-light">
            Insights into NCR&apos;s luxury retail, hospitality, and landmark residential real estate developments.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-12 text-center">
            <p className="text-white/60">No articles available currently for Elan Group.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#14061F]/60 overflow-hidden hover:border-[#C5A880]/50 transition-all duration-300"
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
                      Elan Group
                    </div>
                  )}
                  {blog.category && (
                    <span className="absolute top-4 left-4 bg-[#C5A880] text-[#1a0f02] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                      {blog.category}
                    </span>
                  )}
                </Link>

                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-white/50 mb-3">
                    <span>{blog.author || "Elan Editorial"}</span>
                    <span>•</span>
                    <span>{blog.published_at ? new Date(blog.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Recent"}</span>
                  </div>

                  <h2 className="text-lg font-serif font-medium line-clamp-2 text-white group-hover:text-[#C5A880] transition-colors">
                    <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h2>

                  <p className="text-white/70 text-sm mt-3 line-clamp-3 leading-relaxed flex-1 font-light">
                    {blog.excerpt}
                  </p>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
                    <Link
                      href={`/blog/${blog.slug}`}
                      className="text-xs font-semibold text-[#C5A880] flex items-center gap-1.5 hover:gap-2.5 transition-all"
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
        </div>
      </main>
      <Footer />
    </>
  );
}
