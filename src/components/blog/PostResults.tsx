import Link from "next/link";
import PostCard from "@/components/blog/PostCard";
import PostGrid from "@/components/blog/PostGrid";
import Reveal from "@/components/motion/Reveal";
import type { Post } from "@/lib/types";

/**
 * Presentational list of posts: a large "lead" card followed by the grid, or an
 * empty state. Pure (no hooks) so it can render on the server for the static
 * fallback AND inside the client filter component.
 */
export default function PostResults({
  posts,
  showLead,
}: {
  posts: Post[];
  showLead: boolean;
}) {
  if (posts.length === 0) {
    return (
      <div className="rounded-2xl border border-line bg-paper-soft/50 px-5 py-16 text-center sm:py-24">
        <p className="font-display text-xl text-ink sm:text-2xl">Nothing here yet.</p>
        <p className="mt-2 text-ink-soft">Try another category or clear your filters.</p>
        <Link
          href="/blog"
          className="mt-6 inline-flex min-h-[48px] items-center rounded-full bg-ink px-6 text-sm font-medium text-paper hover:bg-clay"
        >
          View all stories
        </Link>
      </div>
    );
  }

  const lead = showLead ? posts[0] : null;
  const rest = lead ? posts.slice(1) : posts;

  return (
    <>
      {lead && (
        <Reveal>
          <div className="mb-12 sm:mb-14">
            <PostCard post={lead} size="large" priority />
          </div>
        </Reveal>
      )}
      <PostGrid posts={rest} />
    </>
  );
}
