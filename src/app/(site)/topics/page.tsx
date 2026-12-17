import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { getCategories, getPosts } from "@/lib/api";
import { pexels } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";
import AnimatedText from "@/components/motion/AnimatedText";

export const metadata: Metadata = {
  title: "Topics",
  description: "Browse Nexora by topic: travel, design, culture, technology, food and lifestyle.",
  alternates: { canonical: "/topics" },
};

export default async function TopicsPage() {
  const [categories, posts] = await Promise.all([getCategories(), getPosts()]);

  // A representative cover image for each category (its most recent story).
  const coverFor = (slug: string) =>
    posts.find((p) => p.category === slug)?.coverImage ||
    "https://images.pexels.com/photos/1738986/pexels-photo-1738986.jpeg";

  return (
    <div className="pt-24 sm:pt-32">
      <header className="container-sojourn">
        <p className="eyebrow mb-5 sm:mb-6">
          <span className="h-px w-6 bg-clay" /> Explore
        </p>
        <AnimatedText
          as="h1"
          text="Browse by topic."
          className="font-display text-[2.25rem] font-semibold leading-[1.05] tracking-tightest text-ink xs:text-4xl sm:text-5xl sm:leading-[1.02] lg:text-6xl"
        />
        <Reveal delay={0.2}>
          <p className="mt-5 max-w-xl font-serif text-base leading-relaxed text-ink-soft sm:text-lg">
            Six worlds to wander through. Pick the one that pulls at you, and start reading.
          </p>
        </Reveal>
      </header>

      <section className="container-sojourn mt-10 sm:mt-14">
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.08}>
              <Link href={`/blog?category=${c.slug}`} className="group block">
                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl sm:aspect-[4/3]">
                  <Image
                    src={pexels(coverFor(c.slug), 800)}
                    alt={c.name}
                    fill
                    sizes="(min-width: 1280px) 390px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-5">
                    <div className="min-w-0">
                      <h2 className="truncate font-display text-xl font-semibold text-paper sm:text-2xl">
                        {c.name}
                      </h2>
                      <p className="text-sm text-paper/70">
                        {c.count} {c.count === 1 ? "story" : "stories"}
                      </p>
                    </div>
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper/90 text-ink transition-transform duration-300 group-hover:rotate-45">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                </div>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{c.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
