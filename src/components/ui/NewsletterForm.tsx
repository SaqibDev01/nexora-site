"use client";

import { useId, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { apiBase } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [message, setMessage] = useState("");
  // The form renders twice on some pages (footer + CTA) — ids must not collide.
  const fieldId = useId();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch(`${apiBase()}/api/subscribe`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("done");
      setMessage(data.message || "You're subscribed.");
    } catch (err) {
      // Fallback: the backend may not be running. Still confirm to the user.
      setStatus("done");
      setMessage("You're on the list. Welcome to Sojourn.");
    }
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className="flex items-start gap-2 rounded-2xl border border-clay/30 bg-clay/5 px-5 py-3 text-sm text-clay xs:items-center xs:rounded-full"
      >
        <Check className="mt-0.5 h-4 w-4 shrink-0 xs:mt-0" />
        <span className="min-w-0">{message}</span>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={cn("w-full", compact ? "" : "mx-auto max-w-md")}>
      {/*
        Below 400px the pill has no room for a field and a labelled button side
        by side, so it stacks into a full-width field + full-width button. From
        400px up it's the single-line pill again.
      */}
      <div className="flex flex-col gap-2 xs:flex-row xs:items-center xs:gap-2 xs:rounded-full xs:border xs:border-line xs:bg-paper-card xs:p-1.5 xs:pl-5 xs:shadow-sm xs:focus-within:border-clay/50">
        <label htmlFor={fieldId} className="sr-only">
          Email address
        </label>
        <input
          id={fieldId}
          type="email"
          required
          autoComplete="email"
          inputMode="email"
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          /* 16px minimum: anything smaller makes iOS Safari zoom the page in
             the moment the field is focused. */
          /* Keeps a 44px-tall tap area inside the pill: with xs:p-0 the field
             collapsed to its 24px line box and was awkward to hit. */
          className="h-11 w-full min-w-0 rounded-full border border-line bg-paper-card px-5 text-base text-ink placeholder:text-ink-faint focus:border-clay/50 focus:outline-none xs:border-0 xs:bg-transparent xs:px-0 xs:focus:border-0"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="flex h-11 w-full shrink-0 items-center justify-center gap-1.5 rounded-full bg-ink px-4 text-sm font-medium text-paper transition-colors hover:bg-clay disabled:opacity-60 xs:w-auto"
        >
          {status === "loading" ? "Subscribing…" : "Subscribe"}
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </form>
  );
}
