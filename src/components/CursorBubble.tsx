"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

export function CursorBubble() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.4 });

  useEffect(() => {
    if (prefersReduced) return;

    const finePointer = window.matchMedia("(pointer: fine) and (hover: hover)");
    const isTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    if (!finePointer.matches || isTouch) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest(
          'a, button, [role="button"], [role="tab"], input, [data-cursor="interactive"]'
        )
      );
      setInteractive(isInteractive);
    };

    const handleLeave = () => setVisible(false);
    const handleEnter = () => setVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [prefersReduced, mouseX, mouseY, visible]);

  if (!enabled || prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:block"
      style={{ x: springX, y: springY }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: interactive ? 1.5 : 1,
      }}
      transition={{ duration: 0.16, ease: "easeOut" }}
    >
      <div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-200"
        style={{
          width: interactive ? 34 : 20,
          height: interactive ? 34 : 20,
          background: "transparent",
          border: interactive
            ? "1.5px solid var(--ink)"
            : "1px solid var(--hairline-strong)",
        }}
      />
    </motion.div>
  );
}
