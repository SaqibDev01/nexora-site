import Reveal from "@/components/motion/Reveal";
import NewsletterForm from "@/components/ui/NewsletterForm";

export default function NewsletterCTA() {
  return (
    <section className="container-sojourn">
      <Reveal>
        <div className="relative overflow-hidden rounded-2xl bg-ink px-4 py-12 text-center xs:px-6 xs:py-16 sm:rounded-3xl sm:px-12 sm:py-20">
          <div
            className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-clay/30 blur-[70px] sm:h-72 sm:w-72 sm:blur-[100px]"
            aria-hidden
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-16 h-48 w-48 rounded-full bg-sage/25 blur-[70px] sm:h-72 sm:w-72 sm:blur-[100px]"
            aria-hidden
          />
          <div className="relative mx-auto max-w-2xl">
            <p className="eyebrow mb-4 justify-center text-paper/60 sm:mb-5">
              <span className="h-px w-6 bg-clay" /> The Sojourn Letter
            </p>
            <h2 className="font-display text-2xl font-semibold leading-tight text-paper xs:text-3xl sm:text-4xl lg:text-5xl text-balance">
              One considered read, every Sunday morning.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-paper/70 sm:mt-5 sm:text-lg">
              No noise, no spam, just one hand-picked story and a few things worth
              your attention. Join the readers who slow down with us.
            </p>
            <div className="mt-7 sm:mt-8">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
