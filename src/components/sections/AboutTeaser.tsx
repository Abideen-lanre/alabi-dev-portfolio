import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Concise About teaser on the Home page linking to the full /about story.
export function AboutTeaser() {
  return (
    <section
      aria-labelledby="about-teaser-heading"
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl space-y-4">
            <SectionHeading
              id="about-teaser-heading"
              title="The system behind the system"
            />
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
                I&apos;m Abideen Alabi, founder of Alabi.Dev. Beyond clean
                interfaces, I focus on the backend, networking fundamentals, and
                security that keep real products running smoothly in production.
              </p>
            </Reveal>
          </div>

          <div className="mt-6 shrink-0 lg:mt-0">
            <Link
              href="/about"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] px-6 py-3 text-base font-medium text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--amber)] hover:text-[var(--amber-text)]"
            >
              <span>More about me</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
