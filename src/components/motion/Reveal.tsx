"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 22 },
  down: { y: -22 },
  left: { x: 22 },
  right: { x: -22 },
  none: {},
};

/**
 * Fade + slide an element into view as it enters the viewport.
 * Used everywhere to give the page that "content arrives" cadence.
 */
export default function Reveal({
  children,
  delay = 0,
  direction = "up",
  className,
  once = true,
  /*
   * `amount` is a fraction of the ELEMENT, not the viewport: with 0.3, a block
   * taller than ~3x the viewport can never satisfy the threshold and would sit
   * at opacity 0 forever. That is a real risk on a landscape phone (~390px
   * tall), so this is deliberately low.
   */
  amount = 0.12,
}: {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  className?: string;
  once?: boolean;
  amount?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...offset[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      // The negative bottom margin starts the reveal just before the element
      // reaches the fold, so fast thumb-scrolling never outruns it.
      viewport={{ once, amount, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
