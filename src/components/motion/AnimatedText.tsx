"use client";

import { motion } from "framer-motion";

/**
 * Word-by-word masked reveal, each word rises out of an invisible line,
 * staggered. This is the signature headline animation on the reference
 * sites; here it's rebuilt from scratch with Framer Motion.
 */
export default function AnimatedText({
  text,
  className,
  delay = 0,
  as = "h1",
  stagger = 0.045,
}: {
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "p" | "span";
  stagger?: number;
}) {
  const words = text.split(" ");
  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
        hidden: {},
      }}
      aria-label={text}
      data-animated-text
    >
      {words.map((word, i) => (
        /*
         * The mask clips VERTICALLY ONLY.
         *
         * `overflow: hidden` was shaving ink off the glyphs in both axes:
         * horizontally because `tracking-tightest` (-0.045em) makes a word's
         * advance width narrower than its own ink, and vertically because
         * every consumer sets leading below 1 (leading-[0.98] and friends),
         * so the line box is shorter than the descenders. `inset(0 -100%)`
         * keeps the top/bottom mask that the reveal needs and removes the
         * horizontal clip entirely; the padding (cancelled by an equal
         * negative margin, so layout is unchanged) supplies the vertical room.
         *
         * max-w-full + overflow-wrap:anywhere matter at 280-360px: a word in
         * an inline-block cannot break, so without them a long title word is
         * silently clipped by the mask instead of wrapping.
         */
        <span
          key={i}
          className="inline-block max-w-full align-bottom pb-[0.2em] pt-[0.14em] -mb-[0.2em] -mt-[0.14em] [clip-path:inset(0_-100%)] [overflow-wrap:anywhere]"
          aria-hidden
        >
          <motion.span
            className="inline-block"
            variants={{
              // Must clear the mask's extra bottom padding, or a sliver of the
              // glyph tops stays visible in the "hidden" state.
              hidden: { y: "135%" },
              visible: { y: 0 },
            }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
