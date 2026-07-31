"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { apiBase, hasApi } from "@/lib/api";
import { cn } from "@/lib/utils";

type Particle = { id: number; x: number; rotate: number };

/**
 * Like button with a satisfying burst: the heart pops and a handful of little
 * hearts float up and fade on each like.
 */
export default function LikeButton({
  slug,
  initialLikes,
  size = "lg",
}: {
  slug: string;
  initialLikes: number;
  size?: "lg" | "sm";
}) {
  const [likes, setLikes] = useState(initialLikes);
  const [liked, setLiked] = useState(false);
  const [pop, setPop] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);

  async function like() {
    if (liked) return;
    setLiked(true);
    setLikes((n) => n + 1);
    setPop(true);
    setTimeout(() => setPop(false), 350);

    const burst: Particle[] = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: (i - 2.5) * 14 + (i % 2 ? 6 : -6),
      rotate: (i - 2.5) * 18,
    }));
    setParticles((p) => [...p, ...burst]);
    setTimeout(() => setParticles((p) => p.filter((x) => !burst.includes(x))), 1000);

    // The optimistic count above already updated; without a backend there is
    // nothing to persist to, so stop here rather than firing a doomed request.
    if (!hasApi()) return;

    try {
      const res = await fetch(`${apiBase()}/api/posts/${slug}/like`, { method: "POST" });
      if (res.ok) {
        const data = await res.json();
        if (typeof data.likes === "number") setLikes(data.likes);
      }
    } catch {
      /* optimistic value already shown */
    }
  }

  const big = size === "lg";

  return (
    <button
      onClick={like}
      aria-pressed={liked}
      aria-label={`Like this article (${likes} likes)`}
      className={cn(
        "group relative inline-flex items-center gap-2 rounded-full border font-medium transition-all",
        big ? "min-h-[48px] px-5 text-base" : "min-h-[40px] px-4 text-sm",
        liked
          ? "border-clay/40 bg-clay/10 text-clay"
          : "border-line text-ink hover:border-clay/40 hover:text-clay"
      )}
    >
      <span className="relative">
        <motion.span
          className="inline-block"
          animate={pop ? { scale: [1, 1.5, 1] } : {}}
          transition={{ duration: 0.35 }}
        >
          <Heart className={cn(big ? "h-5 w-5" : "h-4 w-4", liked && "fill-clay")} />
        </motion.span>

        {/* floating hearts */}
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              initial={{ opacity: 0.9, y: 0, x: 0, scale: 0.6 }}
              animate={{ opacity: 0, y: -46, x: p.x, scale: 1, rotate: p.rotate }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: "easeOut" }}
              className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 text-clay"
            >
              <Heart className="h-3.5 w-3.5 fill-clay" />
            </motion.span>
          ))}
        </AnimatePresence>
      </span>

      <span className="tabular-nums">{likes.toLocaleString()}</span>
      {big && <span className="text-ink-faint">·</span>}
      {big && <span className="text-sm text-ink-soft group-hover:text-clay">Like</span>}
    </button>
  );
}
