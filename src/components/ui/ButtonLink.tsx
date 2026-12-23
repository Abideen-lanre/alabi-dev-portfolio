import Link from "next/link";

// Reusable thumb-friendly link button supporting internal Next links and external URLs.
interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "ghost";
  size?: "md" | "lg";
  external?: boolean;
  className?: string;
  onClick?: () => void;
}

const variantClasses = {
  primary:
    "bg-[var(--amber)] text-[var(--ink)] border border-[var(--amber)] hover:brightness-105 active:brightness-95 font-semibold",
  ghost:
    "bg-transparent text-[var(--text-primary)] border border-[var(--border-strong)] hover:border-[var(--amber)] hover:text-[var(--amber-text)] font-medium",
} as const;

const sizeClasses = {
  md: "min-h-11 px-4 py-2.5 text-sm",
  lg: "min-h-12 px-6 py-3 text-base",
} as const;

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "lg",
  external = false,
  className = "",
  onClick,
}: ButtonLinkProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-lg transition-colors duration-150 ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
