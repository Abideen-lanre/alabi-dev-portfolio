import { AmberDot } from "@/components/ui/AmberDot";
import { ButtonLink } from "@/components/ui/ButtonLink";

// Custom 404 page keeping visitors oriented with links home or to contact.
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6 lg:px-8">
      <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
        <AmberDot />
        <span>404 — Page not found</span>
      </div>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
        That page isn&apos;t here.
      </h1>
      <p className="mt-4 max-w-lg text-base text-[var(--text-muted)] sm:text-lg">
        The link may have moved or the URL might be misspelled. You can head back
        to the portfolio or reach out directly.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="primary">
          Back to home
        </ButtonLink>
        <ButtonLink href="/contact" variant="ghost">
          Contact me
        </ButtonLink>
      </div>
    </section>
  );
}
