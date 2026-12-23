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

// Reveals media with a smooth lift, settle, and subtle scale once on scroll.
// Uses transform/opacity only so images always render reliably across browsers.
export default function RevealClip({
  children,
  className,
  x = 0,
  delay = 0,
  amount = 0.15,
}: RevealClipProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 18, scale: 0.985, x }}
      whileInView={{ opacity: 1, y: 0, scale: 1, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{
        duration: reduce ? 0 : 0.7,
        delay: reduce ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
