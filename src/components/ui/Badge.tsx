import { AmberDot } from "./AmberDot";

// Compact pill badge for tech stacks and project status indicators.
interface BadgeProps {
  children: React.ReactNode;
  variant?: "neutral" | "status";
}

export function Badge({ children, variant = "neutral" }: BadgeProps) {
  if (variant === "status") {
    return (
      <span className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[var(--amber)]/50 bg-[var(--amber)]/10 px-3 py-1 text-xs font-semibold tracking-wide text-[var(--amber-text)]">
        <AmberDot />
        {children}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]">
      {children}
    </span>
  );
}
