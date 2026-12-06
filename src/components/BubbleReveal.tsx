"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

interface BubbleRevealProps {
  children: React.ReactNode;
  variant?: "hero-expand" | "dome";
  surfaceClassName?: string;
}

export function BubbleReveal({
  children,
  variant = "dome",
  surfaceClassName = "bg-[var(--surface-subtle)]",
}: BubbleRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 22%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.6,
  });

  // Big circular bubble expansion from top-center edge as section scrolls into view
  const radius = useTransform(smoothProgress, [0, 1], [10, 145]);
  const clipPath = useMotionTemplate`circle(${radius}% at 50% 0%)`;

  // Subtle curved dome morph for secondary sections
  const domeScale = useTransform(smoothProgress, [0, 1], [0.92, 1]);
  const domeRadius = useTransform(smoothProgress, [0, 1], [120, 0]);
  const domeBorderRadius = useMotionTemplate`${domeRadius}px ${domeRadius}px 0px 0px`;

  if (prefersReduced) {
    return <div className={surfaceClassName}>{children}</div>;
  }

  if (variant === "hero-expand") {
    return (
      <div ref={ref} className="relative z-20 -mt-8 sm:-mt-12">
        <motion.div
          style={{ clipPath }}
          className={`relative overflow-hidden will-change-[clip-path] ${surfaceClassName}`}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <div ref={ref} className="relative z-20">
      <motion.div
        style={{
          scale: domeScale,
          borderRadius: domeBorderRadius,
        }}
        className={`relative overflow-hidden will-change-transform ${surfaceClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
