import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound, redirect } from "next/navigation";
import { getBlogBySlug, getDomainBlogs } from "@/site/lib/blog";
import { siteContact } from "@/site/lib/site-contact";
import EnquiryForm from "@/site/components/EnquiryForm";
import {
  ReadingProgressBar,
  ShareButtons,
  FloatingShareDock,
  TableOfContents,
} from "@/site/components/blog/BlogArticleEnhancements";
import ComparisonTable from "@/site/components/blog/ComparisonTable";
import BlogCharts from "@/site/components/blog/BlogCharts";
import BlogFaqSection from "@/site/components/blog/BlogFaqSection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) return { title: "Article Not Found | Signature Global" };
  return {
    title: { absolute: `${blog.meta_title || blog.title} | Signature Global Journal` },
    description: blog.meta_description || blog.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: blog.meta_title || blog.title,
      description: blog.meta_description || blog.excerpt,
      type: "article",
      images: blog.featured_image ? [{ url: blog.featured_image }] : [],
    },
  };
}

export const dynamic = "force-dynamic";

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  // Handle redirect if configured
  const redirectTarget =
    blog.redirect_url ||
    (blog.seo_json as { redirect_url?: string } | undefined)?.redirect_url;
  if (redirectTarget && typeof redirectTarget === "string" && redirectTarget.trim()) {
    redirect(redirectTarget.trim());
  }

  // Fetch related blogs from Signature Global
  const allBlogs = await getDomainBlogs("signatureglobal");
  const relatedBlogs = allBlogs.filter((b) => b.slug !== slug).slice(0, 3);
  const sidebarRelated = allBlogs.filter((b) => b.slug !== slug).slice(0, 4);

  const formattedDate = blog.published_at
    ? new Date(blog.published_at).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Recent";

  // Calculate reading time
  const plainText = (blog.content || "").replace(/<[^>]+>/g, " ");
  const wordCount = plainText.trim().split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  // WhatsApp click-to-chat URL
  const whatsappUrl = `https://wa.me/${siteContact.whatsappNumber || "918059912000"}?text=${encodeURIComponent(
    `Hello, I read the article "${blog.title}". I would like more information and verified details.`
  )}`;

  // JSON-LD structured data for article SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.excerpt || blog.meta_description,
    image: blog.featured_image ? [blog.featured_image] : [],
    datePublished: blog.published_at || new Date().toISOString(),
    author: {
      "@type": "Organization",
      name: blog.author || "Signature Global Research Desk",
    },
    publisher: {
      "@type": "Organization",
      name: "Signature Global",
      logo: {
        "@type": "ImageObject",
        url: "https://cdn.investorsavenue.co.in/projects/signature-global/main/sg-logo-main.svg",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.signatureglobal.properties/blog/${slug}`,
    },
  };

  return (
    <>
      {/* Top Floating Reading Progress Bar */}
      <ReadingProgressBar />

      {/* Floating Side Share Dock for Desktop */}
      <FloatingShareDock title={blog.title} />

      {/* Structured Data for Google Search */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="min-h-screen bg-[#fafbfc] text-gray-900 pt-24 sm:pt-28 pb-20 select-none">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb Navigation */}
          <nav className="mb-6 flex items-center gap-2 text-xs text-gray-500 overflow-x-auto whitespace-nowrap pb-1">
            <Link href="/" className="hover:text-[#0e8340] transition-colors flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              <span>Home</span>
            </Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#0e8340] transition-colors">
              Journal &amp; Insights
            </Link>
            <span>/</span>
            <span className="text-gray-900 font-medium truncate max-w-sm sm:max-w-md">
              {blog.title}
            </span>
          </nav>

          {/* Article Header Card */}
          <header className="bg-white rounded-2xl sm:rounded-3xl border border-gray-200/90 shadow-sm p-6 sm:p-8 lg:p-10 mb-8">
            <div className="flex flex-wrap items-center gap-2 mb-3.5">
              {blog.category && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0e8340]/10 text-[#0e8340] text-xs font-bold uppercase tracking-wider border border-[#0e8340]/25">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0e8340] animate-pulse" />
                  {blog.category}
                </span>
              )}
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                Verified Market Report
              </span>
              <span className="text-xs text-gray-500 bg-gray-100 px-3 py-1 rounded-full font-medium">
                ⏱ {readingTime} min read
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-gray-900 leading-[1.22] tracking-tight mb-5 font-sans">
              {blog.title}
            </h1>

            {/* Author, Date, Read Time & Social Sharing */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-3 text-xs sm:text-sm text-gray-600">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0e2617] to-[#0e8340] text-white flex items-center justify-center font-bold text-xs shadow-sm shrink-0">
                  SG
                </div>
                <div>
                  <div className="font-bold text-gray-900 leading-tight">
                    {blog.author || "Signature Global Editorial Desk"}
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-2 mt-0.5">
                    <time dateTime={blog.published_at || undefined}>{formattedDate}</time>
                    <span>•</span>
                    <span>Gurugram Real Estate Advisory</span>
                  </div>
                </div>
              </div>

              {/* Share Buttons */}
              <ShareButtons title={blog.title} />
            </div>
          </header>

          {/* Featured Cover Image */}
          {blog.featured_image && (
            <figure className="mb-8">
              <div className="relative w-full h-[240px] sm:h-[340px] lg:h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-sm border border-gray-200 bg-gray-100">
                <Image
                  src={blog.featured_image}
                  alt={blog.title}
                  fill
                  unoptimized
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 text-white/90 text-xs sm:text-sm font-medium flex items-center justify-between pointer-events-none">
                  <span>Official Project Architectural Preview</span>
                  <span className="hidden sm:inline bg-black/40 backdrop-blur px-2.5 py-0.5 rounded text-[11px]">
                    Signature Global Research
                  </span>
                </div>
              </div>
            </figure>
          )}

          {/* Main Grid: Article Content (8 cols) + Sticky Sidebar (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Article Prose Content */}
            <article className="lg:col-span-8 min-w-0 bg-white rounded-2xl sm:rounded-3xl border border-gray-200/90 shadow-sm p-6 sm:p-8 lg:p-10">
              {/* Excerpt Lead Paragraph */}
              {blog.excerpt && (
                <div className="text-base sm:text-lg text-gray-800 font-medium leading-relaxed mb-8 p-5 sm:p-6 bg-[#f4f8f4] rounded-2xl border-l-4 border-[#0e8340] shadow-2xs">
                  <p>{blog.excerpt}</p>
                </div>
              )}

              {/* Mobile Table of Contents */}
              <div className="lg:hidden mb-8">
                <TableOfContents />
              </div>

              {/* Structured Comparison Tables (if present in blog model) */}
              {blog.tables && blog.tables.length > 0 && (
                <div className="mb-8 space-y-4">
                  {blog.tables.map((table, tIdx) => (
                    <ComparisonTable
                      key={`top-table-${tIdx}`}
                      table={table}
                      title={tIdx === 0 ? "Key Project & Market Comparison" : undefined}
                    />
                  ))}
                </div>
              )}

              {/* Rich HTML Content with Enhanced Typography & Tables */}
              <div
                className="blog-article-body overflow-x-auto max-w-none text-gray-800 leading-relaxed text-sm sm:text-base"
                dangerouslySetInnerHTML={{
                  __html: blog.content || "<p>Detailed editorial content coming soon.</p>",
                }}
              />

              {/* Interactive Charts (Bar, Line, Pie) */}
              {blog.charts && blog.charts.length > 0 && (
                <BlogCharts charts={blog.charts} />
              )}

              {/* Frequently Asked Questions */}
              {blog.faqs && blog.faqs.length > 0 && (
                <BlogFaqSection faqs={blog.faqs} />
              )}

              {/* Author & Editorial Trust Box */}
              <div className="mt-12 p-6 rounded-2xl bg-[#fafbfa] border border-gray-200 flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-[#0e2617] text-white flex items-center justify-center font-bold text-lg shrink-0 shadow">
                  SG
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-sm sm:text-base text-gray-900">
                      Signature Global Research &amp; Editorial Desk
                    </h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 bg-[#0e8340]/10 text-[#0e8340] rounded-full">
                      Verified
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                    Our team provides official project announcements, Haryana RERA regulatory tracking, and infrastructural analyses across Gurugram, Dwarka Expressway, and NCR growth corridors.
                  </p>
                </div>
              </div>

              {/* Share & Tags Bottom Strip */}
              <div className="mt-8 pt-6 border-t border-gray-200 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                    Topic:
                  </span>
                  <span className="text-xs font-semibold px-3 py-1 bg-gray-100 text-gray-800 rounded-full">
                    {blog.category || "Real Estate"}
                  </span>
                </div>

                <ShareButtons title={blog.title} />
              </div>
            </article>

            {/* Sticky Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* Desktop Table of Contents Widget */}
              <div className="hidden lg:block">
                <TableOfContents />
              </div>

              {/* Direct Developer Callback Form Card */}
              <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-[#0e8340] tracking-wider uppercase">
                    Developer Advisory
                  </span>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-amber-400" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-1">
                  Connect With Property Advisor
                </h3>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">
                  Get certified price sheets, verified layouts &amp; priority site visit appointments.
                </p>

                <EnquiryForm compact propertyName={blog.title} />

                {/* Direct WhatsApp Action */}
                <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-3 bg-[#25D366]/10 hover:bg-[#25D366] text-[#128C7E] hover:text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-2 border border-[#25D366]/30 cursor-pointer"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.539 1.791.78 2.791.78h.001c3.181 0 5.767-2.586 5.767-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.486-.481-4.945-1.314l-5.055 1.378 1.401-4.93c-.927-1.508-1.401-3.26-1.401-5.134 0-5.514 4.486-10 10-10s10 4.486 10 10z" />
                    </svg>
                    <span>Instant Chat on WhatsApp</span>
                  </a>

                  {siteContact.phone && (
                    <a
                      href={`tel:${siteContact.phone}`}
                      className="w-full py-2 px-3 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-2 border border-gray-200"
                    >
                      <svg className="w-3.5 h-3.5 text-[#0e8340]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>Call Hotline: +91 {siteContact.phone}</span>
                    </a>
                  )}
                </div>
              </div>

              {/* Sidebar Related Articles (like Investors Avenue) */}
              {sidebarRelated.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3.5 pb-2 border-b border-gray-100 flex items-center justify-between">
                    <span>Related Articles</span>
                    <span className="text-[#0e8340] font-normal text-[11px]">Latest</span>
                  </h4>
                  <div className="space-y-3.5">
                    {sidebarRelated.map((rel) => (
                      <Link
                        key={rel.id || rel.slug}
                        href={`/blog/${rel.slug}`}
                        className="flex gap-3 group items-start"
                      >
                        {rel.featured_image ? (
                          <div className="relative w-16 h-14 shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-100">
                            <Image
                              src={rel.featured_image}
                              alt={rel.title}
                              fill
                              unoptimized
                              className="object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                        ) : (
                          <div className="w-16 h-14 shrink-0 rounded-lg bg-[#0e8340]/10 flex items-center justify-center text-[10px] font-bold text-[#0e8340]">
                            SG
                          </div>
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-gray-900 group-hover:text-[#0e8340] line-clamp-2 leading-snug transition-colors">
                            {rel.title}
                          </p>
                          <p className="mt-1 text-[10px] text-gray-400">
                            {rel.published_at ? new Date(rel.published_at).toLocaleDateString("en-IN", { month: "short", day: "numeric", year: "numeric" }) : "Recent"}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Popular Investment Corridors */}
              <div className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
                <h4 className="text-xs font-bold uppercase tracking-wider text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0e8340]" />
                  Explore Investment Corridors
                </h4>
                <ul className="space-y-2 text-xs">
                  <li>
                    <Link
                      href="/projects?search=Farukhnagar"
                      className="block p-2 rounded-xl hover:bg-[#f6faf7] transition-colors border border-gray-100 hover:border-[#0e8340]/30"
                    >
                      <span className="font-bold text-gray-900 block">
                        Gurugram West / Farukhnagar
                      </span>
                      <span className="text-gray-500 text-[11px]">
                        Luxury Farmhouses &amp; Gated Villa Estates
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/projects?search=Dwarka+Expressway"
                      className="block p-2 rounded-xl hover:bg-[#f6faf7] transition-colors border border-gray-100 hover:border-[#0e8340]/30"
                    >
                      <span className="font-bold text-gray-900 block">
                        Dwarka Expressway (DXP)
                      </span>
                      <span className="text-gray-500 text-[11px]">
                        High-Rise Luxury Residential &amp; SCOs
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/projects?search=SPR"
                      className="block p-2 rounded-xl hover:bg-[#f6faf7] transition-colors border border-gray-100 hover:border-[#0e8340]/30"
                    >
                      <span className="font-bold text-gray-900 block">
                        Southern Peripheral Road (SPR)
                      </span>
                      <span className="text-gray-500 text-[11px]">
                        Sector 71 Prime Mixed-Use Developments
                      </span>
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/projects?search=Sohna"
                      className="block p-2 rounded-xl hover:bg-[#f6faf7] transition-colors border border-gray-100 hover:border-[#0e8340]/30"
                    >
                      <span className="font-bold text-gray-900 block">
                        South of Gurugram (Sohna)
                      </span>
                      <span className="text-gray-500 text-[11px]">
                        Hillside Vistas &amp; Independent Floors
                      </span>
                    </Link>
                  </li>
                </ul>
              </div>
            </aside>
          </div>

          {/* Bottom Pre-Footer Conversion Banner */}
          <div className="mt-16 bg-gradient-to-r from-[#0e2617] via-[#11381f] to-[#0e2617] rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden shadow-xl">
            <div className="absolute top-0 right-1/4 w-[400px] h-[200px] bg-[#0e8340]/25 blur-[90px] rounded-full pointer-events-none" />
            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
              <div className="text-center lg:text-left">
                <span className="text-xs font-bold tracking-widest uppercase text-[#acd58c] block mb-1">
                  Private Site Visits &amp; Priority Allotment
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Schedule Your Guided Tour of Signature Global Projects
                </h3>
                <p className="text-white/70 text-xs sm:text-sm mt-2 max-w-xl">
                  Connect directly with our senior project advisors for tailored payment plans, verified unit availability, and VIP site tours.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-full bg-[#25D366] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#20ba5a] transition-all shadow-md flex items-center gap-2 cursor-pointer"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.539 1.791.78 2.791.78h.001c3.181 0 5.767-2.586 5.767-5.766 0-3.18-2.586-5.766-5.768-5.766zm9.969 5.766c0 5.514-4.486 10-10 10-1.802 0-3.486-.481-4.945-1.314l-5.055 1.378 1.401-4.93c-.927-1.508-1.401-3.26-1.401-5.134 0-5.514 4.486-10 10-10s10 4.486 10 10z" />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>
                <Link
                  href="/projects"
                  className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider transition-all border border-white/20"
                >
                  View All Projects
                </Link>
              </div>
            </div>
          </div>

          {/* Related Articles Section */}
          {relatedBlogs.length > 0 && (
            <section className="mt-16 pt-12 border-t border-gray-200">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-[11px] font-bold text-[#0e8340] uppercase tracking-wider block mb-1">
                    Editorial Insights
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Related Articles &amp; News
                  </h2>
                </div>
                <Link
                  href="/blog"
                  className="text-xs font-bold text-[#0e8340] hover:text-[#0e2617] transition-colors flex items-center gap-1"
                >
                  <span>View all articles</span>
                  <span>→</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedBlogs.map((rel) => (
                  <article
                    key={rel.id || rel.slug}
                    className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                  >
                    <Link
                      href={`/blog/${rel.slug}`}
                      className="relative aspect-[16/10] w-full block overflow-hidden bg-gray-100"
                    >
                      {rel.featured_image ? (
                        <Image
                          src={rel.featured_image}
                          alt={rel.title}
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      ) : (
                        <div className="flex items-center justify-center h-full text-xs text-gray-400">
                          Signature Global
                        </div>
                      )}
                    </Link>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] font-bold uppercase text-[#0e8340] tracking-wider block mb-1.5">
                          {rel.category || "Insight"}
                        </span>
                        <h3 className="font-bold text-sm text-gray-900 group-hover:text-[#0e8340] transition-colors line-clamp-2 leading-snug">
                          <Link href={`/blog/${rel.slug}`}>{rel.title}</Link>
                        </h3>
                      </div>

                      <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-[11px] text-gray-500">
                        <span>{rel.published_at || "Recent"}</span>
                        <Link
                          href={`/blog/${rel.slug}`}
                          className="font-bold text-[#0e8340] group-hover:translate-x-0.5 transition-transform"
                        >
                          Read Article →
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}