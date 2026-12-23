import type { Metadata } from "next";
import { getMailtoUrl, getWhatsAppUrl, site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";
import { AmberDot } from "@/components/ui/AmberDot";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MapPinIcon } from "@/components/ui/MapPinIcon";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Work with Abideen Alabi (Alabi.Dev). Message directly on WhatsApp, send an email, or share your project brief. Abuja, Nigeria · Open to remote opportunities.",
  path: "/contact",
});

// Contact page prioritizing direct WhatsApp and Email actions above a secondary project brief form.
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
          Let&apos;s build something solid.
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
          The fastest way to reach me is directly on WhatsApp or by email.
          Share what you&apos;re working on and I&apos;ll reply with next steps.
        </p>
        <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)]">
          <MapPinIcon className="h-3.5 w-3.5 text-[var(--amber-text)]" />
          <span>{site.location}</span>
        </p>
      </div>

      {/* Primary actions: WhatsApp & Email */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--amber)]/40 bg-[var(--bg-surface)] p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--amber-text)]">
              <AmberDot />
              <span>Fastest response</span>
            </div>
            <h2 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">
              WhatsApp
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              Opens a direct chat with a pre-filled intro message so we can
              quickly align on scope and timing.
            </p>
          </div>
          <div className="mt-6 space-y-3">
            <ButtonLink
              href={getWhatsAppUrl()}
              variant="primary"
              size="lg"
              external
              className="w-full"
            >
              Chat on WhatsApp
            </ButtonLink>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <AmberDot />
              <span>Direct email</span>
            </div>
            <h2 className="mt-3 text-xl font-semibold text-[var(--text-primary)]">
              Email
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              Prefer sending a detailed spec or RFP? Write directly to{" "}
              <span className="font-medium text-[var(--text-primary)]">
                {site.email}
              </span>
              .
            </p>
          </div>
          <div className="mt-6">
            <ButtonLink
              href={getMailtoUrl()}
              variant="ghost"
              size="lg"
              external
              className="w-full"
            >
              Send an email
            </ButtonLink>
          </div>
        </div>
      </div>

      <p className="mt-4 text-sm text-[var(--text-muted)]">
        Typically replies within 24 hours.
      </p>

      {/* Secondary contact form */}
      <section aria-labelledby="form-heading" className="mt-12">
        <h2
          id="form-heading"
          className="text-xl font-semibold text-[var(--text-primary)] sm:text-2xl"
        >
          Or leave a project brief
        </h2>
        <p className="mt-2 text-sm text-[var(--text-muted)] sm:text-base">
          Share a few details about your product, timeline, and goals.
        </p>
        <div className="mt-6">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
