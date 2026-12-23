"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const word: Variants = {
  hidden: { opacity: 0, y: "60%" },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.2, 0.7, 0.2, 1] as const },
  },
};

interface HeroTitleProps {
  text: string;
  className?: string;
}

// Staggers each headline word upward into place while preserving a single semantic <h1>.
export default function HeroTitle({ text, className }: HeroTitleProps) {
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <motion.h1
      className={className}
      variants={container}
      initial={reduce ? "show" : "hidden"}
      animate="show"
      aria-label={text}
    >
      {words.map((w, i) => (
        <span
          key={`${w}-${i}`}
          aria-hidden="true"
          style={{
            display: "inline-block",
            overflow: "hidden",
            verticalAlign: "top",
            paddingBottom: "0.1em",
          }}
        >
          <motion.span variants={word} style={{ display: "inline-block" }}>
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </motion.h1>
  );
}
