export type BlogTable = {
  headers: string[];
  rows: string[][];
};

export type BlogChart = {
  type: "bar" | "line" | "pie";
  title: string;
  labels: string[];
  values: number[];
};

export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogReview = {
  name: string;
  rating: number;
  text: string;
  date?: string;
};

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content?: string;
  category: string;
  author: string;
  published_at?: string;
  created_at: string;
  featured_image?: string;
  tables?: BlogTable[];
  charts?: BlogChart[];
  faqs?: BlogFaq[];
  reviews?: BlogReview[];
  seo_json?: {
    target_domain?: string;
    faqs?: Array<{ question: string; answer: string }>;
    [key: string]: unknown;
  };
}

// Blogs are managed via the Workspace Admin CMS on port 8000
const BLOG_API_URL = (
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_BLOG_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:8000"
).replace(/\/+$/, "");

function formatBlog(blog: BlogPost): BlogPost {
  let image = blog.featured_image;
  if (image && image.startsWith("/")) {
    image = `${BLOG_API_URL}${image}`;
  }
  const faqs =
    Array.isArray(blog.faqs) && blog.faqs.length > 0
      ? blog.faqs
      : (blog.seo_json as { faqs?: BlogFaq[] } | undefined)?.faqs || [];

  return {
    ...blog,
    featured_image: image,
    tables: Array.isArray(blog.tables) ? blog.tables : [],
    charts: Array.isArray(blog.charts) ? blog.charts : [],
    faqs: Array.isArray(faqs) ? faqs : [],
    reviews: Array.isArray(blog.reviews) ? blog.reviews : [],
  };
}

export async function getDomainBlogs(domain = "elangroup"): Promise<BlogPost[]> {
  try {
    const res = await fetch(`${BLOG_API_URL}/api/v1/blogs/?status=published&page_size=100&domain=${encodeURIComponent(domain)}`, {
      cache: "no-store",
    });
    if (!res.ok) return [];
    const data = await res.json();
    const results: BlogPost[] = (data.results || []).map(formatBlog);
    return results.filter((blog) => {
      const target = (blog.seo_json?.target_domain || "").toLowerCase();
      if (target === domain || target === "all") return true;
      const slug = (blog.slug || "").toLowerCase();
      const title = (blog.title || "").toLowerCase();
      if (domain === "m3mindia" || domain === "m3m") {
        return slug.includes("m3m") || title.includes("m3m");
      }
      if (domain === "elan" || domain === "elangroup") {
        return slug.includes("elan") || title.includes("elan");
      }
      return false;
    });
  } catch (err) {
    console.error("Error fetching blogs for domain", domain, err);
    return [];
  }
}

export async function getBlogBySlug(slug: string, domain = "elangroup"): Promise<BlogPost | null> {
  try {
    const res = await fetch(`${BLOG_API_URL}/api/v1/blogs/?slug=${encodeURIComponent(slug)}&domain=${encodeURIComponent(domain)}`, {
      cache: "no-store",
    });
    if (!res.ok) return null;
    const data = await res.json();
    const item = data.results?.[0];
    if (!item) return null;

    if (item.id) {
      try {
        const detailRes = await fetch(`${BLOG_API_URL}/api/v1/blogs/${item.id}/?domain=${encodeURIComponent(domain)}`, {
          cache: "no-store",
        });
        if (detailRes.ok) {
          const detailData = await detailRes.json();
          return formatBlog(detailData);
        }
      } catch (e) {
        // Fallback to item
      }
    }
    return formatBlog(item);
  } catch (err) {
    console.error("Error fetching blog by slug", slug, err);
    return null;
  }
}
