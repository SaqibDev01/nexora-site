import { Asterisk } from "lucide-react";

/** Infinite horizontal marquee band of themes, pure CSS animation. */
export default function Marquee() {
  const words = [
    "Slow travel",
    "Considered design",
    "Good food",
    "Quiet luxury",
    "Modern culture",
    "Living well",
  ];
  const items = [...words, ...words];

  return (
    <section className="border-y border-line bg-ink py-4 text-paper sm:py-5">
      {/* overflow-hidden here is what keeps the marquee from widening the page */}
      <div className="flex overflow-hidden">
        <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap">
          {items.map((w, i) => (
            <span key={i} className="flex items-center">
              <span className="px-5 font-display text-lg font-medium sm:px-8 sm:text-2xl">{w}</span>
              <Asterisk className="h-4 w-4 shrink-0 text-clay sm:h-5 sm:w-5" />
            </span>
          ))}
        </div>
        <div className="flex shrink-0 animate-marquee items-center whitespace-nowrap" aria-hidden>
          {items.map((w, i) => (
            <span key={i} className="flex items-center">
              <span className="px-5 font-display text-lg font-medium sm:px-8 sm:text-2xl">{w}</span>
              <Asterisk className="h-4 w-4 shrink-0 text-clay sm:h-5 sm:w-5" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
