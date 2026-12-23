"use client";

import type { PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

// Tilts project cards toward mouse pointers with a soft amber glow following the cursor.
export default function TiltCard({ children, className }: TiltCardProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const rx = useSpring(useTransform(y, [0, 1], [4, -4]), {
    stiffness: 200,
    damping: 20,
  });
  const ry = useSpring(useTransform(x, [0, 1], [-4, 4]), {
    stiffness: 200,
    damping: 20,
  });
  const gx = useTransform(x, (v) => `${v * 100}%`);
  const gy = useTransform(y, (v) => `${v * 100}%`);
  const glow = useMotionTemplate`radial-gradient(260px circle at ${gx} ${gy}, rgba(255, 159, 28, 0.07), transparent 60%)`;

  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };

  const leave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  return (
    <motion.div
      className={className}
      onPointerMove={move}
      onPointerLeave={leave}
      style={
        reduce
          ? { position: "relative" }
          : {
              rotateX: rx,
              rotateY: ry,
              transformPerspective: 900,
              position: "relative",
            }
      }
      whileHover={reduce ? undefined : { scale: 1.02 }}
    >
      {!reduce ? (
        <motion.div
          aria-hidden="true"
          style={{
            background: glow,
            position: "absolute",
            inset: 0,
            borderRadius: "inherit",
            pointerEvents: "none",
            zIndex: 10,
          }}
        />
      ) : null}
      {children}
    </motion.div>
  );
}
