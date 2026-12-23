import Image from "next/image";
import Link from "next/link";
import { INSTAGRAM_URL } from "@/lib/config";
import { site } from "@/data/site";
import { BuiltBy } from "@/components/BuiltBy";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { MapPinIcon } from "@/components/ui/MapPinIcon";
import SlidingUnderlineLink from "@/components/ui/SlidingUnderlineLink";

const socialLinks = [
  { label: "X / Twitter", href: site.twitter },
  { label: "TikTok", href: site.tiktok },
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
  ...(INSTAGRAM_URL ? [{ label: "Instagram", href: INSTAGRAM_URL }] : []),
].filter((item) => Boolean(item.href));

// Site footer with brand lockup, tagline, location, social links, resume link, and copyright.
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-page)]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <Link href="/" aria-label="Alabi.Dev home" className="inline-block">
              <Image
                src="/brand/alabi-dev-logo-on-dark.svg"
                alt="Alabi.Dev logo"
                width={142}
                height={28}
                className="logo-on-dark h-7 w-auto"
              />
              <Image
                src="/brand/alabi-dev-logo-on-light.svg"
                alt="Alabi.Dev logo"
                width={142}
                height={28}
                className="logo-on-light h-7 w-auto"
              />
            </Link>
            <p className="text-sm text-[var(--text-muted)]">{site.tagline}</p>
            <p className="flex items-center gap-1.5 text-sm text-[var(--text-muted)]">
              <MapPinIcon className="h-3.5 w-3.5 shrink-0 text-[var(--amber-text)]" />
              <span>{site.location}</span>
            </p>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:gap-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Explore
              </p>
              <ul className="mt-3 space-y-2">
                {site.navLinks.map((item) => (
                  <li key={item.href}>
                    <SlidingUnderlineLink
                      href={item.href}
                      className="py-0.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--amber-text)]"
                    >
                      {item.label}
                    </SlidingUnderlineLink>
                  </li>
                ))}
                <li>
                  <ResumeButton variant="link" />
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-primary)]">
                Social
              </p>
              <ul className="mt-3 space-y-2">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <SlidingUnderlineLink
                      href={item.href}
                      external
                      className="py-0.5 text-sm text-[var(--text-muted)] transition-colors hover:text-[var(--amber-text)]"
                    >
                      {item.label}
                    </SlidingUnderlineLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.brand}. All rights reserved.
          </p>
          <BuiltBy />
        </div>
      </div>
    </footer>
  );
}
