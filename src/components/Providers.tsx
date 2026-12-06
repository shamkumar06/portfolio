"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";

function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    const handleScrollHome = () => {
      lenis.scrollTo(0, { lock: true, duration: 1.35 });
    };
    const handleSnapHome = () => {
      lenis.stop();
      lenis.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
      setTimeout(() => {
        lenis.start();
      }, 320);
    };
    window.addEventListener("portfolio:scroll-home", handleScrollHome);
    window.addEventListener("portfolio:snap-home", handleSnapHome);

    return () => {
      window.removeEventListener("portfolio:scroll-home", handleScrollHome);
      window.removeEventListener("portfolio:snap-home", handleSnapHome);
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange={false}
    >
      <MotionConfig reducedMotion="user">
        <SmoothScroll>{children}</SmoothScroll>
      </MotionConfig>
    </ThemeProvider>
  );
}
