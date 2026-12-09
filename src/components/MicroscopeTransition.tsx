"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import dynamic from "next/dynamic";
import { VectorMicroscope } from "./VectorMicroscope";
import {
  MilestonesDnaInteractiveOverlay,
  MilestonesReducedFallback,
} from "./Milestones";

const CellDnaCanvas = dynamic(
  () => import("./CellDnaCanvas").then((m) => m.CellDnaCanvas),
  { ssr: false }
);
import type { HeroPortalRoute } from "./Hero";
import type { MilestoneCategoryId } from "@/data/portfolio";

interface MicroscopeTransitionProps {
  hero: React.ReactNode;
  aboutIntro: React.ReactNode;
  selectedRoute: HeroPortalRoute;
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
  selectedRoute,
}: MicroscopeTransitionProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const heroLayerRef = useRef<HTMLDivElement>(null);
  const aboutLayerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [aboutInteractive, setAboutInteractive] = useState(false);
  const [activeBond, setActiveBond] = useState<MilestoneCategoryId | null>(null);
  const [cellGpuActive, setCellGpuActive] = useState(true);

  const [pinGeom, setPinGeom] = useState({
    ready: false,
    originX: 250,
    originY: 540,
    dx: 450,
    dy: -90,
    startScale: 0.14,
    zoomScale: 7.0,
    clipInsetY: 0,
    clipInsetX: 0,
    pinRadius: 52,
  });

  const [cellPinGeom, setCellPinGeom] = useState({
    ready: false,
    originX: 460,
    originY: 540,
    dx: 240,
    dy: -90,
    startScale: 0.14,
    zoomScale: 7.0,
    clipInsetY: 0,
    clipInsetX: 0,
    pinRadius: 52,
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

      // 2. Measure BOTH real Hero pinned portals (ABOUT Microscope + MILESTONES Live 3D Cell)
      const heroRoot = heroLayerRef.current;
      if (heroRoot) {
        const rootW = heroRoot.offsetWidth || window.innerWidth;
        const rootH = heroRoot.offsetHeight || window.innerHeight;

        const computePin = (selector: string) => {
          const pinned = heroRoot.querySelector<HTMLElement>(selector);
          if (!pinned) return null;
          const p = measureUntransformedRect(pinned, heroRoot);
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
          return {
            ready: true,
            originX: pinCenterX,
            originY: pinCenterY,
            dx: rootW * 0.5 - pinCenterX,
            dy: rootH * 0.5 - pinCenterY,
            startScale,
            zoomScale,
            clipInsetX: Math.max(
              0,
              ((scaledViewW - actualW) / (2 * scaledViewW)) * 100
            ),
            clipInsetY: Math.max(
              0,
              ((scaledViewH - actualH) / (2 * scaledViewH)) * 100
            ),
            pinRadius: Math.min(68, Math.max(16, Math.round(8 / Math.max(startScale, 0.08)))),
          };
        };

        const g1 = computePin("#hero-pinned-lab");
        const g2 = computePin("#hero-pinned-cell");
        if (g1) setPinGeom(g1);
        if (g2) setCellPinGeom(g2);
      }
    };

    measure();
    const raf = requestAnimationFrame(measure);
    const timer = setTimeout(measure, 250);
    const ro =
      typeof ResizeObserver !== "undefined" && heroLayerRef.current
        ? new ResizeObserver(measure)
        : null;
    if (ro && heroLayerRef.current) ro.observe(heroLayerRef.current);
    if (ro && aboutLayerRef.current) ro.observe(aboutLayerRef.current);
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [selectedRoute]);

  const { scrollYProgress: rawProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  // Always-mounted transition progress: forced cleanly to 0 in default "skills" scroll mode
  const portalRawProgress = useMotionValue(0);

  useEffect(() => {
    const syncVisibility = (latest: number) => {
      if (selectedRoute === "skills") {
        document.documentElement.removeAttribute("data-hide-navbar");
        setAboutInteractive(false);
        portalRawProgress.set(0);
        setCellGpuActive(window.scrollY <= window.innerHeight * 0.9);
      } else if (selectedRoute === "about") {
        const clamped = window.scrollY <= 4 ? 0 : latest;
        portalRawProgress.set(clamped);
        if (clamped === 0) progress.jump(0);
        if (clamped < 0.82) {
          document.documentElement.setAttribute("data-hide-navbar", "true");
          setAboutInteractive(false);
        } else {
          document.documentElement.removeAttribute("data-hide-navbar");
          setAboutInteractive(true);
        }
        setCellGpuActive(clamped < 0.14);
      } else {
        const clamped = window.scrollY <= 4 ? 0 : latest;
        portalRawProgress.set(clamped);
        if (clamped === 0) progress.jump(0);
        document.documentElement.removeAttribute("data-hide-navbar");
        setAboutInteractive(false);
        setCellGpuActive(clamped <= 0.96);
      }
    };

    syncVisibility(rawProgress.get());
    const unsubscribe = rawProgress.on("change", syncVisibility);
    const onScrollSkills = () => {
      if (selectedRoute === "skills") {
        setCellGpuActive(window.scrollY <= window.innerHeight * 0.9);
      }
    };
    window.addEventListener("scroll", onScrollSkills, { passive: true });
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", onScrollSkills);
      document.documentElement.removeAttribute("data-hide-navbar");
    };
  }, [rawProgress, portalRawProgress, selectedRoute]);

  const progress = useSpring(portalRawProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.42,
  });

  // Keep progress snapped cleanly at 0 when entering "skills" or snapping Home
  useEffect(() => {
    if (selectedRoute === "skills") {
      portalRawProgress.set(0);
      progress.jump(0);
    }
  }, [selectedRoute, portalRawProgress, progress]);

  // Synchronously snap spring back to 0 during seamless Kalam-to-Hero handoff so Sham's face never replays at top
  useEffect(() => {
    const onSnapHome = () => {
      rawProgress.set(0);
      portalRawProgress.set(0);
      progress.jump(0);
    };
    window.addEventListener("portfolio:snap-home", onSnapHome);
    return () => window.removeEventListener("portfolio:snap-home", onSnapHome);
  }, [rawProgress, portalRawProgress, progress]);

  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

  // PHASE 1 (0.00 -> 0.24): Exact Exponential Ratio-Locked Zoom (0px drift on Pin #1 or Pin #2!)
  const aboutHeroScale = useTransform(progress, (p) => {
    const t = clamp01(p / 0.24);
    return Math.pow(pinGeom.zoomScale, t);
  });
  const aboutHeroX = useTransform(progress, [0, 0.24], [0, pinGeom.dx]);
  const aboutHeroY = useTransform(progress, [0, 0.24], [0, pinGeom.dy]);
  const aboutHeroRotate = useTransform(progress, [0, 0.24], [0, 3.5]);

  const cellHeroScale = useTransform(progress, (p) => {
    const t = clamp01(p / 0.24);
    return Math.pow(cellPinGeom.zoomScale, t);
  });
  const cellHeroX = useTransform(progress, [0, 0.24], [0, cellPinGeom.dx]);
  const cellHeroY = useTransform(progress, [0, 0.24], [0, cellPinGeom.dy]);
  const cellHeroRotate = useTransform(progress, [0, 0.24], [0, -3.2]);

  const heroOpacity = useTransform(progress, [0, 0.08, 0.16], [1, 1, 0]);

  // PORTAL 1 (Live Microscope): In "about" zooms out of Pin #1; in "milestones" fades out cleanly on Hero
  const portalScale = useTransform(progress, (p) => {
    const t = clamp01(p / 0.24);
    const hs = Math.pow(pinGeom.zoomScale, t);
    return pinGeom.startScale * hs;
  });
  const portalX = useTransform(progress, [0, 0.24], [-pinGeom.dx, 0]);
  const portalY = useTransform(progress, [0, 0.24], [-pinGeom.dy, 0]);
  const portalRotate = useTransform(progress, [0, 0.24], [-3.5, 0]);
  const portalClipX = useTransform(progress, (p) => {
    const openT = clamp01((p - 0.16) / 0.08);
    return pinGeom.clipInsetX * (1 - openT);
  });
  const portalClipY = useTransform(progress, (p) => {
    const openT = clamp01((p - 0.16) / 0.08);
    return pinGeom.clipInsetY * (1 - openT);
  });
  const portalRadius = useTransform(
    progress,
    [0, 0.16, 0.24],
    [pinGeom.pinRadius, pinGeom.pinRadius, 0]
  );
  const portalClipPath = useMotionTemplate`inset(${portalClipY}% ${portalClipX}% ${portalClipY}% ${portalClipX}% round ${portalRadius}px)`;

  // PORTAL 2 (Live 3D Cell): In "milestones" zooms out of Pin #2 directly into 3D Cell -> Vertical DNA; in "about" fades cleanly out on Hero
  const cellPortalScale = useTransform(progress, (p) => {
    const t = clamp01(p / 0.24);
    const hs = Math.pow(cellPinGeom.zoomScale, t);
    return cellPinGeom.startScale * hs;
  });
  const cellPortalX = useTransform(progress, [0, 0.24], [-cellPinGeom.dx, 0]);
  const cellPortalY = useTransform(progress, [0, 0.24], [-cellPinGeom.dy, 0]);
  const cellPortalRotate = useTransform(progress, [0, 0.24], [3.2, 0]);
  const cellClipX = useTransform(progress, (p) => {
    const openT = clamp01((p - 0.16) / 0.08);
    return cellPinGeom.clipInsetX * (1 - openT);
  });
  const cellClipY = useTransform(progress, (p) => {
    const openT = clamp01((p - 0.16) / 0.08);
    return cellPinGeom.clipInsetY * (1 - openT);
  });
  const cellRadius = useTransform(
    progress,
    [0, 0.16, 0.24],
    [cellPinGeom.pinRadius, cellPinGeom.pinRadius, 0]
  );
  const cellPortalClipPath = useMotionTemplate`inset(${cellClipY}% ${cellClipX}% ${cellClipY}% ${cellClipX}% round ${cellRadius}px)`;
  const cellInternalProgress = useTransform(progress, [0.24, 1.0], [0, 1]);
  const cellWhiteBloomOpacity = useTransform(
    cellInternalProgress,
    [0.7, 0.88],
    [0, 1]
  );
  const cellWhiteBloomScale = useTransform(
    cellInternalProgress,
    [0.64, 0.9],
    [0.4, 1.8]
  );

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
        {selectedRoute === "about" ? (
          <div className="bg-[#ECE9E2] dark:bg-[#101014]">{aboutIntro}</div>
        ) : selectedRoute === "milestones" ? (
          <MilestonesReducedFallback />
        ) : null}
      </>
    );
  }

  const isSkills = selectedRoute === "skills";
  const isAbout = selectedRoute === "about";
  const isMilestones = selectedRoute === "milestones";
  const activePinOrigin = isAbout ? pinGeom : cellPinGeom;

  return (
    <div
      ref={stageRef}
      data-portal-stage=""
      className={`relative ${
        isSkills ? "min-h-[100svh]" : isAbout ? "h-[260vh]" : "h-[340vh]"
      }`}
    >
      <div
        className={
          isSkills
            ? "relative min-h-[100svh] w-full overflow-x-clip"
            : "sticky top-0 h-[100svh] w-full overflow-hidden"
        }
      >
        {/* Layer 1 (z-10): Hero Section — Dual Clickable Live Portals */}
        <motion.div
          ref={heroLayerRef}
          style={{
            scale: isAbout ? aboutHeroScale : cellHeroScale,
            x: isAbout ? aboutHeroX : cellHeroX,
            y: isAbout ? aboutHeroY : cellHeroY,
            rotate: isAbout ? aboutHeroRotate : cellHeroRotate,
            opacity: heroOpacity,
            transformOrigin: `${activePinOrigin.originX}px ${activePinOrigin.originY}px`,
          }}
          className={
            isSkills
              ? "relative z-10 min-h-[100svh] w-full"
              : "relative z-10 h-full w-full"
          }
        >
          {hero}
        </motion.div>

        {/* Layer 2A Host (z-20): Follows Pin #2 Hero zoom when idle so Microscope stays welded inside Frame #1 */}
        <motion.div
          style={{
            scale: isAbout ? 1 : cellHeroScale,
            x: isAbout ? 0 : cellHeroX,
            y: isAbout ? 0 : cellHeroY,
            rotate: isAbout ? 0 : cellHeroRotate,
            opacity: isAbout ? 1 : heroOpacity,
            transformOrigin: `${cellPinGeom.originX}px ${cellPinGeom.originY}px`,
          }}
          className={`absolute inset-0 z-20 will-change-transform ${
            isAbout && aboutInteractive
              ? "pointer-events-auto"
              : "pointer-events-none"
          }`}
        >
          {/* Layer 2A: LIVE MICROSCOPE PORTAL (Pinned inside ABOUT Frame #1 -> expands when ABOUT chosen) */}
          <motion.div
            style={{
              scale: isAbout ? portalScale : pinGeom.startScale,
              x: isAbout ? portalX : -pinGeom.dx,
              y: isAbout ? portalY : -pinGeom.dy,
              rotate: isAbout ? portalRotate : -3.5,
              clipPath: isAbout
                ? portalClipPath
                : `inset(${pinGeom.clipInsetY}% ${pinGeom.clipInsetX}% ${pinGeom.clipInsetY}% ${pinGeom.clipInsetX}% round ${pinGeom.pinRadius}px)`,
              opacity: pinGeom.ready ? 1 : 0,
            }}
            className="absolute inset-0 origin-center overflow-hidden will-change-transform"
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

              {/* Subtle Center Studio Rim So Vector Microscope Stands Out on Dark Mobile Pins */}
              {isDark && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[52.8%] left-[50%] z-10 h-[34%] w-[19%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.16)_0%,rgba(255,255,255,0.06)_38%,transparent_72%)] sm:h-[44%] sm:w-[32%] lg:h-[58%] lg:w-[48%]"
                />
              )}

              {/* Monumental Diagonal 3D Typography UNDER the Vector Microscope (Zero Expensive Mask Pass!) */}
              <motion.div
                style={{ opacity: sloganOpacity }}
                className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden select-none"
              >
                <motion.div
                  style={{ scale: sloganScale }}
                  className="grid grid-cols-2 items-center gap-x-[158px] gap-y-4 -rotate-[13deg] will-change-transform sm:gap-x-[25vw] sm:gap-y-[3.8vw] lg:gap-x-[31vw] lg:gap-y-[4.2vw]"
                >
                  <motion.p
                    style={{
                      x: leftWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-right whitespace-nowrap text-[1.15rem] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase will-change-transform sm:text-[clamp(1.7rem,4vw,4.6rem)] lg:text-[clamp(2rem,5vw,4.6rem)] dark:text-[#F4F4F5]/90"
                  >
                    FROM
                  </motion.p>

                  <motion.p
                    style={{
                      x: rightWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-left whitespace-nowrap text-[1.15rem] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase will-change-transform sm:text-[clamp(1.7rem,4vw,4.6rem)] lg:text-[clamp(2rem,5vw,4.6rem)] dark:text-[#F4F4F5]/90"
                  >
                    CELLS
                  </motion.p>

                  <motion.p
                    style={{
                      x: leftWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-right whitespace-nowrap text-[1.15rem] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase will-change-transform sm:text-[clamp(1.7rem,4vw,4.6rem)] lg:text-[clamp(2rem,5vw,4.6rem)] dark:text-[#F4F4F5]/90"
                  >
                    TO
                  </motion.p>

                  <motion.p
                    style={{
                      x: rightWordsX,
                      textShadow:
                        "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                    }}
                    className="font-display text-left whitespace-nowrap text-[1.15rem] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase will-change-transform sm:text-[clamp(1.7rem,4vw,4.6rem)] lg:text-[clamp(2rem,5vw,4.6rem)] dark:text-[#F4F4F5]/90"
                  >
                    CODE
                  </motion.p>
                </motion.div>
              </motion.div>

              {/* Infinite-Resolution 3D-Shaded Vector Microscope */}
              <div className="pointer-events-none absolute top-[52.8%] left-[50%] z-20 aspect-square w-[13.5%] -translate-x-1/2 -translate-y-1/2 sm:w-[28%] lg:w-[44%]">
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
        </motion.div>

        {/* Layer 2B Host (z-20): Follows Pin #1 Hero zoom when idle so 3D Cell stays welded inside Frame #2 */}
        <motion.div
          style={{
            scale: isAbout ? aboutHeroScale : 1,
            x: isAbout ? aboutHeroX : 0,
            y: isAbout ? aboutHeroY : 0,
            rotate: isAbout ? aboutHeroRotate : 0,
            opacity: isAbout ? heroOpacity : 1,
            transformOrigin: `${pinGeom.originX}px ${pinGeom.originY}px`,
          }}
          className="pointer-events-none absolute inset-0 z-20 will-change-transform"
        >
          {/* Layer 2B: LIVE 3D CELL PORTAL (Always Live Inside MILESTONES Pin #2 -> Expands Direct When MILESTONES Chosen!) */}
          <motion.div
            style={{
              scale: isAbout ? cellPinGeom.startScale : cellPortalScale,
              x: isAbout ? -cellPinGeom.dx : cellPortalX,
              y: isAbout ? -cellPinGeom.dy : cellPortalY,
              rotate: isAbout ? 3.2 : cellPortalRotate,
              clipPath: isAbout
                ? `inset(${cellPinGeom.clipInsetY}% ${cellPinGeom.clipInsetX}% ${cellPinGeom.clipInsetY}% ${cellPinGeom.clipInsetX}% round ${cellPinGeom.pinRadius}px)`
                : cellPortalClipPath,
              opacity: cellPinGeom.ready ? 1 : 0,
            }}
            className="pointer-events-none absolute inset-0 origin-center overflow-hidden bg-[#06070B] will-change-transform"
          >
            <CellDnaCanvas
              progress={cellInternalProgress}
              isDark={isDark}
              selectedBond={activeBond}
              paused={!cellGpuActive}
            />

            {/* White-to-White Seamless Background Dissolve at End of Clockwise 3D Bond Zoom */}
            {isMilestones && activeBond && (
              <>
                <motion.div
                  aria-hidden="true"
                  style={{
                    opacity: cellWhiteBloomOpacity,
                    scale: cellWhiteBloomScale,
                  }}
                  className="pointer-events-none absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--canvas)_30%,transparent_72%)]"
                />
                <motion.div
                  aria-hidden="true"
                  style={{ opacity: cellWhiteBloomOpacity }}
                  className="pointer-events-none absolute inset-0 bg-[var(--canvas)]"
                />
              </>
            )}
          </motion.div>
        </motion.div>

        {/* Layer 3 (z-30): Interactive Vertical DNA MILESTONES & Exclusive Tab Controller */}
        <MilestonesDnaInteractiveOverlay
          cellProgress={cellInternalProgress}
          stageRawProgress={portalRawProgress}
          activeBond={activeBond}
          onSelectBond={setActiveBond}
          stageContainerRef={stageRef}
          isActive={isMilestones}
        />
      </div>
    </div>
  );
}
