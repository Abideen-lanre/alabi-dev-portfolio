"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { site } from "@/data/site";
import Magnetic from "@/components/motion/Magnetic";
import { AmberDot } from "@/components/ui/AmberDot";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ThemeToggle } from "./ThemeToggle";

// Sticky site header with theme-aware brand lockup, navigation, resume button, and mobile menu.
export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  const isActive = (href: string) => {
    if (href === "/#work") return pathname.startsWith("/work");
    if (href.startsWith("/#")) return false;
    return pathname === href;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-page)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Alabi.Dev home"
          className="inline-flex shrink-0 items-center py-1"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/brand/alabi-dev-logo-on-dark.svg"
            alt="Alabi.Dev logo"
            width={152}
            height={30}
            priority
            className="logo-on-dark h-7 w-auto sm:h-8"
          />
          <Image
            src="/brand/alabi-dev-logo-on-light.svg"
            alt="Alabi.Dev logo"
            width={152}
            height={30}
            priority
            className="logo-on-light h-7 w-auto sm:h-8"
          />
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {site.navLinks.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative inline-flex items-center gap-1.5 py-2 text-sm font-medium transition-colors duration-150 ${
                  active
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {active ? <AmberDot /> : null}
                <span>{item.label}</span>
                {active ? (
                  reduce ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--amber)]"
                    />
                  ) : (
                    <motion.span
                      layoutId="nav-link-underline"
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[var(--amber)]"
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <Magnetic>
            <ResumeButton variant="ghost" label="Resume" />
          </Magnetic>
          <Magnetic>
            <ButtonLink href="/contact" size="md">
              Hire me
            </ButtonLink>
          </Magnetic>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--amber)] cursor-pointer"
          >
            {menuOpen ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className="h-5 w-5"
              >
                <path d="M5 5l10 10M15 5 5 15" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                className="h-5 w-5"
              >
                <path d="M3 6h14M3 10h14M3 14h14" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            id="mobile-menu"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{
              duration: reduce ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="overflow-hidden border-t border-[var(--border-subtle)] bg-[var(--bg-page)] md:hidden"
          >
            <div className="px-4 pb-6 pt-4">
              <nav aria-label="Mobile" className="flex flex-col gap-1">
                {site.navLinks.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="flex min-h-11 items-center gap-2.5 rounded-lg px-3 py-2 text-base font-medium text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-surface)]"
                    >
                      {active ? <AmberDot /> : null}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-4 flex flex-col gap-3 border-t border-[var(--border-subtle)] pt-4">
                <ResumeButton
                  variant="ghost"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                />
                <ButtonLink
                  href="/contact"
                  size="lg"
                  className="w-full"
                  onClick={() => setMenuOpen(false)}
                >
                  Hire me
                </ButtonLink>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <ScrollProgress />
    </header>
  );
}
