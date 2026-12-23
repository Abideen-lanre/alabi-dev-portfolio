import Image from "next/image";
import HeroTitle from "@/components/motion/HeroTitle";
import Reveal from "@/components/motion/Reveal";
import { AmberDot } from "@/components/ui/AmberDot";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { MapPinIcon } from "@/components/ui/MapPinIcon";
import { site } from "@/data/site";

const pillClass =
  "inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[var(--text-muted)]";

// Home hero with clear positioning, staggered headline, founder portrait, and conversion CTAs.
export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pb-20 sm:pt-12 lg:px-8 lg:pb-20 lg:pt-14">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <div className={pillClass}>
              <span className="relative inline-flex items-center justify-center">
                <span
                  aria-hidden="true"
                  className="amber-pulse-ring absolute inset-0 rounded-full bg-[var(--amber)]"
                />
                <AmberDot className="relative" />
              </span>
              <span>Available for client projects</span>
            </div>
            <div className={pillClass}>
              <MapPinIcon className="h-3.5 w-3.5 text-[var(--amber-text)]" />
              <span>{site.location}</span>
            </div>
          </div>

          <HeroTitle
            text="I build fast, modern web apps and web3 products for businesses and startups."
            className="mt-6 text-[clamp(2.125rem,3.2vw,2.875rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)]"
          />

          <Reveal delay={0.15}>
            <p className="mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-[var(--text-muted)] md:text-xl">
              I help businesses get online and take orders, bookings and
              payments with websites that are secure, fast and well built.
            </p>
          </Reveal>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/contact" variant="primary" size="lg">
              Work with me
            </ButtonLink>
            <ButtonLink href="/#work" variant="ghost" size="lg">
              See my work
            </ButtonLink>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="mx-auto max-w-sm overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 lg:max-w-none">
            <Image
              src="/images/portrait-hero.webp"
              alt="Abideen Alabi, Founder of Alabi.Dev"
              width={1122}
              height={1402}
              priority
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
