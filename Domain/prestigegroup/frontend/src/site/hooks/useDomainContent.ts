"use client";

import { useEffect, useState } from "react";
import { fetchPublishedContent } from "@/site/lib/domain-theme";

type ContentBody = Record<string, unknown>;

export function useDomainContent(key: string) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState<ContentBody | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetchPublishedContent(key)
      .then((items) => {
        if (cancelled) return;
        const item = items.find((x) => x.key === key) || items[0];
        if (item) {
          setTitle(item.title || "");
          setBody(item.body && typeof item.body === "object" ? item.body : {});
        } else {
          setTitle("");
          setBody(null);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setTitle("");
          setBody(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [key]);

  return { title, body, loading };
}

export function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

export function asItems<T extends Record<string, unknown>>(
  body: ContentBody | null,
  fallback: T[],
): T[] {
  if (!body) return fallback;
  const items = body.items;
  if (Array.isArray(items) && items.length) {
    return items.filter((x): x is T => Boolean(x) && typeof x === "object");
  }
  return fallback;
}
