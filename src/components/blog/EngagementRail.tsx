"use client";

import { useEffect, useState } from "react";
import { MessageCircle, ArrowDown } from "lucide-react";
import { apiBase, hasApi } from "@/lib/api";
import LikeButton from "./LikeButton";
import ShareBar from "./ShareBar";

/**
 * Sticky engagement panel shown on the right of an article: like, share, and a
 * jump-to-comments link with a live count.
 */
export default function EngagementRail({
  slug,
  title,
  initialLikes,
}: {
  slug: string;
  title: string;
  initialLikes: number;
}) {
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    if (!hasApi()) return;
    fetch(`${apiBase()}/api/posts/${slug}/comments`)
      .then((r) => r.json())
      .then((d) => Array.isArray(d) && setCount(d.length))
      .catch(() => {});
  }, [slug]);

  return (
    // Offset from the real header height, and capped so the panel scrolls
    // inside itself rather than running off a short (landscape) viewport.
    <div className="sticky top-[calc(var(--header-h)+2rem)] max-h-[calc(100svh-var(--header-h)-4rem)] space-y-6 overflow-y-auto overscroll-contain rounded-2xl border border-line bg-paper-card p-5 xl:p-6">
      <div>
        <p className="eyebrow mb-3">Enjoying this?</p>
        <LikeButton slug={slug} initialLikes={initialLikes} size="lg" />
      </div>

      <div className="border-t border-line pt-5">
        <p className="eyebrow mb-3">Share it</p>
        <ShareBar title={title} slug={slug} />
      </div>

      <div className="border-t border-line pt-5">
        <a
          href="#comments"
          className="group flex min-h-[48px] items-center justify-between gap-2 rounded-xl border border-line px-4 py-3 text-sm font-medium text-ink transition-colors hover:border-clay/40 hover:text-clay"
        >
          <span className="flex min-w-0 items-center gap-2">
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span className="truncate">
              {count === null ? "Comments" : `${count} ${count === 1 ? "response" : "responses"}`}
            </span>
          </span>
          <ArrowDown className="h-4 w-4 shrink-0 transition-transform group-hover:translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
