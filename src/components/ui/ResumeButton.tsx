"use client";

import { track } from "@vercel/analytics";
import { site } from "@/data/site";

// Reusable resume download link that fires the Vercel Analytics "resume_download" event.
interface ResumeButtonProps {
  variant?: "primary" | "ghost" | "link";
  label?: string;
  className?: string;
  onClick?: () => void;
}

export function ResumeButton({
  variant = "primary",
  label = "Download resume",
  className = "",
  onClick,
}: ResumeButtonProps) {
  const handleDownload = () => {
    track("resume_download", { location: variant });
    onClick?.();
  };

  const baseClasses =
    variant === "link"
      ? "group relative inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--amber-text)] transition-colors duration-150 py-1"
      : variant === "primary"
        ? "inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--amber)] bg-[var(--amber)] px-6 py-3 text-base font-semibold text-[var(--ink)] transition-colors duration-150 hover:brightness-105 active:brightness-95"
        : "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-transparent px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--amber)] hover:text-[var(--amber-text)]";

  return (
    <a
      href={site.resumePath}
      download={site.resumeFileName}
      onClick={handleDownload}
      className={`${baseClasses} ${className}`}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-4 w-4 shrink-0"
      >
        <path d="M10 3v10" />
        <path d="m6 9 4 4 4-4" />
        <path d="M4 16h12" />
      </svg>
      <span>{label}</span>
      {variant === "link" ? (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px origin-left [transform:scaleX(0)] bg-current transition-transform duration-200 ease-out group-hover:[transform:scaleX(1)] group-focus-visible:[transform:scaleX(1)]"
        />
      ) : null}
    </a>
  );
}
