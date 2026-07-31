import type { Post } from "@/lib/types";
import PostCard from "./PostCard";
import Reveal from "@/components/motion/Reveal";

/** Responsive grid of article cards with a staggered reveal. */
export default function PostGrid({
  posts,
  columns = 3,
}: {
  posts: Post[];
  columns?: 2 | 3;
}) {
  const cols = columns === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return (
    <div className={`grid grid-cols-1 gap-x-6 gap-y-10 sm:gap-x-7 sm:gap-y-12 ${cols}`}>
      {posts.map((post, i) => (
        <Reveal key={post.id} delay={(i % 3) * 0.08}>
          <PostCard post={post} />
        </Reveal>
      ))}
    </div>
  );
}
