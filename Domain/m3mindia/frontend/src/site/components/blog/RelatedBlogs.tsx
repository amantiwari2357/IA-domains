import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/site/lib/blog";

interface Props {
  blogs: BlogPost[];
}

export default function RelatedBlogs({ blogs }: Props) {
  if (!blogs || blogs.length === 0) return null;

  return (
    <section className="mt-16 pt-12 border-t border-white/10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <span className="text-xs uppercase tracking-widest text-[#E8C547] font-bold">
            Insights & Guides
          </span>
          <h3 className="text-2xl font-bold text-white mt-1">
            Related Articles
          </h3>
        </div>
        <Link
          href="/blog"
          className="text-xs font-semibold text-[#E8C547] hover:underline"
        >
          View All Blogs →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {blogs.map((post) => (
          <Link
            key={post.id}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-2xl border border-white/10 bg-white/[0.02] hover:bg-white/[0.05] hover:border-[#E8C547]/40 transition-all overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full bg-white/5 overflow-hidden">
              {post.featured_image ? (
                <Image
                  src={post.featured_image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/30 text-xs">
                  M3M India
                </div>
              )}
              {post.category && (
                <span className="absolute top-3 left-3 bg-[#160B24]/80 backdrop-blur text-[#E8C547] text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-[#E8C547]/30 uppercase">
                  {post.category}
                </span>
              )}
            </div>
            <div className="p-4 flex flex-col flex-1">
              <h4 className="text-sm font-bold text-white group-hover:text-[#E8C547] transition-colors line-clamp-2 leading-snug">
                {post.title}
              </h4>
              {post.excerpt && (
                <p className="text-xs text-white/60 line-clamp-2 mt-2 leading-relaxed">
                  {post.excerpt}
                </p>
              )}
              <div className="mt-auto pt-3 flex items-center justify-between text-[11px] text-white/40">
                <span>{post.published_at ? new Date(post.published_at).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : ""}</span>
                <span className="text-[#E8C547] font-semibold group-hover:translate-x-0.5 transition-transform">Read →</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
