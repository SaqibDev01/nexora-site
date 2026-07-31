import Link from "next/link";
import type { Metadata } from "next";
import { X } from "lucide-react";
import { getPosts, getCategories } from "@/lib/api";
import PostCard from "@/components/blog/PostCard";
import PostGrid from "@/components/blog/PostGrid";
import Reveal from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description: "Every story from Sojourn, travel, design, culture, food and lifestyle.",
};

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string; tag?: string; q?: string }>;
}) {
  const sp = await searchParams;
  const [posts, categories] = await Promise.all([
    getPosts({ category: sp.category, tag: sp.tag, q: sp.q }),
    getCategories(),
  ]);

  const activeCat = sp.category;
  const lead = !activeCat && !sp.tag && !sp.q ? posts[0] : null;
  const rest = lead ? posts.slice(1) : posts;

  return (
    <div className="pt-24 sm:pt-32">
      {/* Header */}
      <header className="container-sojourn">
        <Reveal>
          <p className="eyebrow mb-4">
            <span className="h-px w-6 bg-clay" /> The Journal
          </p>
          <h1 className="max-w-3xl font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tightest text-ink xs:text-4xl sm:text-5xl lg:text-6xl text-balance">
            Every story, in one place.
          </h1>
          <p className="mt-5 max-w-xl font-serif text-base leading-relaxed text-ink-soft sm:text-lg">
            {posts.length} {posts.length === 1 ? "story" : "stories"} on travel, design,
            culture, food and the art of living well.
          </p>
        </Reveal>

        {/* Filter bar — wraps instead of scrolling so no category can end up
            hidden off-screen on a phone. */}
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

        {(sp.tag || sp.q) && (
          <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-soft">
            <span className="min-w-0 break-words">
              {sp.tag ? "Tagged" : "Search"}:{" "}
              <span className="font-medium text-ink">{sp.tag || sp.q}</span>
            </span>
            <Link
              href="/blog"
              className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-line px-3 text-xs hover:border-clay/40 hover:text-clay"
            >
              Clear <X className="h-3 w-3" />
            </Link>
          </div>
        )}
      </header>

      {/* Results */}
      <section className="container-sojourn mt-10 sm:mt-12">
        {posts.length === 0 ? (
          <div className="rounded-2xl border border-line bg-paper-soft/50 px-5 py-16 text-center sm:py-24">
            <p className="font-display text-xl text-ink sm:text-2xl">Nothing here yet.</p>
            <p className="mt-2 text-ink-soft">Try another category or clear your filters.</p>
            <Link
              href="/blog"
              className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-ink px-6 text-sm font-medium text-paper hover:bg-clay"
            >
              View all stories
            </Link>
          </div>
        ) : (
          <>
            {lead && (
              <Reveal>
                <div className="mb-12 sm:mb-14">
                  <PostCard post={lead} size="large" priority />
                </div>
              </Reveal>
            )}
            <PostGrid posts={rest} />
          </>
        )}
      </section>
    </div>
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
        // min-h-11 = 44px, the minimum comfortable touch target.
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
