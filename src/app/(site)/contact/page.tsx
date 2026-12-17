import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle } from "lucide-react";
import Reveal from "@/components/motion/Reveal";
import ContactForm from "@/components/ui/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Say hello to the Nexora team, pitches, questions, or just to chat.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="pt-24 sm:pt-32">
      <div className="container-sojourn grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        {/* Left */}
        <div className="min-w-0">
          <Reveal>
            <p className="eyebrow mb-5 sm:mb-6">
              <span className="h-px w-6 bg-clay" /> Say hello
            </p>
            <h1 className="font-display text-[2.25rem] font-semibold leading-[1.06] tracking-tightest text-ink xs:text-4xl sm:text-5xl sm:leading-[1.03] lg:text-6xl text-balance">
              Let&apos;s start a conversation.
            </h1>
            <p className="mt-5 max-w-md font-serif text-base leading-relaxed text-ink-soft sm:mt-6 sm:text-lg">
              Got a story to pitch, a question, or just want to say hi? We read
              every message, and we actually reply.
            </p>
          </Reveal>

          <div className="mt-8 space-y-4 sm:mt-10 sm:space-y-5">
            <ContactDetail
              icon={<Mail className="h-5 w-5" />}
              label="Email"
              value="Support.nexoraagency.official@gmail.com"
              href="mailto:Support.nexoraagency.official@gmail.com"
            />
            <ContactDetail
              icon={<MessageCircle className="h-5 w-5" />}
              label="Response time"
              value="Usually within 1–2 days"
            />
            <ContactDetail
              icon={<MapPin className="h-5 w-5" />}
              label="Based"
              value="Remote · Worldwide"
            />
          </div>
        </div>

        {/* Right: form */}
        <Reveal delay={0.15}>
          <div className="rounded-2xl border border-line bg-paper-soft/40 p-5 xs:p-7 sm:rounded-3xl sm:p-10">
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function ContactDetail({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  const body = (
    <>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-clay">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[11px] uppercase tracking-[0.16em] text-ink-faint sm:text-xs sm:tracking-widest">
          {label}
        </span>
        {/* break-all so a long address wraps instead of widening the page */}
        <span className="block break-all font-medium text-ink">{value}</span>
      </span>
    </>
  );

  // On a phone these are the fastest path to actually contacting someone —
  // make the email rows tappable.
  return href ? (
    <a href={href} className="flex items-center gap-4 transition-colors hover:text-clay">
      {body}
    </a>
  ) : (
    <div className="flex items-center gap-4">{body}</div>
  );
}
