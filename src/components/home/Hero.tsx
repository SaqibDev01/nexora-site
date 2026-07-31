"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Post } from "@/lib/types";
import { pexels } from "@/lib/utils";
import AnimatedText from "@/components/motion/AnimatedText";
import Magnetic from "@/components/motion/Magnetic";

/**
 * The hero. Two overlapping systems of motion give it depth:
 *  1. Scroll parallax, the image and background blob drift at different
 *     speeds as you scroll away.
 *  2. Mouse parallax, floating layers (image, cards, blobs) shift slightly
 *     toward the cursor, so the composition feels three-dimensional.
 * Kept on a light "paper" background with a split editorial layout.
 */
export default function Hero({ lead }: { lead: Post }) {
  const ref = useRef<HTMLElement>(null);
  /*
   * MotionConfig reducedMotion="user" only governs DECLARATIVE animations
   * (animate / whileInView / variants). Motion values driven by useScroll,
   * useSpring and useTransform are NOT covered by it, and the CSS
   * prefers-reduced-motion block only zeroes animation/transition durations —
   * neither touches an inline transform written by Framer's rAF loop. So every
   * parallax style below is gated on this explicitly. The hooks themselves
   * still run unconditionally; only the style prop branches.
   */
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  /*
   * The drift is expressed as a PERCENTAGE of the parallax layer, not a fixed
   * pixel count. A fixed 140px translate is larger than the overscale can
   * cover once the hero art is short — which it is on a phone — and a
   * transparent band opens along the top edge of the photo as you scroll.
   * A percentage stays proportional at every viewport size, and the layer is
   * inset by -20% so there is always more image than travel.
   */
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 60]);

  // Mouse parallax
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });

  // Pointer parallax only — on touch there is no cursor to follow, and some
  // mobile browsers fire a synthetic mousemove on tap that would jolt the
  // whole composition sideways.
  const onMouseMove = (e: React.MouseEvent) => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const { innerWidth, innerHeight } = window;
    mx.set((e.clientX / innerWidth - 0.5) * 2);
    my.set((e.clientY / innerHeight - 0.5) * 2);
  };

  const layer = (depth: number) => ({
    x: useTransform(smx, (v) => v * depth),
    y: useTransform(smy, (v) => v * depth),
  });

  const imgLayer = layer(-18);
  const cardLayer = layer(26);
  const chipLayer = layer(-34);

  // svh, not vh: on iOS the URL bar collapses on scroll and a vh-based height
  // makes the whole hero resize mid-scroll.
  return (
    <section
      ref={ref}
      onMouseMove={onMouseMove}
      className="relative overflow-hidden pb-14 pt-24 sm:pb-16 sm:pt-32 lg:min-h-[92svh] lg:pb-12"
    >
      {/* Soft colour blobs — kept STATIC (animating a blur-[120px] layer every
          frame is a classic frame-drop source; the ambiance reads the same).
          Smaller + less blur on phones, where big blurred layers are the most
          expensive thing on the page for a mobile GPU. */}
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-[320px] w-[320px] rounded-full bg-clay/15 blur-[80px] sm:h-[520px] sm:w-[520px] sm:blur-[120px]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 h-[260px] w-[260px] rounded-full bg-sage/10 blur-[80px] sm:h-[440px] sm:w-[440px] sm:blur-[120px]"
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-0 grain opacity-60" aria-hidden />

      {/* min-w-0 on the text column: without it a grid column refuses to
          shrink below the intrinsic width of its longest word. */}
      <div className="container-sojourn relative grid items-center gap-10 sm:gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* ---- Left: headline ---- */}
        <motion.div
          style={reduce ? undefined : { y: textY }}
          className="relative z-10 min-w-0"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="eyebrow mb-5 sm:mb-6"
          >
            <span className="h-px w-6 bg-clay sm:w-8" /> The Sojourn Journal · Est. 2026
          </motion.p>

          <AnimatedText
            as="h1"
            text="Stories worth slowing down for."
            className="font-display text-[2.5rem] font-semibold leading-[1] tracking-tightest text-ink xs:text-[3.1rem] xs:leading-[0.98] sm:text-6xl lg:text-[4.6rem]"
            delay={0.15}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-6 max-w-md font-serif text-base leading-relaxed text-ink-soft sm:mt-7 sm:text-lg"
          >
            A modern magazine on travel, design, culture and the art of living
            well, considered writing and photography, without the noise.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 sm:mt-9"
          >
            <Magnetic>
              <Link
                href="/blog"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-sm font-medium text-paper transition-colors hover:bg-clay sm:px-7"
              >
                Read the journal
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </Magnetic>
            <Link
              href="/about"
              className="link-underline inline-flex min-h-[48px] items-center px-2 text-sm font-medium text-ink"
            >
              About Sojourn
            </Link>
          </motion.div>

          {/* Tight gaps + a smaller label on phones: at 320px the three stats
              plus their dividers otherwise run past the gutter. */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.75 }}
            className="mt-10 flex items-center gap-4 xs:gap-6 sm:mt-12 sm:gap-8"
          >
            <Stat value="14" label="Stories" />
            <span className="h-8 w-px shrink-0 bg-line" />
            <Stat value="6" label="Categories" />
            <span className="h-8 w-px shrink-0 bg-line" />
            <Stat value="3" label="Writers" />
          </motion.div>
        </motion.div>

        {/* ---- Right: layered image ---- */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            style={reduce ? undefined : imgLayer}
            className="relative"
          >
            {/* Portrait only where the art actually sits in a narrow column.
                Between 640 and 1023px it is full container width, where 4:5
                would make it a 720–1200px tall wall of photo. */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-2xl shadow-ink/10 sm:aspect-[16/10] lg:aspect-[4/5]">
              <motion.div
                style={reduce ? undefined : { y: imageY, scale: imageScale }}
                className="absolute inset-x-0 -inset-y-[20%]"
              >
                <Image
                  src={pexels(lead.coverImage, 1200)}
                  alt={lead.coverAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-ink/25 via-transparent to-transparent" />
            </div>
          </motion.div>

          {/* Floating featured-story card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            style={reduce ? undefined : cardLayer}
            className="absolute -bottom-5 left-0 w-[88%] max-w-[17rem] xs:-left-3 xs:w-[80%] sm:-bottom-6 sm:-left-8 sm:max-w-xs"
          >
            <Link
              href={`/blog/${lead.slug}`}
              className="group block rounded-2xl border border-line bg-paper-card/95 p-4 shadow-xl shadow-ink/5 backdrop-blur"
            >
              <p className="eyebrow mb-2" style={{ color: lead.categoryInfo?.color }}>
                Featured · {lead.categoryInfo?.name}
              </p>
              <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-clay sm:text-lg">
                {lead.title}
              </h3>
              <div className="mt-3 flex items-center gap-2 text-xs text-ink-faint">
                <Clock className="h-3 w-3 shrink-0" /> {lead.readingTime} min read
                <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-clay transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </Link>
          </motion.div>

          {/* Floating chip */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.75 }}
            style={reduce ? undefined : chipLayer}
            className="absolute -right-3 top-8 hidden rounded-full border border-line bg-paper-card px-4 py-2 text-xs font-medium text-ink shadow-lg sm:block"
          >
            📷 Photography-led
          </motion.div>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex short:!hidden"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-ink-faint">Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="h-8 w-px bg-ink-faint"
        />
      </motion.div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="min-w-0">
      <div className="font-display text-2xl font-semibold text-ink xs:text-3xl">{value}</div>
      <div className="text-[10px] uppercase tracking-[0.14em] text-ink-faint xs:text-xs xs:tracking-widest">
        {label}
      </div>
    </div>
  );
}
