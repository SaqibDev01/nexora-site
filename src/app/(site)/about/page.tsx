import Image from "next/image";
import type { Metadata } from "next";
import { getAuthors } from "@/lib/api";
import Reveal from "@/components/motion/Reveal";
import AnimatedText from "@/components/motion/AnimatedText";
import Avatar from "@/components/ui/Avatar";
import NewsletterCTA from "@/components/home/NewsletterCTA";
import { pexels } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description: "Nexora is a modern magazine on travel, design, culture and the art of living well.",
  alternates: { canonical: "/about" },
};

const VALUES = [
  {
    title: "Slow over fast",
    body: "We would rather publish one story worth your evening than ten worth your scroll. Depth is the whole point.",
  },
  {
    title: "Show, don't shout",
    body: "Great photography and clear writing, with none of the pop-ups, auto-play or noise that ruins the modern web.",
  },
  {
    title: "Curiosity first",
    body: "We follow what genuinely interests us, a river valley, a quiet kitchen, a well-made chair, and trust it will interest you too.",
  },
];

export default async function AboutPage() {
  const authors = await getAuthors();

  return (
    <div className="pt-24 sm:pt-32">
      {/* Intro */}
      <section className="container-sojourn">
        <p className="eyebrow mb-5 sm:mb-6">
          <span className="h-px w-6 bg-clay" /> About Nexora
        </p>
        <AnimatedText
          as="h1"
          text="A magazine for people who like to slow down."
          className="max-w-4xl font-display text-[2.25rem] font-semibold leading-[1.06] tracking-tightest text-ink xs:text-4xl sm:text-5xl sm:leading-[1.03] lg:text-[4.2rem]"
        />
        <Reveal delay={0.3}>
          <p className="mt-7 max-w-2xl font-serif text-lg leading-relaxed text-ink-soft text-pretty sm:mt-8 sm:text-xl">
            Nexora began with a simple frustration: the internet had made reading
            feel like work. We wanted somewhere calm, a place for considered
            writing and beautiful images about travel, design, culture, food and
            the small art of living well. This is that place.
          </p>
        </Reveal>
      </section>

      {/* Image band — a 21:9 crop is a 100px-tall sliver on a phone, so the
          aspect ratio widens as the viewport does. */}
      <section className="container-sojourn mt-12 sm:mt-16">
        <Reveal>
          <div className="relative aspect-[3/2] overflow-hidden rounded-2xl xs:aspect-[16/9] sm:rounded-3xl lg:aspect-[21/9]">
            <Image
              src={pexels("https://images.pexels.com/photos/2662116/pexels-photo-2662116.jpeg", 1600)}
              alt="A calm alpine lake reflecting the mountains"
              fill
              sizes="(min-width: 1280px) 1176px, 100vw"
              className="object-cover"
            />
          </div>
        </Reveal>
      </section>

      {/* Values */}
      <section className="container-sojourn mt-20 sm:mt-24">
        <Reveal>
          <h2 className="max-w-2xl font-display text-2xl font-semibold text-ink xs:text-3xl sm:text-4xl">
            What we believe.
          </h2>
        </Reveal>
        {/* 2-up at sm, 3-up only from lg: three cards with p-8 in a 768px
            container leaves ~150px of usable text per card. */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="h-full rounded-2xl border border-line bg-paper-card/60 p-6 sm:p-8">
                <div className="font-display text-4xl font-semibold text-clay/25 sm:text-5xl">
                  0{i + 1}
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink sm:text-xl">
                  {v.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{v.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="container-sojourn mt-20 sm:mt-24">
        <Reveal>
          <p className="eyebrow mb-6 sm:mb-8">
            <span className="h-px w-6 bg-clay" /> The people behind it
          </p>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
          {authors.map((a, i) => (
            <Reveal key={a.slug} delay={i * 0.1}>
              <div className="flex h-full flex-col items-start rounded-2xl border border-line p-6 sm:p-7">
                <Avatar author={a} size={56} />
                <h3 className="mt-4 font-display text-lg font-semibold text-ink sm:text-xl">
                  {a.name}
                </h3>
                <p className="text-sm text-ink-faint">{a.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{a.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <div className="mt-20 sm:mt-28">
        <NewsletterCTA />
      </div>
    </div>
  );
}
