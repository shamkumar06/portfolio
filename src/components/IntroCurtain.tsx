"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export function IntroCurtain() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setVisible(false);
    }, 1350);

    return () => clearTimeout(timer);
  }, [prefersReduced]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 1.05, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--ink)] px-6 text-[var(--canvas)]"
        >
          <div className="w-full max-w-md text-center">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: "120%", opacity: 0 }}
                animate={{ y: "0%", opacity: 0.65 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="font-mono text-[11px] tracking-[0.26em] uppercase"
              >
                Computational Biology &amp; Bio-Systems
              </motion.p>
            </div>

            <div className="mt-3.5 overflow-hidden">
              <motion.h2
                initial={{ y: "115%", letterSpacing: "0.06em" }}
                animate={{ y: "0%", letterSpacing: "-0.02em" }}
                transition={{
                  duration: 1.05,
                  delay: 0.14,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-3xl font-semibold sm:text-5xl"
              >
                G. Sham Kumar
              </motion.h2>
            </div>

            {/* Slow Precision Hairline Sweep */}
            <div className="mx-auto mt-7 h-[1.5px] w-48 overflow-hidden bg-current/20">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left" }}
                className="h-full w-full bg-[var(--canvas)]"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
