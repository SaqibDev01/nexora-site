"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";
import type { Category } from "@/lib/types";

/**
 * Category chips + active-filter indicator for the journal. Reads the current
 * ?category / ?tag / ?q from the URL to highlight the active chip. Rendered
 * inside a Suspense boundary (blog/page.tsx) whose static fallback lists the
 * same category links, so crawlers still see them.
 */
export default function BlogFilterBar({ categories }: { categories: Category[] }) {
  const sp = useSearchParams();
  const activeCat = sp.get("category") || undefined;
  const tag = sp.get("tag") || undefined;
  const q = sp.get("q") || undefined;

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-line py-4 sm:mt-10 sm:py-5">
        <FilterChip href="/blog" active={!activeCat}>
          All
        </FilterChip>
        {categories.map((c) => (
          <FilterChip key={c.slug} href={`/blog?category=${c.slug}`} active={activeCat === c.slug}>
            {c.name}
          </FilterChip>
        ))}
      </div>

      {(tag || q) && (
        <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-soft">
          <span className="min-w-0 break-words">
            {tag ? "Tagged" : "Search"}:{" "}
            <span className="font-medium text-ink">{tag || q}</span>
          </span>
          <Link
            href="/blog"
            className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-line px-3 text-xs hover:border-clay/40 hover:text-clay"
          >
            Clear <X className="h-3 w-3" />
          </Link>
        </div>
      )}
    </>
  );
}

function FilterChip({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-[44px] items-center rounded-full px-4 text-sm font-medium transition-colors",
        active
          ? "bg-ink text-paper"
          : "border border-line text-ink-soft hover:border-clay/40 hover:text-clay"
      )}
    >
      {children}
    </Link>
  );
}
