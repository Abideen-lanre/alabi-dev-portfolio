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
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 sm:pb-12 sm:pt-10 lg:px-8 lg:pb-12 lg:pt-10">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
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
            className="mt-5 text-[clamp(2rem,3.1vw,2.75rem)] font-bold leading-[1.12] tracking-[-0.025em] text-[var(--text-primary)] sm:mt-6"
          />

          <Reveal delay={0.15}>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              I help businesses get online and take orders, bookings and
              payments with websites that are secure, fast and well built.
            </p>
          </Reveal>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
            <ButtonLink href="/contact" variant="primary" size="lg">
              Work with me
            </ButtonLink>
            <ButtonLink href="/#work" variant="ghost" size="lg">
              See my work
            </ButtonLink>
          </div>
        </div>

        <Reveal delay={0.2} y={18} className="lg:col-span-5">
          <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 shadow-[0_24px_70px_-40px_rgba(0,0,0,0.65)] sm:max-w-[300px] lg:max-w-[330px]">
            <Image
              src="/images/portrait-hero.webp"
              alt="Abideen Alabi, Founder of Alabi.Dev"
              width={1122}
              height={1402}
              priority
              sizes="(max-width: 639px) 280px, (max-width: 1023px) 300px, 330px"
              className="aspect-[4/5] w-full rounded-xl object-cover"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
