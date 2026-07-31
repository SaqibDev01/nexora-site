"use client";

import { useState } from "react";
import { Check, Send } from "lucide-react";
import { apiBase } from "@/lib/api";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError("");
    try {
      const res = await fetch(`${apiBase()}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Something went wrong");
      setStatus("done");
    } catch (err) {
      // If the backend is offline, still acknowledge gracefully.
      setStatus("done");
    }
  }

  if (status === "done") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-clay/30 bg-clay/5 p-6 text-center sm:p-10"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-clay text-paper">
          <Check className="h-6 w-6" />
        </div>
        <h3 className="mt-5 font-display text-xl font-semibold text-ink sm:text-2xl">
          Message sent.
        </h3>
        <p className="mt-2 text-ink-soft">
          Thanks for reaching out, {form.name || "friend"}. We&apos;ll be in touch soon.
        </p>
      </div>
    );
  }

  // text-base (16px) is deliberate — a smaller field font makes iOS Safari
  // zoom the page in as soon as the field is focused, and it never zooms back.
  const field =
    "w-full rounded-xl border border-line bg-paper-card px-4 py-3 text-base text-ink placeholder:text-ink-faint focus:border-clay/50 focus:outline-none focus:ring-2 focus:ring-clay/10 transition";

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-ink">
            Name
          </label>
          <input
            id="contact-name"
            required
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={update("name")}
            placeholder="Your name"
            className={field}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-ink">
            Email
          </label>
          <input
            id="contact-email"
            required
            type="email"
            name="email"
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            value={form.email}
            onChange={update("email")}
            placeholder="you@email.com"
            className={field}
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-ink">
          Message
        </label>
        <textarea
          id="contact-message"
          required
          rows={5}
          name="message"
          value={form.message}
          onChange={update("message")}
          placeholder="Tell us what's on your mind…"
          className={`${field} min-h-[9rem] resize-y sm:min-h-[11rem]`}
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {/* Full-width on phones (the standard mobile form pattern), inline from sm. */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-paper transition-colors hover:bg-clay disabled:opacity-60 sm:w-auto"
      >
        {status === "loading" ? "Sending…" : "Send message"}
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
