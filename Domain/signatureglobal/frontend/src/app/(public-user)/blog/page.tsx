import type { Metadata } from "next";
import { getDomainBlogs } from "@/site/lib/blog";
import BlogListClient from "@/site/components/blog/BlogListClient";
import EnquiryForm from "@/site/components/EnquiryForm";

export const metadata: Metadata = {
  title: { absolute: "Blogs, Insights & News | Signature Global" },
  description:
    "Explore latest real estate news, investment trends, green architecture breakthroughs, and flagship project guides from Signature Global.",
  alternates: { canonical: "/blog" },
};

export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const blogs = await getDomainBlogs("signatureglobal");

  return (
    <main className="min-h-screen bg-[#fafbfa] text-gray-900">
      {/* Hero Header with Soft Green to White Gradient + Side Enquiry Form */}
      <section className="relative pt-28 sm:pt-32 pb-14 sm:pb-16 bg-gradient-to-b from-[#e7f4ea] via-[#f3f9f5] to-[#fafbfa] border-b border-gray-200/80 overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute -top-24 right-1/4 w-[500px] h-[300px] bg-[#3d9647]/10 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Headlines & Editorial Highlights */}
            <div className="lg:col-span-7">
             

              <h1
                className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-[#111827] leading-tight"
                style={{ fontFamily: "var(--font-RobotoRegular, sans-serif)" }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-TerminaDemi, inherit)",
                    fontWeight: 700,
                    color: "#0e8340",
                    display: "block",
                  }}
                  className="text-2xl sm:text-3xl lg:text-4xl mb-1.5"
                >
                  JOURNAL &amp; INSIGHTS
                </span>
                Real Estate Trends &amp; Project Guides
              </h1>

              <p className="text-gray-600 text-sm sm:text-base mt-4 max-w-2xl leading-relaxed">
                Stay ahead with official market intelligence, infrastructure milestones, Dwarka Expressway growth corridors, and certified green living insights across Gurugram and Delhi-NCR.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mt-6 pt-6 border-t border-gray-200/70">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 border border-gray-200 rounded-full shadow-sm text-xs font-semibold text-gray-700">
                  <svg className="w-3.5 h-3.5 text-[#0e8340]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Verified Market Data
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 border border-gray-200 rounded-full shadow-sm text-xs font-semibold text-gray-700">
                  <svg className="w-3.5 h-3.5 text-[#0e8340]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Dwarka Expressway &amp; SPR
                </div>

                <div className="flex items-center gap-2 px-3 py-1.5 bg-white/90 border border-gray-200 rounded-full shadow-sm text-xs font-semibold text-gray-700">
                  <svg className="w-3.5 h-3.5 text-[#0e8340]" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  Certified Green Homes
                </div>
              </div>
            </div>

            {/* Right Column: Enquiry Form Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 sm:p-7 shadow-lg border border-gray-200/90 max-w-md w-full lg:ml-auto">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-bold text-[#0e8340] uppercase tracking-wider">
                    Free Consultation
                  </span>
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <svg key={i} className="w-3.5 h-3.5 fill-amber-400" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 leading-snug">
                  Talk to a Property Expert
                </h3>
              

                <EnquiryForm compact propertyName="Signature Global Journal" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content: Filter and Blogs Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
        <BlogListClient initialBlogs={blogs} />
      </section>
    </main>
  );
}
