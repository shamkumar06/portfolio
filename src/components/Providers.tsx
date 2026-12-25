"use client";

import { useEffect } from "react";
import { ThemeProvider } from "next-themes";
import { MotionConfig } from "framer-motion";
import Lenis from "lenis";

function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isCoarseTouch =
      window.matchMedia("(pointer: coarse)").matches ||
      (navigator.maxTouchPoints > 0 && window.innerWidth < 1024);

    // On mobile/touch devices, native GPU momentum scrolling is 60-120fps and avoids sticky-scroll jitter
    if (prefersReduced || isCoarseTouch) {
      const resolveTop = (target: string) => {
        const el = document.querySelector(target);
        if (!el) return null;
        return el.getBoundingClientRect().top + window.scrollY;
      };
      const onScrollHome = () =>
        window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
      const onSnapHome = () => window.scrollTo({ top: 0, behavior: "auto" });
      const onScrollTarget = (e: Event) => {
        const detail = (
          e as CustomEvent<string | { top: number; duration?: number }>
        ).detail;
        if (detail === undefined || detail === null) return;
        const top = typeof detail === "string" ? resolveTop(detail) : detail.top;
        if (top !== null) {
          window.scrollTo({
            top,
            behavior: prefersReduced ? "auto" : "smooth",
          });
        }
      };
      window.addEventListener("portfolio:scroll-home", onScrollHome);
      window.addEventListener("portfolio:snap-home", onSnapHome);
      window.addEventListener("portfolio:scroll-target", onScrollTarget);
      return () => {
        window.removeEventListener("portfolio:scroll-home", onScrollHome);
        window.removeEventListener("portfolio:snap-home", onSnapHome);
        window.removeEventListener("portfolio:scroll-target", onScrollTarget);
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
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
    const handleScrollTarget = (e: Event) => {
      const detail = (
        e as CustomEvent<string | { top: number; duration?: number }>
      ).detail;
      if (detail === undefined || detail === null) return;
      lenis.resize();
      if (typeof detail === "string") {
        lenis.scrollTo(detail, { duration: 1.15 });
      } else {
        lenis.scrollTo(detail.top, { duration: detail.duration ?? 2.1 });
      }
    };
    window.addEventListener("portfolio:scroll-home", handleScrollHome);
    window.addEventListener("portfolio:snap-home", handleSnapHome);
    window.addEventListener("portfolio:scroll-target", handleScrollTarget);

    return () => {
      window.removeEventListener("portfolio:scroll-home", handleScrollHome);
      window.removeEventListener("portfolio:snap-home", handleSnapHome);
      window.removeEventListener("portfolio:scroll-target", handleScrollTarget);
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
