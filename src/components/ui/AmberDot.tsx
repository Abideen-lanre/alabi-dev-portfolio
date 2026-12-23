// Signature small amber dot motif reused sparingly as a bullet or active indicator.
interface AmberDotProps {
  className?: string;
  size?: "sm" | "md";
}

export function AmberDot({ className = "", size = "sm" }: AmberDotProps) {
  const sizeClass = size === "md" ? "h-2 w-2" : "h-1.5 w-1.5";
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-full bg-[var(--amber)] ${sizeClass} ${className}`}
    />
  );
}
