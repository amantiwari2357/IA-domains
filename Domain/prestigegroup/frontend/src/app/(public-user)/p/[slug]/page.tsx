import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  fetchPublishedContent,
  fetchPublishedTheme,
} from "@/site/lib/domain-theme";
import { SITE_URL } from "@/site/api/env";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const [theme, items] = await Promise.all([
    fetchPublishedTheme(),
    fetchPublishedContent(slug),
  ]);
  const item = items[0];
  if (!item) {
    return { title: "Page not found" };
  }
  const body = item.body || {};
  const title =
    (typeof body.title === "string" && body.title) ||
    item.title ||
    theme.meta.title;
  const description =
    (typeof body.description === "string" && body.description) ||
    theme.meta.description;
  const canonical = `${SITE_URL || ""}/p/${slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { title, description, url: canonical },
  };
}

export default async function CmsPage({ params }: Props) {
  const { slug } = await params;
  const [theme, items] = await Promise.all([
    fetchPublishedTheme(),
    fetchPublishedContent(slug),
  ]);
  const enabled = (theme.pages || []).some(
    (p) => p.slug === slug && p.enabled !== false,
  );
  const item = items[0];
  if (!item || (!enabled && (theme.pages || []).length > 0)) {
    notFound();
  }
  const body = item.body || {};
  const html =
    typeof body.html === "string"
      ? body.html
      : typeof body.content === "string"
        ? body.content
        : "";
  const title =
    (typeof body.title === "string" && body.title) || item.title || slug;

  return (
    <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-10 max-w-3xl mx-auto">
      <h1
        className="text-3xl sm:text-4xl font-medium mb-6"
        style={{ color: "var(--domain-accent)" }}
      >
        {title}
      </h1>
      {html ? (
        <div
          className="prose prose-invert max-w-none text-white/80 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: html }}
        />
      ) : (
        <p className="text-white/60 text-sm">
          {typeof body.description === "string"
            ? body.description
            : "Content coming soon."}
        </p>
      )}
    </main>
  );
}
