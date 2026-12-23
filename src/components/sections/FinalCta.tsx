import { getMailtoUrl, getWhatsAppUrl, site } from "@/data/site";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Final conversion block on the Home page with direct WhatsApp and Email actions.
export function FinalCta() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-6 py-10 sm:px-10 sm:py-14">
          <SectionHeading
            id="cta-heading"
            title="Have a product or business site to build?"
            description="Reach out directly on WhatsApp or by email and let's talk through your scope and timeline."
          />

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink
              href={getWhatsAppUrl()}
              variant="primary"
              size="lg"
              external
            >
              Message on WhatsApp
            </ButtonLink>
            <ButtonLink
              href={getMailtoUrl()}
              variant="ghost"
              size="lg"
              external
            >
              Email {site.email}
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm text-[var(--text-muted)]">
            Typically replies within 24 hours.
          </p>
        </div>
      </div>
    </section>
  );
}