import { PORTFOLIO_URL } from "@/lib/config";
import SlidingUnderlineLink from "@/components/ui/SlidingUnderlineLink";

// Attribution link shown in the footer when the portfolio URL is configured.
export function BuiltBy() {
  if (!PORTFOLIO_URL) return null;

  const isExternalUrl = /^https?:\/\//i.test(PORTFOLIO_URL);

  return (
    <SlidingUnderlineLink
      href={PORTFOLIO_URL}
      external={isExternalUrl}
      className="py-0.5 text-xs text-[var(--text-muted)] transition-colors hover:text-[var(--amber-text)]"
    >
      <span>
        Built by Alabi.Dev <span aria-hidden="true">⚡</span>
      </span>
    </SlidingUnderlineLink>
  );
}
