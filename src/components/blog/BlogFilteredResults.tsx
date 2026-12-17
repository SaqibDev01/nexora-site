"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import PostResults from "@/components/blog/PostResults";
import type { Post } from "@/lib/types";

/**
 * Client-side filtering for the journal. The server renders every post into the
 * static HTML (see the Suspense fallback in blog/page.tsx); once hydrated this
 * refines the visible list from the ?category / ?tag / ?q URL params. That keeps
 * the page fully static-exportable while preserving shareable filter URLs.
 */
export default function BlogFilteredResults({ allPosts }: { allPosts: Post[] }) {
  const sp = useSearchParams();
  const category = sp.get("category") || undefined;
  const tag = sp.get("tag") || undefined;
  const q = sp.get("q") || undefined;

  const posts = useMemo(() => {
    let list = allPosts;
    if (category) list = list.filter((p) => p.category === category);
    if (tag)
      list = list.filter((p) =>
        (p.tags || []).map((t) => t.toLowerCase()).includes(tag.toLowerCase())
      );
    if (q) {
      const n = q.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(n) ||
          p.excerpt.toLowerCase().includes(n) ||
          (p.tags || []).some((t) => t.toLowerCase().includes(n)) ||
          p.content.toLowerCase().includes(n)
      );
    }
    return list;
  }, [allPosts, category, tag, q]);

  const hasFilter = Boolean(category || tag || q);
  return <PostResults posts={posts} showLead={!hasFilter} />;
}
