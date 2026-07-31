"use client";

import { useEffect, useState } from "react";
import { Link2, Twitter, Facebook, Check } from "lucide-react";

export default function ShareBar({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  // Resolve the real URL only after mount to avoid an SSR/client hydration mismatch.
  const [url, setUrl] = useState(`/blog/${slug}`);

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  }

  const twitter = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    title
  )}&url=${encodeURIComponent(url)}`;
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;

  // 44x44 is the minimum comfortable touch target on a phone.
  const btn =
    "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink-soft transition-colors hover:border-clay/40 hover:text-clay";

  return (
    <div className="flex items-center gap-2">
      <a href={twitter} target="_blank" rel="noopener noreferrer" className={btn} aria-label="Share on Twitter">
        <Twitter className="h-4 w-4" />
      </a>
      <a href={facebook} target="_blank" rel="noopener noreferrer" className={btn} aria-label="Share on Facebook">
        <Facebook className="h-4 w-4" />
      </a>
      <button onClick={copy} className={btn} aria-label="Copy link">
        {copied ? <Check className="h-4 w-4 text-clay" /> : <Link2 className="h-4 w-4" />}
      </button>
    </div>
  );
}
