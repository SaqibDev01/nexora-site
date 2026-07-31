"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Send } from "lucide-react";
import { apiBase, hasApi } from "@/lib/api";
import type { Comment } from "@/lib/types";

const PALETTE = ["#B5502B", "#3F5A4C", "#35566E", "#7A5C3E", "#A8443A", "#8A6D3B"];

function colorFor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) >>> 0;
  return PALETTE[h % PALETTE.length];
}
function initialsFor(name: string) {
  return (
    name
      .trim()
      .split(/\s+/)
      .map((w) => w[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
}
function timeAgo(iso: string) {
  const s = Math.floor((Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)}m ago`;
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`;
  if (s < 604800) return `${Math.floor(s / 86400)}d ago`;
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
}

export default function Comments({ slug }: { slug: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [posting, setPosting] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // No backend deployed — show the empty state straight away instead of
    // firing a request at an origin that cannot answer.
    if (!hasApi()) {
      setLoaded(true);
      return;
    }
    fetch(`${apiBase()}/api/posts/${slug}/comments`)
      .then((r) => r.json())
      .then((data) => Array.isArray(data) && setComments(data))
      .catch(() => {})
      .finally(() => setLoaded(true));
  }, [slug]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    setPosting(true);
    try {
      const res = await fetch(`${apiBase()}/api/posts/${slug}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, text }),
      });
      const comment = await res.json();
      if (res.ok) {
        setComments((c) => [comment, ...c]);
        setText("");
      }
    } catch {
      /* ignore */
    }
    setPosting(false);
  }

  return (
    <section id="comments" className="scroll-mt-[calc(var(--header-h)+1.5rem)]">
      <div className="mb-6 flex items-center gap-3 sm:mb-8">
        <MessageCircle className="h-5 w-5 shrink-0 text-clay" />
        <h2 className="font-display text-xl font-semibold text-ink sm:text-2xl">
          {comments.length} {comments.length === 1 ? "Response" : "Responses"}
        </h2>
      </div>

      {/* Form */}
      <form onSubmit={submit} className="mb-10 rounded-2xl border border-line bg-paper-soft/50 p-4 sm:p-6">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          aria-label="Your name"
          autoComplete="name"
          maxLength={60}
          className="w-full rounded-xl border border-line bg-paper-card px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-clay/50 focus:outline-none focus:ring-2 focus:ring-clay/10"
        />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share your thoughts…"
          aria-label="Your comment"
          rows={3}
          maxLength={2000}
          className="mt-3 w-full resize-y rounded-xl border border-line bg-paper-card px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-clay/50 focus:outline-none focus:ring-2 focus:ring-clay/10"
        />
        <div className="mt-3 flex justify-stretch sm:justify-end">
          <button
            type="submit"
            disabled={posting || !name.trim() || !text.trim()}
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-6 text-sm font-medium text-paper transition-colors hover:bg-clay disabled:opacity-50 sm:w-auto"
          >
            {posting ? "Posting…" : "Post comment"}
            <Send className="h-4 w-4" />
          </button>
        </div>
      </form>

      {/* List */}
      <div className="space-y-5">
        <AnimatePresence initial={false}>
          {comments.map((c, i) => (
            <motion.div
              key={c.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, delay: loaded ? 0 : Math.min(i, 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex gap-3 sm:gap-4"
            >
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-sm font-semibold text-paper sm:h-11 sm:w-11"
                style={{ backgroundColor: colorFor(c.name) }}
              >
                {initialsFor(c.name)}
              </span>
              <div className="min-w-0 flex-1 rounded-2xl border border-line bg-paper-card px-4 py-3.5 sm:px-5 sm:py-4">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="min-w-0 break-words font-medium text-ink">{c.name}</span>
                  <span className="whitespace-nowrap text-xs text-ink-faint">{timeAgo(c.date)}</span>
                </div>
                <p className="mt-1.5 whitespace-pre-line text-[15px] leading-relaxed text-ink-soft">{c.text}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {loaded && comments.length === 0 && (
          <div className="rounded-2xl border border-dashed border-line py-12 text-center text-ink-faint">
            No responses yet. Be the first to share your thoughts.
          </div>
        )}
      </div>
    </section>
  );
}
