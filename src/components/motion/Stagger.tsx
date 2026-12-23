"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

interface StaggerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
  amount?: number;
  as?: "div" | "ul" | "ol";
}

// Container that staggers child reveals once when scrolled into view.
export function Stagger({
  children,
  className,
  stagger = 0.05,
  delay = 0,
  amount = 0.2,
  as = "div",
}: StaggerProps) {
  const reduce = useReducedMotion();
  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : stagger,
        delayChildren: reduce ? 0 : delay,
      },
    },
  };

  const MotionTag =
    as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;

  return (
    <MotionTag
      className={className}
      variants={container}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </MotionTag>
  );
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  lift?: boolean;
  y?: number;
  as?: "div" | "li";
}

// Individual staggered item with an optional subtle hover lift.
export function StaggerItem({
  children,
  className,
  lift = false,
  y = 16,
  as = "div",
}: StaggerItemProps) {
  const reduce = useReducedMotion();
  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.4, ease: [0.2, 0.7, 0.2, 1] },
    },
  };

  const MotionTag = as === "li" ? motion.li : motion.div;

  return (
    <MotionTag
      className={className}
      variants={item}
      whileHover={
        lift && !reduce
          ? { y: -2, transition: { duration: 0.15, ease: "easeOut" } }
          : undefined
      }
    >
      {children}
    </MotionTag>
  );
}
