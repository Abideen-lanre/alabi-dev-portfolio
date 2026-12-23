"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealClipProps {
  children: ReactNode;
  className?: string;
  x?: number;
  delay?: number;
  amount?: number;
}

// Reveals media or a panel with a left-to-right clip-path mask once on scroll.
export default function RevealClip({
  children,
  className,
  x = 0,
  delay = 0,
  amount = 0.2,
}: RevealClipProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: "inset(0 100% 0 0)", x }}
      whileInView={{ clipPath: "inset(0 0 0 0)", x: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: reduce ? 0 : 0.8,
        delay: reduce ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
