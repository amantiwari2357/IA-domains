"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { BlogPost } from "@/site/lib/blog";

interface BlogListClientProps {
  initialBlogs: BlogPost[];
}

export default function BlogListClient({ initialBlogs }: BlogListClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Extract all categories
  const categories = [
    "All",
    ...Array.from(
      new Set(
        initialBlogs
          .map((b) => b.category?.trim())
          .filter((c): c is string => Boolean(c))
      )
    ),
  ];

  // Filter blogs
  const filteredBlogs = initialBlogs.filter((blog) => {
    const matchesCategory =
      selectedCategory === "All" ||
      blog.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesSearch =
      !searchQuery.trim() ||
      blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      blog.excerpt?.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div>
      {/* Search and Category Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-6 border-b border-gray-200">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0e2617] text-white shadow-sm"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles..."
            className="w-full pl-9 pr-4 py-2 bg-white border border-gray-200 rounded-full text-xs text-gray-800 placeholder:text-gray-400 focus:outline-none focus:border-[#15803d] focus:ring-1 focus:ring-[#15803d] transition-colors"
          />
          <svg
            className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </div>

      {/* Blogs Grid */}
      {filteredBlogs.length === 0 ? (
        <div className="rounded-2xl border border-gray-200 bg-gray-50/50 p-12 text-center my-8">
          <div className="w-12 h-12 rounded-full bg-gray-100 text-gray-400 flex items-center justify-center mx-auto mb-3 text-lg">
            📰
          </div>
          <h3 className="text-base font-bold text-gray-800 mb-1">
            No Articles Found
          </h3>
          <p className="text-xs text-gray-500 max-w-sm mx-auto">
            {searchQuery
              ? `No articles match "${searchQuery}". Try a different keyword.`
              : "No published articles available in this category currently."}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredBlogs.map((blog) => (
            <article
              key={blog.id}
              className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#15803d]/40 transition-all duration-300 hover:-translate-y-1"
            >
              {/* Blog Image */}
              <Link
                href={`/blog/${blog.slug}`}
                className="block relative aspect-[16/10] w-full overflow-hidden bg-gray-100"
              >
                {blog.featured_image ? (
                  <Image
                    src={blog.featured_image}
                    alt={blog.title}
                    fill
                    unoptimized
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-400 text-xs font-semibold bg-gray-50">
                    Signature Global
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />

                {blog.category && (
                  <span className="absolute top-3.5 left-3.5 bg-white/95 backdrop-blur-md text-[#15803d] text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm border border-gray-100">
                    {blog.category}
                  </span>
                )}
              </Link>

              {/* Blog Body */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  {/* Meta: Author & Date */}
                  <div className="flex items-center gap-2 text-[11px] text-gray-500 mb-3">
                    <span className="font-medium text-gray-700">
                      {blog.author || "Signature Global"}
                    </span>
                    <span>•</span>
                    <time>
                      {blog.published_at
                        ? new Date(blog.published_at).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })
                        : "Recent"}
                    </time>
                  </div>

                  {/* Title */}
                  <h2 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-[#15803d] transition-colors leading-snug line-clamp-2">
                    <Link href={`/blog/${blog.slug}`}>{blog.title}</Link>
                  </h2>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-xs sm:text-sm mt-2.5 line-clamp-3 leading-relaxed">
                    {blog.excerpt}
                  </p>
                </div>

                {/* Read Link */}
                <div className="mt-6 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="text-xs font-bold text-[#15803d] group-hover:text-[#0e2617] inline-flex items-center gap-1.5 transition-colors"
                  >
                    <span>Read Article</span>
                    <span className="text-sm font-bold group-hover:translate-x-1 transition-transform">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
