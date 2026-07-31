import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[80svh] items-center justify-center px-5 py-16">
      <div className="text-center">
        <p className="eyebrow justify-center">Error 404</p>
        <h1 className="mt-4 font-display text-[22vw] font-semibold leading-none tracking-tightest text-ink sm:text-[12rem]">
          404
        </h1>
        <p className="mx-auto mt-4 max-w-md font-serif text-lg text-ink-soft sm:text-xl">
          This page wandered off somewhere. Let&apos;s get you back to the good stories.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-clay"
          >
            <ArrowLeft className="h-4 w-4" /> Back home
          </Link>
          <Link
            href="/blog"
            className="link-underline inline-flex min-h-[48px] items-center px-2 text-sm font-medium text-ink after:bottom-3"
          >
            Browse the journal
          </Link>
        </div>
      </div>
    </div>
  );
}
