import type { ReactNode } from "react";
import Reveal from "@/components/motion/Reveal";

/**
 * Shared layout for the legal pages (Privacy, Terms, Disclaimer). Keeps the
 * typography and spacing consistent; child <h2>/<p>/<ul>/<a> are styled via
 * arbitrary variants so each page only has to supply plain content.
 */
export default function LegalPage({
  eyebrow,
  title,
  updated,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className="pt-24 sm:pt-32">
      <article className="container-sojourn max-w-3xl">
        <Reveal>
          <p className="eyebrow mb-5 sm:mb-6">
            <span className="h-px w-6 bg-clay" /> {eyebrow}
          </p>
          <h1 className="font-display text-[2.25rem] font-semibold leading-[1.06] tracking-tightest text-ink xs:text-4xl sm:text-5xl sm:leading-[1.03] text-balance">
            {title}
          </h1>
          <p className="mt-4 text-sm text-ink-faint">Last updated: {updated}</p>
        </Reveal>

        <div
          className="mt-10 text-[15px] leading-relaxed text-ink-soft sm:mt-12 sm:text-base
            [&>p]:mt-4 [&>p:first-child]:mt-0
            [&>h2]:mt-10 [&>h2]:font-display [&>h2]:text-xl [&>h2]:font-semibold [&>h2]:text-ink [&>h2]:sm:text-2xl
            [&>ul]:mt-4 [&>ul]:list-disc [&>ul]:space-y-2 [&>ul]:pl-6
            [&_a]:text-clay [&_a]:underline [&_a]:underline-offset-2
            [&_strong]:font-semibold [&_strong]:text-ink"
        >
          {children}
        </div>
      </article>
    </div>
  );
}
