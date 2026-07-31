import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Author } from "@/lib/types";
import Avatar from "@/components/ui/Avatar";

export default function AuthorCard({ author }: { author: Author }) {
  return (
    <div className="flex flex-col items-start gap-5 rounded-2xl border border-line bg-paper-soft/50 p-5 sm:flex-row sm:items-center sm:p-7">
      <Avatar author={author} size={56} />
      <div className="min-w-0 flex-1">
        <p className="eyebrow mb-1">Written by</p>
        <h3 className="font-display text-lg font-semibold text-ink sm:text-xl">{author.name}</h3>
        <p className="mt-1 text-sm text-ink-faint">{author.role}</p>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-soft">{author.bio}</p>
      </div>
      <Link
        href="/about"
        className="group inline-flex min-h-[44px] w-full shrink-0 items-center justify-center gap-1.5 rounded-full border border-line px-5 text-sm font-medium text-ink transition-colors hover:border-clay/40 hover:text-clay sm:w-auto"
      >
        Meet the team
        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
    </div>
  );
}
