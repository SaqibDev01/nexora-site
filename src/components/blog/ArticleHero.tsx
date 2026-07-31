"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { Clock, Eye } from "lucide-react";
import type { Post } from "@/lib/types";
import { formatDate, pexels, displayAuthor } from "@/lib/utils";
import Avatar from "@/components/ui/Avatar";
import AnimatedText from "@/components/motion/AnimatedText";

/**
 * Full-width cinematic hero for a single article: the cover image sits at the
 * top and gently scales / drifts on scroll, with the category, title and byline
 * layered over a soft gradient. The title reveals word-by-word.
 */
export default function ArticleHero({ post }: { post: Post }) {
  const ref = useRef<HTMLElement>(null);
  // useScroll/useTransform are not covered by MotionConfig reducedMotion, and
  // this parallax runs on every article page — gate it explicitly.
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Percentage drift on an over-inset layer — a fixed 90px translate opens a
  // transparent band at the top of the cover on short (phone) hero heights.
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);
  const overlayY = useTransform(scrollYProgress, [0, 1], [0, 40]);
  const author = displayAuthor(post);
  const cat = post.categoryInfo;

  return (
    // svh keeps the height stable while the iOS toolbar collapses; the min
    // keeps it usable in phone landscape and the max stops it swallowing a
    // 1440px-tall desktop screen.
    <section
      ref={ref}
      className="relative h-[72svh] max-h-[820px] min-h-[400px] w-full overflow-hidden sm:h-[78svh] sm:min-h-[540px] short:min-h-[320px]"
    >
      <motion.div
        style={reduce ? undefined : { scale, y }}
        className="absolute inset-x-0 -inset-y-[18%]"
      >
        <Image
          src={pexels(post.coverImage, 1800)}
          alt={post.coverAlt || post.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>

      {/* gradient for text legibility (stronger mid-band so long titles stay readable on bright photos) */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/55 to-ink/15" />
      <div className="pointer-events-none absolute inset-0 grain opacity-40" aria-hidden />

      <motion.div
        style={reduce ? undefined : { y: overlayY }}
        className="container-sojourn absolute inset-x-0 bottom-0 pb-[max(2.5rem,env(safe-area-inset-bottom))] sm:pb-[max(4rem,env(safe-area-inset-bottom))]"
      >
        <div className="max-w-3xl">
          {cat && (
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Link
                href={`/blog?category=${cat.slug}`}
                className="inline-flex min-h-[36px] items-center gap-2 rounded-full bg-paper/95 px-4 text-xs font-semibold uppercase tracking-[0.18em]"
                style={{ color: cat.color }}
              >
                {cat.name}
              </Link>
            </motion.div>
          )}

          <AnimatedText
            as="h1"
            text={post.title}
            delay={0.15}
            className="mt-4 font-display text-[1.9rem] font-semibold leading-[1.06] tracking-tightest text-paper xs:text-4xl sm:mt-5 sm:text-5xl sm:leading-[1.02] lg:text-6xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px] text-paper/85 sm:mt-6 sm:gap-x-4 sm:text-sm"
          >
            <span className="flex min-w-0 items-center gap-2">
              <Avatar author={author} size={28} />
              <span className="truncate font-medium text-paper">{author.name}</span>
            </span>
            <span className="hidden h-1 w-1 rounded-full bg-paper/40 sm:block" />
            <span className="whitespace-nowrap">{formatDate(post.publishedAt)}</span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Clock className="h-3.5 w-3.5 shrink-0" /> {post.readingTime} min read
            </span>
            <span className="flex items-center gap-1 whitespace-nowrap">
              <Eye className="h-3.5 w-3.5 shrink-0" /> {post.views.toLocaleString()}
            </span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
