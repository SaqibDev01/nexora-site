import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts } from "@/lib/api";
import { pexels, addHeadingIds } from "@/lib/utils";
import { siteUrl } from "@/lib/site";
import AuthorCard from "@/components/blog/AuthorCard";
import PostCard from "@/components/blog/PostCard";
import Reveal from "@/components/motion/Reveal";
import SectionHeading from "@/components/home/SectionHeading";
import ArticleHero from "@/components/blog/ArticleHero";
import EngagementRail from "@/components/blog/EngagementRail";
import LikeButton from "@/components/blog/LikeButton";
import ShareBar from "@/components/blog/ShareBar";
import Comments from "@/components/blog/Comments";

// Pre-render every post to static HTML at build time (required for `output: export`).
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return { title: "Story not found" };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      images: [{ url: pexels(post.coverImage, 1200) }],
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = (await getPosts({ category: post.category, exclude: post.slug, limit: 3 })).slice(0, 3);
  const html = addHeadingIds(post.content);
  const cat = post.categoryInfo;

  return (
    <article className="pb-20">
      {/* Structured data — Article (SEO / rich results) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: pexels(post.coverImage, 1200),
            datePublished: post.publishedAt,
            dateModified: post.publishedAt,
            author: {
              "@type": "Person",
              name: post.authorInfo?.name || post.authorName || "Nexora",
            },
            publisher: { "@type": "Organization", name: "Nexora" },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": `${siteUrl()}/blog/${post.slug}`,
            },
            articleSection: post.categoryInfo?.name || post.category,
            keywords: (post.tags || []).join(", "),
          }),
        }}
      />
      {/* Cinematic cover image at the top */}
      <ArticleHero post={post} />

      <div className="container-sojourn mt-8 sm:mt-14">
        <Link
          href="/blog"
          className="group mb-6 inline-flex min-h-[44px] items-center gap-2 text-sm text-ink-soft transition-colors hover:text-ink sm:mb-8"
        >
          <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" />
          Back to journal
        </Link>

        {/* Content left · engagement rail right. minmax(0,1fr) lets the prose
            column shrink; a bare 1fr would refuse to go below its content's
            intrinsic width and push the rail off-screen. */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-10 xl:grid-cols-[minmax(0,1fr)_320px] xl:gap-16">
          <div className="min-w-0">
            <p className="mb-7 max-w-[44rem] font-serif text-lg leading-relaxed text-ink-soft text-pretty sm:mb-8 sm:text-xl">
              {post.excerpt}
            </p>

            <div
              className="prose-sojourn max-w-[44rem]"
              dangerouslySetInnerHTML={{ __html: html }}
            />

            {/* Tags */}
            <div className="mt-10 flex flex-wrap gap-2 border-t border-line pt-8 sm:mt-12">
              {post.tags.map((t) => (
                <Link
                  key={t}
                  href={`/blog?tag=${encodeURIComponent(t)}`}
                  className="inline-flex min-h-[36px] max-w-full items-center truncate rounded-full border border-line px-3 text-xs text-ink-soft transition-colors hover:border-clay/40 hover:text-clay"
                >
                  #{t}
                </Link>
              ))}
            </div>

            {/* Mobile engagement (rail is desktop-only) */}
            <div className="mt-8 flex flex-wrap items-center gap-4 lg:hidden">
              <LikeButton slug={post.slug} initialLikes={post.likes} size="lg" />
              <ShareBar title={post.title} slug={post.slug} />
            </div>

            {/* Author */}
            {post.authorInfo && (
              <div className="mt-12">
                <AuthorCard author={post.authorInfo} />
              </div>
            )}
          </div>

          {/* Sticky engagement rail (desktop) */}
          <aside className="hidden lg:block">
            <EngagementRail slug={post.slug} title={post.title} initialLikes={post.likes} />
          </aside>
        </div>

        {/* Comments */}
        <div className="mt-14 max-w-3xl border-t border-line pt-12 sm:mt-16 sm:pt-14">
          <Comments slug={post.slug} />
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="container-sojourn mt-16 sm:mt-24">
          <SectionHeading
            eyebrow="Keep reading"
            title={cat ? `More in ${cat.name}` : "More stories"}
            href={cat ? `/blog?category=${cat.slug}` : "/blog"}
          />
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
