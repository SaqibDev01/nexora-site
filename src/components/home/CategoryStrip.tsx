import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Category } from "@/lib/types";
import Reveal from "@/components/motion/Reveal";

/** A vertical list of oversized category links with a hover wash of colour. */
export default function CategoryStrip({ categories }: { categories: Category[] }) {
  return (
    <div className="border-t border-line">
      {categories.map((c, i) => (
        <Reveal key={c.slug} delay={i * 0.05}>
          <Link
            href={`/blog?category=${c.slug}`}
            className="group relative flex items-center justify-between gap-3 border-b border-line py-5 transition-colors sm:py-6"
          >
            {/* hover colour wash */}
            <span
              className="pointer-events-none absolute inset-0 origin-left scale-x-0 opacity-0 transition-all duration-500 group-hover:scale-x-100 group-hover:opacity-[0.06]"
              style={{ backgroundColor: c.color }}
              aria-hidden
            />
            {/* Number + name must be free to shrink, otherwise a long category
                name pushes the count and arrow past the gutter at 320px. */}
            <div className="relative flex min-w-0 items-baseline gap-3 sm:gap-5">
              <span className="w-5 shrink-0 font-sans text-xs text-ink-faint sm:w-8 sm:text-sm">
                0{i + 1}
              </span>
              <span
                className="min-w-0 truncate font-display text-2xl font-semibold text-ink transition-all duration-300 group-hover:translate-x-2 xs:text-3xl sm:text-4xl lg:text-5xl"
                style={{ ["--hover" as string]: c.color }}
              >
                {c.name}
              </span>
            </div>
            <div className="relative flex shrink-0 items-center gap-3 sm:gap-6">
              <span className="hidden max-w-xs text-right text-sm text-ink-soft lg:block">
                {c.description}
              </span>
              <span className="text-sm text-ink-faint">{c.count}</span>
              <ArrowUpRight className="h-5 w-5 text-ink-faint transition-all duration-300 group-hover:rotate-45 group-hover:text-clay sm:h-6 sm:w-6" />
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
