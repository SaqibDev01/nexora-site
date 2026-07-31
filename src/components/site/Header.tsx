"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import { lockScroll, unlockScroll } from "@/lib/scroll-lock";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Journal", href: "/blog" },
  { label: "Topics", href: "/topics" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ categories }: { categories: Category[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock the page behind the overlay, and close on Escape.
  useEffect(() => {
    if (!open) return;

    lockScroll();
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    // The menu is mobile-only; if the viewport grows past `md` while it is
    // open the menu itself disappears — without this the page would stay
    // scroll-locked with nothing on screen to unlock it.
    const desktop = window.matchMedia("(min-width: 768px)");
    const onBreakpoint = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onBreakpoint);
      unlockScroll();
      openerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-all duration-500",
          scrolled
            ? "border-b border-line bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        )}
      >
        <div className="container-sojourn flex h-[60px] items-center justify-between gap-3 sm:h-[68px]">
          {/* Logo */}
          <Link
            href="/"
            className="group -my-2 flex shrink-0 items-baseline gap-1 py-2"
            aria-label="Sojourn home"
          >
            <span className="font-display text-xl font-semibold tracking-tightest text-ink sm:text-2xl">
              Sojourn
            </span>
            <span className="h-1.5 w-1.5 translate-y-[-2px] rounded-full bg-clay transition-transform duration-300 group-hover:scale-150" />
          </Link>

          {/* Desktop nav — tighter at the md breakpoint so five items + the
              CTA still fit on a 768px tablet without colliding. */}
          <nav className="hidden items-center gap-6 md:flex lg:gap-9">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  // This nav is visible on touch tablets (768–1024px), not just
                  // on mouse-driven desktops. py-3 gives the 44px height;
                  // `tap-target` widens the hit box to 44px via ::before for
                  // the short labels ("Home", "About") without touching layout
                  // or the ::after hover underline.
                  "link-underline tap-target py-3 text-sm font-medium tracking-wide text-ink/80 transition-colors after:bottom-3 hover:text-ink",
                  pathname === item.href && "text-ink after:w-full"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/contact"
              className="hidden min-h-[44px] items-center rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-clay md:inline-flex lg:px-5"
            >
              Subscribe
            </Link>
            <button
              ref={openerRef}
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ink/80 transition-colors hover:bg-paper-soft hover:text-ink md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            /* h-dvh (not h-screen) so the iOS toolbar can't push the bottom of
               the menu off-screen, and overflow-y-auto so the whole thing stays
               reachable on short landscape viewports. */
            className="fixed inset-0 z-[70] h-dvh overflow-y-auto overscroll-contain bg-paper pt-[env(safe-area-inset-top)] md:hidden"
          >
            <div className="container-sojourn flex h-[60px] items-center justify-between sm:h-[68px]">
              <span className="font-display text-xl font-semibold text-ink sm:text-2xl">
                Sojourn
              </span>
              <button
                ref={closeRef}
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-paper-soft"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="container-sojourn mt-4 flex flex-col gap-1 sm:mt-6">
              {NAV.map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1 }}
                >
                  <Link
                    href={item.href}
                    className="block border-b border-line py-3.5 font-display text-2xl font-medium text-ink xs:text-3xl short:py-2.5 short:text-xl"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="container-sojourn mt-8 safe-bottom">
              <p className="eyebrow mb-4">Categories</p>
              <div className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.slug}
                    href={`/blog?category=${c.slug}`}
                    className="inline-flex min-h-[44px] items-center rounded-full border border-line px-4 text-sm text-ink/80"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/contact"
                className="mt-6 flex min-h-[48px] w-full items-center justify-center rounded-full bg-ink px-6 text-sm font-medium text-paper"
              >
                Subscribe
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
