import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/motion/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  href,
  linkLabel = "View all",
}: {
  eyebrow: string;
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <Reveal>
      <div className="mb-8 flex items-end justify-between gap-4 sm:mb-10 sm:gap-6">
        <div className="min-w-0">
          <p className="eyebrow mb-3">
            <span className="h-px w-6 bg-clay" />
            {eyebrow}
          </p>
          <h2 className="max-w-2xl font-display text-2xl font-semibold leading-tight text-ink xs:text-3xl sm:text-4xl text-balance">
            {title}
          </h2>
        </div>
        {href && (
          <Link
            href={href}
            /* Was hidden below sm, which quietly removed the only "see
               everything" affordance on phones. Now it's an icon-sized tap
               target there and the full label from sm up. */
            className="group flex h-11 w-11 shrink-0 items-center justify-center gap-1.5 rounded-full border border-line text-sm font-medium text-ink sm:w-auto sm:border-0 sm:px-1"
            aria-label={linkLabel}
          >
            <span className="link-underline hidden sm:inline">{linkLabel}</span>
            <ArrowUpRight className="h-4 w-4 text-clay transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        )}
      </div>
    </Reveal>
  );
}
