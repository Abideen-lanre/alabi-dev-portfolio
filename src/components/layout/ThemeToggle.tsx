"use client";

import { useSyncExternalStore } from "react";

const STORAGE_KEY = "alabi-theme";
const THEME_EVENT = "alabi-theme-change";
const TRANSITION_CLASS = "theme-transition";
const FALLBACK_TRANSITION_MS = 800;
const VIEW_TRANSITION_MS = 1000;

let transitionTimer: ReturnType<typeof setTimeout> | null = null;

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

function getSnapshot(): "dark" | "light" {
  return document.documentElement.classList.contains("light")
    ? "light"
    : "dark";
}

function getServerSnapshot(): "dark" | "light" {
  return "dark";
}

// Toggles between the default dark ink theme and light paper theme with a smooth color transition.
export function ThemeToggle() {
  const theme = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const toggleTheme = async (event: React.MouseEvent<HTMLButtonElement>) => {
    const root = document.documentElement;
    const next = theme === "dark" ? "light" : "dark";
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const applyTheme = () => {
      root.classList.toggle("light", next === "light");
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage errors in restricted browsing contexts.
      }
      window.dispatchEvent(new Event(THEME_EVENT));
    };

    if (prefersReducedMotion) {
      applyTheme();
      return;
    }

    if (typeof document.startViewTransition !== "function") {
      if (transitionTimer) clearTimeout(transitionTimer);
      root.classList.add(TRANSITION_CLASS);
      // Flush current theme styles so the browser interpolates from the old colors to the new ones.
      void root.offsetHeight;
      applyTheme();
      transitionTimer = setTimeout(() => {
        root.classList.remove(TRANSITION_CLASS);
        transitionTimer = null;
      }, FALLBACK_TRANSITION_MS);
      return;
    }

    // Confirm the reveal origin: start the circle from the exact center of the clicked toggle icon.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      applyTheme();
    });

    try {
      await transition.ready;

      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: VIEW_TRANSITION_MS,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    } catch {
      // Ignore AbortError if another transition or tab switch interrupts this reveal.
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      }
      title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-[border-color,color,transform] duration-200 hover:border-[var(--amber)] hover:text-[var(--amber-text)] active:scale-95 cursor-pointer"
    >
      {/* Sun icon shown in dark mode to switch to light */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="logo-on-dark h-5 w-5"
      >
        <circle cx="10" cy="10" r="3.5" />
        <path d="M10 2v2M10 16v2M4.34 4.34l1.42 1.42M14.24 14.24l1.42 1.42M2 10h2M16 10h2M4.34 15.66l1.42-1.42M14.24 5.76l1.42-1.42" />
      </svg>
      {/* Moon icon shown in light mode to switch to dark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="logo-on-light h-5 w-5"
      >
        <path d="M16.5 11.4A6.5 6.5 0 0 1 8.6 3.5a6.5 6.5 0 1 0 7.9 7.9Z" />
      </svg>
    </button>
  );
}
