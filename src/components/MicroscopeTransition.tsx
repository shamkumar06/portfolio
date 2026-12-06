"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  motion,
  useMotionTemplate,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { VectorMicroscope } from "./VectorMicroscope";

interface MicroscopeTransitionProps {
  hero: React.ReactNode;
  aboutIntro: React.ReactNode;
}

/**
 * Computes an element's untransformed layout center (x, y) & size relative to an ancestor root
 * by walking offsetParent — 100% immune to CSS scale/translate/rotate transforms and requires
 * ZERO duplicate hidden DOM trees!
 */
function measureUntransformedRect(el: HTMLElement, root: HTMLElement) {
  let left = 0;
  let top = 0;
  let curr: HTMLElement | null = el;
  while (curr && curr !== root) {
    left += curr.offsetLeft;
    top += curr.offsetTop;
    curr = curr.offsetParent as HTMLElement | null;
  }
  return {
    left,
    top,
    width: el.offsetWidth,
    height: el.offsetHeight,
  };
}

export function MicroscopeTransition({
  hero,
  aboutIntro,
}: MicroscopeTransitionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const aboutLayerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [aboutInteractive, setAboutInteractive] = useState(false);

  const [pinGeom, setPinGeom] = useState({
    ready: false,
    originX: 280,
    originY: 540,
    dx: 420,
    dy: -100,
    startScale: 0.16,
    zoomScale: 6.25,
    clipInsetY: 0,
    clipInsetX: 0,
  });

  const [targetGeom, setTargetGeom] = useState({
    originX: 320,
    originY: 420,
    dx: 240,
    dy: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const measure = () => {
      // 1. Measure real About portrait without any hidden clone
      const aboutRoot = aboutLayerRef.current;
      if (aboutRoot) {
        const portrait = aboutRoot.querySelector<HTMLElement>(
          "#about-portrait-target"
        );
        if (portrait) {
          const p = measureUntransformedRect(portrait, aboutRoot);
          const rootW = aboutRoot.offsetWidth || window.innerWidth;
          const rootH = aboutRoot.offsetHeight || window.innerHeight;

          const relX = p.left + p.width * 0.5;
          const relY = p.top + p.height * 0.38;

          setTargetGeom({
            originX: relX,
            originY: relY,
            dx: rootW * 0.5 - relX,
            dy: rootH * 0.49 - relY,
          });
        }
      }

      // 2. Measure real Hero pinned card window without any hidden clone
      const heroRoot = heroLayerRef.current;
      if (heroRoot) {
        const pinned = heroRoot.querySelector<HTMLElement>("#hero-pinned-lab");
        if (pinned) {
          const p = measureUntransformedRect(pinned, heroRoot);
          const rootW = heroRoot.offsetWidth || window.innerWidth;
          const rootH = heroRoot.offsetHeight || window.innerHeight;

          const actualW = Math.max(p.width, 120);
          const actualH = Math.max(p.height, 68);

          const pinCenterX = p.left + actualW * 0.5;
          const pinCenterY = p.top + actualH * 0.5;

          const scaleX = actualW / Math.max(rootW, 320);
          const scaleY = actualH / Math.max(rootH, 320);
          const startScale = Math.max(scaleX, scaleY);
          const zoomScale = 1 / startScale;

          const scaledViewW = rootW * startScale;
          const scaledViewH = rootH * startScale;
          const clipInsetX = Math.max(
            0,
            ((scaledViewW - actualW) / (2 * scaledViewW)) * 100
          );
          const clipInsetY = Math.max(
            0,
            ((scaledViewH - actualH) / (2 * scaledViewH)) * 100
          );

          setPinGeom({
            ready: true,
            originX: pinCenterX,
            originY: pinCenterY,
            dx: rootW * 0.5 - pinCenterX,
            dy: rootH * 0.5 - pinCenterY,
            startScale,
            zoomScale,
            clipInsetX,
            clipInsetY,
          });
        }
      }
    };

    measure();
    const timer = setTimeout(measure, 250);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", measure);
    };
  }, []);

  const { scrollYProgress: rawProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const syncNavbarVisibility = (latest: number) => {
      if (latest < 0.82) {
        document.documentElement.setAttribute("data-hide-navbar", "true");
        setAboutInteractive(false);
      } else {
        document.documentElement.removeAttribute("data-hide-navbar");
        setAboutInteractive(true);
      }
    };

    syncNavbarVisibility(rawProgress.get());
    const unsubscribe = rawProgress.on("change", syncNavbarVisibility);
    return () => {
      unsubscribe();
      document.documentElement.removeAttribute("data-hide-navbar");
    };
  }, [rawProgress]);

  const progress = useSpring(rawProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.42,
  });

  // PHASE 1 (0.00 -> 0.24): Live Projection Zoom — 100% GPU transform + opacity ONLY
  const heroScale = useTransform(progress, [0, 0.24], [1, pinGeom.zoomScale]);
  const heroX = useTransform(progress, [0, 0.24], [0, pinGeom.dx]);
  const heroY = useTransform(progress, [0, 0.24], [0, pinGeom.dy]);
  const heroRotate = useTransform(progress, [0, 0.24], [0, 3.5]);
  const heroOpacity = useTransform(progress, [0, 0.22, 0.26], [1, 1, 0]);

  const portalScale = useTransform(progress, [0, 0.24], [pinGeom.startScale, 1]);
  const portalX = useTransform(progress, [0, 0.24], [-pinGeom.dx, 0]);
  const portalY = useTransform(progress, [0, 0.24], [-pinGeom.dy, 0]);
  const portalRotate = useTransform(progress, [0, 0.24], [-3.5, 0]);
  const portalClipX = useTransform(progress, [0, 0.24], [pinGeom.clipInsetX, 0]);
  const portalClipY = useTransform(progress, [0, 0.24], [pinGeom.clipInsetY, 0]);
  const portalRadius = useTransform(progress, [0, 0.22, 0.24], [48, 8, 0]);
  const portalClipPath = useMotionTemplate`inset(${portalClipY}% ${portalClipX}% ${portalClipY}% ${portalClipX}% round ${portalRadius}px)`;

  // PHASE 2 & 3 (0.24 -> 0.94): Pure GPU Transform Zoom-Out — Eyepiece starts pitch black,
  // then your face smoothly emerges from the dark optical barrel as you scroll!
  const aboutOpacity = useTransform(progress, [0.26, 0.44], [0, 1]);
  const aboutScale = useTransform(
    progress,
    [0.24, 0.54, 0.92],
    [2.05, 1.7, 1]
  );
  const aboutX = useTransform(
    progress,
    [0.24, 0.54, 0.92],
    [targetGeom.dx, targetGeom.dx * 0.92, 0]
  );
  const aboutY = useTransform(
    progress,
    [0.24, 0.54, 0.92],
    [targetGeom.dy, targetGeom.dy * 0.92, 0]
  );
  const aboutRotate = useTransform(progress, [0.24, 0.56, 0.9], [-11, -5, 0]);

  // Capped max scale (8.5x instead of 16x = 4x less GPU texture memory!) with smooth dissolve
  const maskOpacity = useTransform(progress, [0, 0.72, 0.88], [1, 1, 0]);
  const maskScale = useTransform(
    progress,
    [0.24, 0.52, 0.72, 0.9],
    [1, 1.45, 3.4, 8.5]
  );
  const maskRotate = useTransform(
    progress,
    [0.26, 0.5, 0.72, 0.9],
    [0, -10, -24, -34]
  );

  const sloganScale = useTransform(progress, [0.24, 0.72], [1, 1.3]);
  const sloganOpacity = useTransform(progress, [0, 0.64, 0.78], [1, 1, 0]);
  const leftWordsX = useTransform(progress, [0.24, 0.76], ["0%", "-8%"]);
  const rightWordsX = useTransform(progress, [0.24, 0.76], ["0%", "8%"]);

  const outerRingRotate = useTransform(progress, [0.24, 0.84], [0, 145]);
  const innerRingRotate = useTransform(progress, [0.24, 0.84], [0, -95]);
  const mainKnobRollY = useTransform(progress, [0.24, 0.84], ["0%", "-42%"]);
  const fineKnobRollY = useTransform(progress, [0.24, 0.84], ["0%", "-55%"]);
  const glassGlareOpacity = useTransform(
    progress,
    [0, 0.34, 0.62, 0.76],
    [0.75, 0.9, 0.7, 0]
  );
  const darkFilterOpacity = useTransform(
    progress,
    [0, 0.3, 0.52, 0.68],
    [1, 0.92, 0.16, 0]
  );
  const edgeFeatherOpacity = useTransform(
    progress,
    [0, 0.56, 0.74],
    [1, 0.85, 0]
  );

  const isDark = mounted ? resolvedTheme === "dark" : true;

  if (prefersReduced) {
    return (
      <>
        {hero}
        <div className="bg-[#ECE9E2] dark:bg-[#101014]">{aboutIntro}</div>
      </>
    );
  }

  return (
    <div ref={stageRef} className="relative h-[260vh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Layer 1 (z-10): Hero Section — Single Instance, Zero Hidden Clone */}
        <motion.div
          ref={heroLayerRef}
          style={{
            scale: heroScale,
            x: heroX,
            y: heroY,
            rotate: heroRotate,
            opacity: heroOpacity,
            transformOrigin: `${pinGeom.originX}px ${pinGeom.originY}px`,
          }}
          className="relative z-10 h-full w-full will-change-transform"
        >
          {hero}
        </motion.div>

        {/* Layer 2 (z-20): UNIFIED LIVE MICROSCOPE + ABOUT PORTAL (Single Instance!) */}
        <motion.div
          style={{
            scale: portalScale,
            x: portalX,
            y: portalY,
            rotate: portalRotate,
            clipPath: portalClipPath,
            opacity: pinGeom.ready ? 1 : 0,
          }}
          className={`absolute inset-0 z-20 origin-center overflow-hidden will-change-transform ${
            aboutInteractive ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          {/* Sub-Layer A: THE REAL ABOUT SECTION — Starts Hidden Behind Pitch-Black Optical Barrel, Then Emerges! */}
          <div className="absolute inset-0 z-10 bg-[#07080B]">
            <motion.div
              ref={aboutLayerRef}
              style={{
                opacity: aboutOpacity,
                scale: aboutScale,
                x: aboutX,
                y: aboutY,
                rotate: aboutRotate,
                transformOrigin: `${targetGeom.originX}px ${targetGeom.originY}px`,
              }}
              className="h-full w-full bg-[#ECE9E2] will-change-transform dark:bg-[#101014]"
            >
              {aboutIntro}
            </motion.div>
          </div>

          {/* Sub-Layer B: LIVE 3D LAB BENCH + FROM CELLS / TO CODE + INFINITE-RESOLUTION VECTOR MICROSCOPE */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: maskOpacity }}
            className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
          >
            <motion.div
              style={{
                scale: maskScale,
                rotate: maskRotate,
                transformOrigin: "50% 49%",
              }}
              className="relative aspect-video min-h-full min-w-full shrink-0 will-change-transform"
            >
              {/* Render ONLY the Active Theme's Alpha-Optimized Lab Bench Image */}
              <Image
                src={
                  isDark
                    ? "/images/lab-bench-dark-socket-masked.png"
                    : "/images/lab-bench-light-socket-masked.png"
                }
                alt="3D laboratory bench"
                fill
                priority
                quality={85}
                sizes="100vw"
                className="object-cover"
              />

              {/* Monumental Diagonal 3D Typography UNDER the Vector Microscope (Zero Expensive Mask Pass!) */}
              <motion.div
                style={{ opacity: sloganOpacity }}
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden select-none"
              >
                <motion.div
                  style={{ scale: sloganScale }}
                  className="grid grid-cols-2 items-center gap-x-[31vw] gap-y-[4.2vw] -rotate-[13deg] will-change-transform"
                >
                  <motion.p
                    style={{
                      x: leftWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-right whitespace-nowrap text-[clamp(2.2rem,5.8vw,5.4rem)] leading-[0.88] font-bold tracking-[-0.03em] text-[#141519]/90 uppercase will-change-transform dark:text-[#F4F4F5]/90"
                  >
                    FROM
                  </motion.p>

                  <motion.p
                    style={{
                      x: rightWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-left whitespace-nowrap text-[clamp(2.2rem,5.8vw,5.4rem)] leading-[0.88] font-bold tracking-[-0.03em] text-[#141519]/90 uppercase will-change-transform dark:text-[#F4F4F5]/90"
                  >
                    CELLS
                  </motion.p>

                  <motion.p
                    style={{
                      x: leftWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-right whitespace-nowrap text-[clamp(2.2rem,5.8vw,5.4rem)] leading-[0.88] font-bold tracking-[-0.03em] text-[#141519]/90 uppercase will-change-transform dark:text-[#F4F4F5]/90"
                  >
                    TO
                  </motion.p>

                  <motion.p
                    style={{
                      x: rightWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-left whitespace-nowrap text-[clamp(2.2rem,5.8vw,5.4rem)] leading-[0.88] font-bold tracking-[-0.03em] text-[#141519]/90 uppercase will-change-transform dark:text-[#F4F4F5]/90"
                  >
                    CODE
                  </motion.p>
                </motion.div>
              </motion.div>

              {/* Infinite-Resolution 3D-Shaded Vector Microscope */}
              <div className="pointer-events-none absolute top-[52.8%] left-[50%] z-20 aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2">
                <VectorMicroscope
                  outerRingRotate={outerRingRotate}
                  innerRingRotate={innerRingRotate}
                  mainKnobRollY={mainKnobRollY}
                  fineKnobRollY={fineKnobRollY}
                  darkFilterOpacity={darkFilterOpacity}
                  edgeFeatherOpacity={edgeFeatherOpacity}
                  glassGlareOpacity={glassGlareOpacity}
                />
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
