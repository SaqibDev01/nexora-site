"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { MotionConfig } from "framer-motion";
import { registerLenis } from "@/lib/scroll-lock";

/**
 * Wraps the app in Lenis smooth scrolling, the "weighted", inertial scroll
 * feel you see on award-winning agency sites (like the references the client
 * loved). Automatically disabled when the user prefers reduced motion.
 *
 * On touch devices Lenis is intentionally left in native mode (`syncTouch`
 * off, which is the default): hijacking touch scrolling on a phone fights the
 * OS momentum curve, breaks pull-to-refresh and makes the page feel laggy.
 * Phones already scroll smoothly — the effect is a desktop-pointer nicety.
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    // Coarse pointer = touch. Let the platform own scrolling there.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    if (reduceQuery.matches || coarse) return;

    const lenis = new Lenis({
      duration: 0.8, // snappier than the default heavy inertia
      easing: (t) => 1 - Math.pow(1 - t, 3), // quick ease-out
      smoothWheel: true,
      wheelMultiplier: 1.1,
      touchMultiplier: 1.8,
    });

    registerLenis(lenis);

    let rafId: number;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      registerLenis(null);
      lenis.destroy();
    };
  }, []);

  // reducedMotion="user" covers DECLARATIVE animations only — animate,
  // whileInView and variants. It does NOT cover motion values: useSpring and
  // useTransform never read it, and the CSS prefers-reduced-motion block only
  // zeroes animation/transition durations, which does nothing to an inline
  // transform written by Framer's rAF loop. Any component driving a motion
  // value must call useReducedMotion() itself (Hero, ArticleHero and Magnetic
  // all do). Lenis is already gated above.
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
