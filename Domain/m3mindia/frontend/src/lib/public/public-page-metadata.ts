import type { Metadata } from "next";
import AppInfo from "@/utils/web-meta";

function titleCaseWord(word: string): string {
  if (!word) return "";
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

export function humanizeSlug(value: string): string {
  const normalized = decodeURIComponent(value || "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return "";
  return normalized
    .split(" ")
    .map(titleCaseWord)
    .join(" ");
}

type PageMetadataOptions = {
  canonicalPath?: string;
  socialDescription?: string;
  absoluteTitle?: boolean;
};

export function pageMetadata(
  title: string,
  description?: string,
  options?: PageMetadataOptions,
): Metadata {
  const socialText = options?.socialDescription ?? description;
  const canonicalUrl = options?.canonicalPath
    ? `${AppInfo.mainUrl}${options.canonicalPath}`
    : undefined;

  return {
    title: options?.absoluteTitle ? { absolute: title } : title,
    description,
    alternates: canonicalUrl ? { canonical: canonicalUrl } : undefined,
    openGraph: {
      title,
      description: socialText,
      url: canonicalUrl,
      images: [{ url: AppInfo.image }],
    },
    twitter: {
      title,
      description: socialText,
      images: [{ url: AppInfo.image }],
    },
  };
}
