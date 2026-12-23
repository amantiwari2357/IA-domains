import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { getBlogBySlug, getDomainBlogs } from "@/site/lib/blog";
import BlogSidebarEnquiry from "@/site/components/blog/BlogSidebarEnquiry";
import BlogTableOfContents, { type TocItem } from "@/site/components/blog/BlogTableOfContents";
import BlogAdBanner from "@/site/components/blog/BlogAdBanner";
import RelatedBlogs from "@/site/components/blog/RelatedBlogs";
import ComparisonTable from "@/site/components/blog/ComparisonTable";
import BlogCharts from "@/site/components/blog/BlogCharts";
import BlogFaqSection from "@/site/components/blog/BlogFaqSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Blog Not Found | M3M India" };
  return {
    title: { absolute: `${blog.title} | M3M India` },
    description: blog.excerpt,
    alternates: { canonical: `/blog/${slug}` },
  };
}

function extractTocAndInjectIds(html: string): { toc: TocItem[]; htmlWithIds: string } {
  const toc: TocItem[] = [];
  let index = 0;

  const htmlWithIds = html.replace(/<(h[23])([^>]*)>(.*?)<\/\1>/gi, (match, tag, attrs, text) => {
    const cleanText = text.replace(/<[^>]+>/g, "").trim();
    if (!cleanText) return match;

    const baseSlug = cleanText
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    const id = `${baseSlug || "section"}-${index++}`;
    const level = tag.toLowerCase() === "h2" ? 2 : 3;
    toc.push({ id, text: cleanText, level });

    if (attrs.includes("id=")) {
      return match;
    }
    return `<${tag}${attrs} id="${id}">${text}</${tag}>`;
  });

  return { toc, htmlWithIds };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const redirectTarget = blog.redirect_url || (blog.seo_json as { redirect_url?: string } | undefined)?.redirect_url;
  if (redirectTarget && typeof redirectTarget === "string" && redirectTarget.trim()) {
    redirect(redirectTarget.trim());
  }

  const allBlogs = await getDomainBlogs("m3mindia");
  const relatedBlogs = allBlogs
    .filter((b) => b.slug !== slug)
    .slice(0, 3);

  const rawContent = blog.content || "<p>Detailed editorial insights coming soon.</p>";
  const { toc, htmlWithIds } = extractTocAndInjectIds(rawContent);

  return (
    <div className="min-h-screen bg-[#0C0612] text-white pt-24 pb-20 font-euclid">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-xs text-white/50">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-[#E8C547] transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-white/80 truncate max-w-xs">{blog.title}</span>
        </div>

        {/* Main Grid: Content + Fixed Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Main Article (8 cols) */}
          <article className="lg:col-span-8 min-w-0">
            <div className="space-y-4">
              {blog.category && (
                <span className="bg-[#E8C547]/20 border border-[#E8C547]/40 text-[#E8C547] text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider inline-block">
                  {blog.category}
                </span>
              )}
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
                {blog.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-white/50 pt-2 border-b border-white/10 pb-6">
                <span>By {blog.author || "M3M India"}</span>
                <span>•</span>
                <span>
                  {blog.published_at
                    ? new Date(blog.published_at).toLocaleDateString("en-IN", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : "Recent"}
                </span>
              </div>
            </div>

            {blog.featured_image && (
              <div className="relative aspect-[16/9] w-full my-8 rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <Image
                  src={blog.featured_image}
                  alt={blog.title}
                  fill
                  className="object-cover"
                  priority
                  unoptimized
                />
              </div>
            )}

            {blog.excerpt && (
              <div className="text-base sm:text-lg text-white/90 italic border-l-4 border-[#E8C547] bg-white/[0.02] p-4 rounded-r-xl my-6 leading-relaxed">
                {blog.excerpt}
              </div>
            )}

            {/* In-content Table of Contents for Mobile or Quick Navigation */}
            {toc.length > 0 && (
              <div className="my-8 block lg:hidden">
                <BlogTableOfContents items={toc} />
              </div>
            )}

            {/* Structured Comparison Tables if present */}
            {blog.tables && blog.tables.length > 0 && (
              <div className="my-8 space-y-4">
                {blog.tables.map((table, tIdx) => (
                  <ComparisonTable
                    key={`m3m-table-${tIdx}`}
                    table={table}
                    title={tIdx === 0 ? "Project Specification & Comparison" : undefined}
                  />
                ))}
              </div>
            )}

            {/* Blog Content with anchor IDs and styled tables */}
            <div
              className="blog-article-body overflow-x-auto max-w-none text-white/80 leading-relaxed mt-8 space-y-4"
              dangerouslySetInnerHTML={{ __html: htmlWithIds }}
            />

            {/* Interactive Charts (Bar, Line, Pie) */}
            {blog.charts && blog.charts.length > 0 && (
              <BlogCharts charts={blog.charts} />
            )}

            {/* Frequently Asked Questions */}
            {blog.faqs && blog.faqs.length > 0 && (
              <BlogFaqSection faqs={blog.faqs} />
            )}

            {/* Bottom Actions */}
            <div className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/blog"
                className="text-xs font-semibold text-[#E8C547] hover:underline flex items-center gap-1.5"
              >
                <span>←</span> Back to All Blogs
              </Link>
              <Link
                href="/projects"
                className="px-6 py-2.5 bg-gradient-to-r from-[#E8C547] to-[#d4af37] text-[#160B24] rounded-full text-xs font-bold uppercase tracking-wider hover:brightness-105 transition-all shadow-md"
              >
                Explore M3M Projects
              </Link>
            </div>

            {/* Related Blogs */}
            <RelatedBlogs blogs={relatedBlogs} />
          </article>

          {/* Sticky Sidebar (4 cols) */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-28 lg:self-start">
            {/* Table of Contents for desktop */}
            {toc.length > 0 && (
              <div className="hidden lg:block">
                <BlogTableOfContents items={toc} />
              </div>
            )}

            {/* Fixed Sidebar Enquiry Form */}
            <BlogSidebarEnquiry blogTitle={blog.title} blogSlug={slug} />

            {/* Ad / Promotion Banner */}
            <BlogAdBanner />
          </aside>
        </div>
      </div>
    </div>
  );
}
