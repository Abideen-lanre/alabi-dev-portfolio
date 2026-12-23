"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

interface SlidingUnderlineLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  underlineClassName?: string;
  external?: boolean;
  onClick?: () => void;
  "aria-label"?: string;
}

// Text link whose underline scales in from the left on hover/keyboard focus.
export default function SlidingUnderlineLink({
  href,
  children,
  className = "",
  underlineClassName = "bg-current",
  external = false,
  onClick,
  "aria-label": ariaLabel,
}: SlidingUnderlineLinkProps) {
  const [active, setActive] = useState(false);
  const reduce = useReducedMotion();

  const handlers = {
    onMouseEnter: () => setActive(true),
    onMouseLeave: () => setActive(false),
    onFocus: () => setActive(true),
    onBlur: () => setActive(false),
    onClick,
  };

  const content = (
    <>
      {children}
      <motion.span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-px ${underlineClassName}`}
        style={{ originX: 0 }}
        initial={false}
        animate={{ scaleX: active ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.2, ease: "easeOut" }}
      />
    </>
  );

  const classes = `relative inline-flex items-center gap-1.5 ${className}`;

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={ariaLabel}
        className={classes}
        {...handlers}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} aria-label={ariaLabel} className={classes} {...handlers}>
      {content}
    </Link>
  );
}
