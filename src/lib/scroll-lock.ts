/**
 * Body scroll lock for full-screen overlays (the mobile menu).
 *
 * Two things make this harder than `body { overflow: hidden }`:
 *  1. iOS Safari happily rubber-band scrolls a body that is only
 *     `overflow: hidden`, so the page slides around behind the menu. The
 *     position:fixed + restore-offset technique is the one that actually holds.
 *  2. Lenis drives scrolling itself on a rAF loop, so it has to be paused —
 *     otherwise it keeps writing scroll positions while the overlay is open.
 *     SmoothScroll registers its instance here on mount.
 */

type LenisLike = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: number, options?: Record<string, unknown>) => void;
};

let lenis: LenisLike | null = null;
let locks = 0;
let savedY = 0;

export function registerLenis(instance: LenisLike | null) {
  lenis = instance;
}

export function lockScroll() {
  if (typeof document === "undefined") return;
  if (locks++ > 0) return;

  savedY = window.scrollY;
  lenis?.stop();

  // Desktop only: keep the layout from jumping when the scrollbar disappears.
  const gap = window.innerWidth - document.documentElement.clientWidth;

  const s = document.body.style;
  s.position = "fixed";
  s.top = `-${savedY}px`;
  s.left = "0";
  s.right = "0";
  s.width = "100%";
  s.overflow = "hidden";
  if (gap > 0) s.paddingRight = `${gap}px`;
}

export function unlockScroll() {
  if (typeof document === "undefined") return;
  if (locks === 0) return;
  if (--locks > 0) return;

  const s = document.body.style;
  s.position = "";
  s.top = "";
  s.left = "";
  s.right = "";
  s.width = "";
  s.overflow = "";
  s.paddingRight = "";

  window.scrollTo(0, savedY);
  lenis?.start();
  // Re-sync Lenis' internal position, which went stale while it was stopped.
  lenis?.scrollTo(savedY, { immediate: true, force: true });
}
