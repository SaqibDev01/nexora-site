import { getPosts, getCategories } from "@/lib/api";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import SectionHeading from "@/components/home/SectionHeading";
import CategoryStrip from "@/components/home/CategoryStrip";
import NewsletterCTA from "@/components/home/NewsletterCTA";
import PostGrid from "@/components/blog/PostGrid";
import PostCard from "@/components/blog/PostCard";
import Reveal from "@/components/motion/Reveal";
import type { Metadata } from "next";

// Canonical → the custom domain, so the temporary *.pages.dev URL never competes in search.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  const [featured, latest, categories] = await Promise.all([
    getPosts({ featured: true }),
    getPosts({ limit: 7 }),
    getCategories(),
  ]);

  const lead = featured[0] || latest[0];
  const secondaryFeatured = featured.filter((p) => p.slug !== lead.slug).slice(0, 3);
  const latestPosts = latest.filter((p) => p.slug !== lead.slug).slice(0, 6);

  return (
    <>
      <Hero lead={lead} />

      <Marquee />

      {/* ---- Featured / Editor's picks ---- */}
      {secondaryFeatured.length > 0 && (
        <section className="container-sojourn pt-16 sm:pt-24 lg:pt-28">
          <SectionHeading
            eyebrow="Editor's picks"
            title="The stories we can't stop thinking about."
            href="/blog"
          />
          <div className="grid gap-8 sm:gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <Reveal>
              <PostCard post={secondaryFeatured[0]} size="large" priority />
            </Reveal>
            <div className="flex flex-col gap-8">
              {secondaryFeatured.slice(1, 3).map((post, i) => (
                <Reveal key={post.id} delay={0.1 + i * 0.1}>
                  <PostCard post={post} size="row" />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---- Latest ---- */}
      <section className="container-sojourn pt-20 sm:pt-28 lg:pt-32">
        <SectionHeading
          eyebrow="Fresh off the press"
          title="Latest from the journal."
          href="/blog"
        />
        <PostGrid posts={latestPosts} />
      </section>

      {/* ---- Categories ---- */}
      <section className="container-sojourn pt-20 sm:pt-28 lg:pt-32">
        <SectionHeading eyebrow="Find your corner" title="Browse by category." />
        <CategoryStrip categories={categories} />
      </section>

      {/* ---- Newsletter ---- */}
      <div className="pt-20 sm:pt-28 lg:pt-32">
        <NewsletterCTA />
      </div>
    </>
  );
}
