import Link from "next/link";
import type { Category } from "@/lib/types";
import NewsletterForm from "@/components/ui/NewsletterForm";

/**
 * Footer links keep a full 44px tap target right up to `xl` — 1024x768 iPad
 * landscape is a touch device, so reverting to the compact desktop treatment at
 * `lg` would hand tablets 32px targets. Compact sizing starts at 1280px.
 */
const LIST = "text-sm text-ink-soft xl:space-y-1";
const LINK =
  "link-underline flex min-h-[44px] items-center after:bottom-3 hover:text-ink xl:inline-block xl:min-h-0 xl:py-1.5 xl:after:bottom-1.5";

export default function Footer({ categories }: { categories: Category[] }) {
  const year = 2026;
  return (
    <footer className="mt-20 border-t border-line bg-paper-soft/60 sm:mt-24">
      <div className="container-sojourn py-12 pb-[max(3rem,env(safe-area-inset-bottom))] sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand + newsletter */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="-my-1.5 flex w-fit items-baseline gap-1 py-1.5">
              <span className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                Nexora
              </span>
              <span className="h-1.5 w-1.5 translate-y-[-4px] rounded-full bg-clay" />
            </Link>
            <p className="mt-4 max-w-sm font-serif text-base leading-relaxed text-ink-soft sm:text-lg">
              A modern lifestyle magazine — travel, wellness, food, design, and the art of
              living well.
            </p>
            <div className="mt-6 max-w-sm">
              <NewsletterForm compact />
            </div>
          </div>

          {/* Explore */}
          <div>
            <p className="eyebrow mb-4 sm:mb-5">Explore</p>
            <ul className={LIST}>
              <li><Link href="/" className={LINK}>Home</Link></li>
              <li><Link href="/blog" className={LINK}>Journal</Link></li>
              <li><Link href="/topics" className={LINK}>Topics</Link></li>
              <li><Link href="/about" className={LINK}>About</Link></li>
              <li><Link href="/contact" className={LINK}>Contact</Link></li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <p className="eyebrow mb-4 sm:mb-5">Categories</p>
            <ul className={LIST}>
              {categories.slice(0, 6).map((c) => (
                <li key={c.slug}>
                  <Link href={`/blog?category=${c.slug}`} className={LINK}>
                    {c.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <p className="eyebrow mb-4 sm:mb-5">Legal</p>
            <ul className={LIST}>
              <li><Link href="/privacy" className={LINK}>Privacy Policy</Link></li>
              <li><Link href="/terms" className={LINK}>Terms of Service</Link></li>
              <li><Link href="/disclaimer" className={LINK}>Disclaimer</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-line pt-8 text-sm text-ink-faint sm:mt-14 sm:flex-row sm:items-center sm:gap-4">
          <p>© {year} Nexora. All rights reserved.</p>
          <p>
            Photography from{" "}
            <a
              href="https://www.pexels.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-line underline-offset-4 hover:text-ink"
            >
              Pexels
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
