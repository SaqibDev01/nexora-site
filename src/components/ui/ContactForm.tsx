"use client";

import { useState } from "react";
import { Send } from "lucide-react";

const CONTACT_EMAIL = "Support.nexoraagency.official@gmail.com";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [opened, setOpened] = useState(false);

  function update(key: keyof typeof form) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Message from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
    );
    // Opens the visitor's email client with the message pre-filled — works with
    // no backend. The visible email on the contact page is the fallback.
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setOpened(true);
  }

  // text-base (16px) is deliberate — a smaller field font makes iOS Safari zoom
  // the page in on focus and never zoom back out.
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
      {opened && (
        <p className="text-sm text-ink-soft">
          Your email app should have opened. If it didn&apos;t, email us directly at{" "}
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="text-clay underline underline-offset-2"
          >
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
      <button
        type="submit"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-ink px-7 text-sm font-medium text-paper transition-colors hover:bg-clay sm:w-auto"
      >
        Send message
        <Send className="h-4 w-4" />
      </button>
    </form>
  );
}
