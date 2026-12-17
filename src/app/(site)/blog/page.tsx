import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { getPosts, getCategories } from "@/lib/api";
import Reveal from "@/components/motion/Reveal";
import PostResults from "@/components/blog/PostResults";
import BlogFilterBar from "@/components/blog/BlogFilterBar";
import BlogFilteredResults from "@/components/blog/BlogFilteredResults";

export const metadata: Metadata = {
  title: "Journal",
  description: "Every story from Nexora, travel, design, culture, food and lifestyle.",
  alternates: { canonical: "/blog" },
};

// Fully static: renders every post into the HTML, then the client refines by
// ?category / ?tag / ?q. This makes the page static-exportable for Cloudflare
// Pages while keeping the content crawlable and the filter URLs shareable.
export default async function BlogPage() {
  const [posts, categories] = await Promise.all([getPosts(), getCategories()]);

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

        {/* Filter chips — client for active state, with a static crawlable fallback. */}
        <Suspense
          fallback={
            <div className="mt-8 flex flex-wrap items-center gap-2 border-y border-line py-4 sm:mt-10 sm:py-5">
              <span className="inline-flex min-h-[44px] items-center rounded-full bg-ink px-4 text-sm font-medium text-paper">
                All
              </span>
              {categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/blog?category=${c.slug}`}
                  className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-sm font-medium text-ink-soft transition-colors hover:border-clay/40 hover:text-clay"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          }
        >
          <BlogFilterBar categories={categories} />
        </Suspense>
      </header>

      {/* Results — all posts in static HTML (fallback), refined on the client. */}
      <section className="container-sojourn mt-10 sm:mt-12">
        <Suspense fallback={<PostResults posts={posts} showLead />}>
          <BlogFilteredResults allPosts={posts} />
        </Suspense>
      </section>
    </div>
  );
}
