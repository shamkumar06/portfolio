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
  type MotionValue,
} from "framer-motion";
import {
  Wifi,
  Bluetooth,
  BatteryCharging,
  Volume2,
  FileText,
  ArrowLeft,
  Compass,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { VectorMicroscope } from "@/components/VectorMicroscope";
import { RESUME_PDF_URL } from "@/data/portfolio";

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

function ScrollWord({
  word,
  range,
  progress,
}: {
  word: string;
  range: [number, number];
  progress: MotionValue<number>;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [10, 0]);

  return (
    <motion.span
      style={{ opacity, y }}
      className="mr-[0.28em] inline-block will-change-transform"
    >
      {word}
    </motion.span>
  );
}

function ScrollWordReveal({
  text,
  className,
  startOffset = 0,
  endOffset = 1,
  progress,
}: {
  text: string;
  className?: string;
  startOffset?: number;
  endOffset?: number;
  progress: MotionValue<number>;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return <p className={className}>{text}</p>;
  }

  const span = endOffset - startOffset;

  return (
    <p className={className}>
      {words.map((word, idx) => {
        const start = startOffset + (idx / words.length) * span * 0.85;
        const end = Math.min(1, start + (span / words.length) * 3.2);
        return (
          <ScrollWord
            key={`${word}-${idx}`}
            word={word}
            range={[start, end]}
            progress={progress}
          />
        );
      })}
    </p>
  );
}

export function AboutIntro() {
  return (
    <div
      id="about"
      className="flex h-full w-full items-center justify-center px-2 py-3 sm:px-4 sm:py-4"
    >
      {/* Full-Viewport Laptop Screen Mockup (Desktop/Tablet) + Mobile Device Frame (Phone) */}
      <div className="w-full sm:w-[min(96vw,calc((100svh-44px)*1.75))]">
        {/* Laptop Display Lid */}
        <div className="flex flex-col rounded-[1.6rem] border border-black/20 bg-[#141519] p-1.5 shadow-[0_28px_70px_-18px_rgba(0,0,0,0.36)] sm:h-[calc(100svh-52px)] sm:rounded-t-[1.6rem] sm:rounded-b-xl sm:p-2.5 dark:border-white/15 dark:bg-[#111216] dark:shadow-[0_34px_85px_-18px_rgba(0,0,0,0.9)]">
          {/* Inner Screen Display */}
          <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-[1.25rem] border border-black/10 bg-[#F6F5F2] sm:rounded-[1.05rem] dark:border-white/[0.06] dark:bg-[#0D0E12]">
            {/* Realistic OS Top Menu Bar */}
            <div className="flex items-center justify-between border-b border-black/[0.07] bg-black/[0.03] px-3.5 py-1.5 text-[10px] text-[var(--ink-muted)] sm:px-5 sm:py-2 dark:border-white/[0.07] dark:bg-white/[0.03]">
              <div className="flex items-center gap-2">
                <div className="hidden items-center gap-1.5 sm:flex">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F56]/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FFBD2E]/85" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#27C93F]/85" />
                </div>
                <span className="font-mono text-[10px] font-medium tracking-wide text-[var(--ink)] sm:ml-1.5">
                  sham.bio / about
                </span>
                <a
                  href={RESUME_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => {
                    if (RESUME_PDF_URL === "#") e.preventDefault();
                  }}
                  className="pointer-events-auto ml-1 inline-flex items-center gap-1 rounded-full border border-black/10 bg-black/[0.04] px-2.5 py-0.5 font-mono text-[9px] font-medium text-[var(--ink)] transition-colors hover:bg-black/10 dark:border-white/12 dark:bg-white/[0.06] dark:hover:bg-white/15"
                >
                  <FileText className="h-2.5 w-2.5" />
                  <span>Resume</span>
                </a>
              </div>

              {/* Center Webcam / Dynamic Island */}
              <div className="flex items-center gap-1.5 rounded-full bg-[#111216] px-3 py-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-zinc-700 ring-1 ring-white/15" />
                <span className="hidden h-1 w-1 rounded-full bg-emerald-500/80 sm:inline-block" />
              </div>

              {/* Right: Bluetooth, Wi-Fi, Volume, Battery Charging */}
              <div className="flex items-center gap-2 font-mono text-[10px] text-[var(--ink-muted)] sm:gap-2.5">
                <Bluetooth className="h-3 w-3" aria-hidden="true" />
                <Wifi className="h-3 w-3" aria-hidden="true" />
                <Volume2 className="hidden h-3 w-3 sm:inline-block" aria-hidden="true" />
                <span className="inline-flex items-center gap-1 text-[var(--ink)]">
                  <BatteryCharging className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                  <span>96%</span>
                </span>
              </div>
            </div>

            {/* Screen Body — Safely Centered With my-auto (Zero Top/Bottom Clipping & Zero Scrollbar!) */}
            <div className="relative flex flex-1 flex-col overflow-y-auto px-4 py-4 sm:px-8 sm:py-5 lg:px-12 lg:py-6">
              <div className="my-auto grid w-full grid-cols-1 items-center gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-10">
                {/* Left Column — Heading + Uneven Sculpted Organic Portrait */}
                <div className="flex flex-row items-center gap-4 sm:gap-5 lg:col-span-4 lg:flex-col lg:items-start lg:gap-0">
                  <div className="min-w-0 flex-1 lg:w-full">
                    <span className="font-mono text-[9.5px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase sm:text-[10.5px]">
                      Who I Am
                    </span>
                    <h2 className="font-display mt-0.5 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-[2.6rem] xl:text-5xl">
                      About
                    </h2>
                    <p className="mt-1 font-mono text-[10px] leading-snug text-[var(--ink-subtle)] sm:text-[11px]">
                      Biotechnology Engineering ·{" "}
                      <span className="font-semibold text-[#DC2626] dark:text-[#FF3B30]">
                        Prathyusha Engineering College
                      </span>
                    </p>
                  </div>

                  {/* Uneven Sculpted Organic Portrait — Exact Target of Microscope Zoom */}
                  <div className="relative shrink-0 lg:mt-5">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-1.5 translate-x-1.5 translate-y-1.5 rounded-[44%_56%_48%_52%/52%_42%_58%_48%] bg-black/[0.06] dark:bg-white/[0.06]"
                    />
                    <div
                      id="about-portrait-target"
                      className="group relative w-[108px] overflow-hidden rounded-[38%_62%_56%_44%/44%_36%_64%_56%] border border-black/10 bg-white/30 shadow-lg shadow-black/15 sm:w-[165px] lg:w-[min(230px,27svh)] xl:w-[min(270px,31svh)] dark:border-white/15 dark:bg-white/[0.04] dark:shadow-black/60"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden">
                        <Image
                          src="/images/sham-about-portrait.jpg"
                          alt="Sham Kumar G portrait"
                          fill
                          quality={85}
                          sizes="(max-width: 640px) 220px, 400px"
                          className="object-cover object-[50%_18%] transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "radial-gradient(80% 50% at 24% 12%, rgba(255,255,255,0.26) 0%, transparent 55%)",
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column — Full Bio Scaled to Viewport Height so Every Word Fits Cleanly! */}
                <div className="space-y-2.5 sm:space-y-3.5 lg:col-span-8">
                  <p className="font-display text-[15px] leading-[1.3] font-semibold tracking-tight text-[var(--ink)] sm:text-xl lg:text-[clamp(1.15rem,2.35svh,1.65rem)] lg:leading-[1.26]">
                    Hi!! I&apos;m Sham Kumar G, a Biotechnology Engineering
                    student @{" "}
                    <span className="text-[#DC2626] dark:text-[#FF3B30]">
                      Prathyusha Engineering College
                    </span>
                    , passionate about Bioinformatics, Computational Biology,
                    AI-driven biotechnology, and interdisciplinary innovation.
                  </p>

                  <p className="text-[11.5px] leading-[1.64] text-[var(--ink-muted)] sm:text-sm sm:leading-[1.7] lg:text-[clamp(0.84rem,1.75svh,1.04rem)] lg:leading-[1.68]">
                    As I approach the final phase of my undergraduate journey, I
                    look forward to connecting with like-minded individuals,
                    exchanging ideas, and embracing new opportunities with
                    curiosity and confidence. Driven by a passion for continuous
                    learning and exploration, I seek to broaden my perspectives
                    while navigating the evolving intersection of wet-lab
                    biology and computational sciences. My interests extend to
                    Machine Learning, IoT, and biological data analysis, with a
                    particular focus on integrating computational approaches
                    with experimental biology to contribute to advancements in
                    drug discovery and computational biotechnology.
                  </p>

                  <p className="font-display text-xs leading-relaxed font-medium text-[var(--ink)] sm:text-[15px] lg:text-[clamp(0.92rem,1.95svh,1.15rem)]">
                    I enjoy learning, building, experimenting, and collaborating
                    across domains where biology meets intelligent technology.
                  </p>
                </div>
              </div>
            </div>

            {/* Subtle Phone Home Indicator (Mobile Only) */}
            <div className="flex justify-center pb-2 sm:hidden">
              <span className="h-1 w-24 rounded-full bg-black/20 dark:bg-white/25" />
            </div>
          </div>
        </div>

        {/* Sleek Thin Brushed-Aluminum Bottom Chin Lip (Desktop/Tablet Only) */}
        <div
          aria-hidden="true"
          className="relative mx-auto hidden h-3 w-[104%] -translate-x-[2%] rounded-b-2xl bg-gradient-to-b from-[#D4D4D8] via-[#A1A1AA] to-[#71717A] shadow-[0_14px_30px_-8px_rgba(0,0,0,0.35)] sm:block dark:from-[#3F3F46] dark:via-[#27272A] dark:to-[#18181B]"
        >
          <div className="mx-auto h-1.5 w-20 rounded-b-full bg-black/20 dark:bg-black/50" />
        </div>
      </div>
    </div>
  );
}

/**
 * Closing Tribute — Flows seamlessly on pure scroll right below the Laptop About Screen:
 * Scroll past "What I Learnt" -> zooms into Dr. A.P.J. Abdul Kalam's portrait ->
 * Vector Microscope eyepiece locks around Dr. Kalam's face & pulls back out onto the Lab Bench ->
 * shrinks seamlessly back into Pin #1 (ABOUT) on the Hero Home screen!
 */
export function AboutTribute({
  onSnapHome,
}: {
  onSnapHome?: () => void;
} = {}) {
  const tributeStageRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const kalamFrameRef = useRef<HTMLDivElement>(null);
  const previewHeroRef = useRef<HTMLDivElement>(null);
  const snapTriggeredRef = useRef(false);
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  const [kalamGeom, setKalamGeom] = useState({
    ready: false,
    originX: 800,
    originY: 380,
    dx: -280,
    dy: 0,
  });

  const [pinGeom, setPinGeom] = useState({
    ready: false,
    originX: 250,
    originY: 540,
    dx: 450,
    dy: -90,
    startScale: 0.14,
    zoomScale: 7.0,
    clipInsetX: 0,
    clipInsetY: 0,
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const measure = () => {
      const stageEl = stickyRef.current;
      const frameEl = kalamFrameRef.current;
      if (stageEl && frameEl) {
        const sRect = stageEl.getBoundingClientRect();
        const fRect = frameEl.getBoundingClientRect();
        if (fRect.width > 0 && fRect.height > 0 && sRect.width > 0) {
          // Focus squarely on Dr. Kalam's face (~36% from top) & align to VectorMicroscope eyepiece Y (49%)
          const originX = fRect.left - sRect.left + fRect.width * 0.5;
          const originY = fRect.top - sRect.top + fRect.height * 0.36;
          setKalamGeom({
            ready: true,
            originX,
            originY,
            dx: sRect.width * 0.5 - originX,
            dy: sRect.height * 0.49 - originY,
          });
        }
      }

      const heroRoot = previewHeroRef.current;
      if (heroRoot) {
        const rootW = heroRoot.offsetWidth || window.innerWidth;
        const rootH = heroRoot.offsetHeight || window.innerHeight;
        const pinned = heroRoot.querySelector<HTMLElement>('[data-pin="lab"]');
        if (pinned) {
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
          setPinGeom({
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
          });
        }
      }
    };

    measure();
    const t1 = setTimeout(measure, 250);
    const ro =
      typeof ResizeObserver !== "undefined" && stickyRef.current
        ? new ResizeObserver(measure)
        : null;
    if (ro && stickyRef.current) ro.observe(stickyRef.current);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t1);
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  // Entrance timeline while scrolling into Tribute
  const { scrollYProgress: entranceRaw } = useScroll({
    target: tributeStageRef,
    offset: ["start 88%", "start 10%"],
  });
  const tributeProgress = useSpring(entranceRaw, {
    stiffness: 110,
    damping: 20,
    mass: 0.5,
  });

  // Sticky reverse journey: Kalam Face -> Microscope Eyepiece -> Lab Bench -> Hero Pin #1
  const { scrollYProgress: zoomRaw } = useScroll({
    target: tributeStageRef,
    offset: ["start start", "end end"],
  });
  const zoomProgress = useSpring(zoomRaw, {
    stiffness: 115,
    damping: 24,
    mass: 0.42,
  });

  // Handoff seamlessly back to Hero (scrollY = 0) once Pin #1 settles onto Hero
  useEffect(() => {
    const unsub = zoomProgress.on("change", (latest) => {
      if (latest < 0.72) {
        snapTriggeredRef.current = false;
      }
      if (latest >= 0.94 && !snapTriggeredRef.current && zoomRaw.get() >= 0.93) {
        snapTriggeredRef.current = true;
        onSnapHome?.();
      }
    });
    return () => unsub();
  }, [zoomProgress, zoomRaw, onSnapHome]);

  const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
  const isDark = mounted ? resolvedTheme === "dark" : true;

  const dividerScaleX = useTransform(tributeProgress, [0, 0.45], [0, 1]);
  const quoteEnterX = useTransform(tributeProgress, [0, 0.7], [-70, 0]);
  const attrOpacity = useTransform(tributeProgress, [0.55, 0.92], [0, 1]);
  const attrY = useTransform(tributeProgress, [0.55, 0.92], [14, 0]);
  const printOpacity = useTransform(tributeProgress, [0, 0.35], [0, 1]);
  const printEnterScale = useTransform(tributeProgress, [0, 0.72], [0.93, 1]);

  // STEP 1 (0.14 -> 0.36): Zoom IN on Dr. Kalam's portrait (1 -> 2.15) centered on his face
  // STEP 2 (0.36 -> 0.72): Exact same portrait scales gently down inside VectorMicroscope eyepiece (2.15 -> 0.58)
  const kalamStageScale = useTransform(
    zoomProgress,
    [0, 0.14, 0.36, 0.54, 0.72],
    [1, 1, 2.25, 1.65, 0.72]
  );
  const kalamStageX = useTransform(
    zoomProgress,
    [0, 0.14, 0.36],
    [0, 0, kalamGeom.dx]
  );
  const kalamStageY = useTransform(
    zoomProgress,
    [0, 0.14, 0.36],
    [0, 0, kalamGeom.dy]
  );
  const kalamStageRotate = useTransform(
    zoomProgress,
    [0, 0.14, 0.36],
    [0, 0, 1.5]
  );
  const quoteExitOpacity = useTransform(zoomProgress, [0.14, 0.28], [1, 0]);
  const quoteExitX = useTransform(zoomProgress, [0.14, 0.3], [0, -90]);
  const scrollCueOpacity = useTransform(zoomProgress, [0, 0.12, 0.24], [1, 1, 0]);

  // Sub-Layer B (VectorMicroscope + Lab Bench): starts at 8.5x (hole wider than viewport), closes onto Kalam -> 1x bench
  const maskVisibleOpacity = useTransform(zoomProgress, [0.3, 0.34], [0, 1]);
  const maskScale = useTransform(
    zoomProgress,
    [0.34, 0.48, 0.61, 0.72],
    [8.5, 3.2, 1.42, 1]
  );
  const maskRotate = useTransform(
    zoomProgress,
    [0.34, 0.48, 0.61, 0.72],
    [-34, -22, -9, 0]
  );
  const sloganOpacity = useTransform(zoomProgress, [0.44, 0.58], [0, 1]);
  const sloganScale = useTransform(zoomProgress, [0.44, 0.72], [1.28, 1]);
  const leftWordsX = useTransform(zoomProgress, [0.44, 0.72], ["-8%", "0%"]);
  const rightWordsX = useTransform(zoomProgress, [0.44, 0.72], ["8%", "0%"]);

  const outerRingRotate = useTransform(zoomProgress, [0.34, 0.72], [145, 0]);
  const innerRingRotate = useTransform(zoomProgress, [0.34, 0.72], [-95, 0]);
  const mainKnobRollY = useTransform(zoomProgress, [0.34, 0.72], ["-42%", "0%"]);
  const fineKnobRollY = useTransform(zoomProgress, [0.34, 0.72], ["-55%", "0%"]);
  const glassGlareOpacity = useTransform(
    zoomProgress,
    [0.34, 0.48, 0.64, 0.72],
    [0, 0.7, 0.9, 0.75]
  );
  const darkFilterOpacity = useTransform(
    zoomProgress,
    [0.34, 0.48, 0.64, 0.74],
    [0, 0.16, 0.76, 0.94]
  );
  const edgeFeatherOpacity = useTransform(zoomProgress, [0.34, 0.56], [0, 1]);

  // STEP 3 (0.72 -> 0.92): Lab Bench + Microscope Shrinks Smoothly Into Pin #1 on Hero Home
  const portalScale = useTransform(zoomProgress, (p) => {
    const t = clamp01((p - 0.72) / 0.2);
    return Math.pow(pinGeom.zoomScale, 1 - t) * pinGeom.startScale;
  });
  const portalX = useTransform(zoomProgress, [0.72, 0.92], [0, -pinGeom.dx]);
  const portalY = useTransform(zoomProgress, [0.72, 0.92], [0, -pinGeom.dy]);
  const portalRotate = useTransform(zoomProgress, [0.72, 0.92], [0, -3.5]);
  const portalClipX = useTransform(zoomProgress, (p) => {
    const closeT = clamp01((p - 0.72) / 0.08);
    return pinGeom.clipInsetX * closeT;
  });
  const portalClipY = useTransform(zoomProgress, (p) => {
    const closeT = clamp01((p - 0.72) / 0.08);
    return pinGeom.clipInsetY * closeT;
  });
  const portalRadius = useTransform(zoomProgress, [0.72, 0.8, 0.92], [0, 52, 52]);
  const portalClipPath = useMotionTemplate`inset(${portalClipY}% ${portalClipX}% ${portalClipY}% ${portalClipX}% round ${portalRadius}px)`;

  const heroOpacity = useTransform(zoomProgress, [0.69, 0.73], [0, 1]);
  const heroScale = useTransform(zoomProgress, (p) => {
    const t = clamp01((p - 0.72) / 0.2);
    return Math.pow(pinGeom.zoomScale, 1 - t);
  });
  const heroX = useTransform(zoomProgress, [0.72, 0.92], [pinGeom.dx, 0]);
  const heroY = useTransform(zoomProgress, [0.72, 0.92], [pinGeom.dy, 0]);
  const heroRotate = useTransform(zoomProgress, [0.72, 0.92], [3.5, 0]);

  return (
    <section
      ref={tributeStageRef}
      id="about-tribute"
      aria-label="What I Learnt and Inspiration"
      className={
        prefersReduced
          ? "relative overflow-x-clip bg-[#ECE9E2] py-20 dark:bg-[#101014]"
          : "relative h-[300vh] overflow-x-clip bg-[#ECE9E2] dark:bg-[#101014]"
      }
    >
      <div
        ref={stickyRef}
        className={
          prefersReduced
            ? "mx-auto max-w-6xl px-5 sm:px-8"
            : "sticky top-0 h-[100svh] w-full overflow-hidden"
        }
      >
        {/* LAYER 1 (z-10): Hero Home Screen Emerging Around Pin #1 (Reverse of Hero Phase 1) */}
        {!prefersReduced && (
          <motion.div
            ref={previewHeroRef}
            aria-hidden="true"
            style={{
              scale: heroScale,
              x: heroX,
              y: heroY,
              rotate: heroRotate,
              opacity: heroOpacity,
              transformOrigin: `${pinGeom.originX}px ${pinGeom.originY}px`,
            }}
            className="pointer-events-none absolute inset-0 z-10 bg-[var(--canvas)]"
          >
            <Hero previewOnly selectedRoute="about" />
          </motion.div>
        )}

        {/* LAYER 2 (z-20): Single Unified Kalam Portrait -> Enclosed by VectorMicroscope -> Shrinks Into Hero Pin #1 */}
        <motion.div
          style={
            prefersReduced
              ? {}
              : {
                  scale: portalScale,
                  x: portalX,
                  y: portalY,
                  rotate: portalRotate,
                  clipPath: portalClipPath,
                }
          }
          className={
            prefersReduced
              ? "w-full"
              : "pointer-events-none absolute inset-0 z-20 origin-center overflow-hidden bg-[#ECE9E2] dark:bg-[#101014]"
          }
        >
          {/* Sub-Layer A: ONE Single Quote + Dr. Kalam Archival Print (Zero Duplicate Portrait!) */}
          <motion.div
            style={
              prefersReduced
                ? {}
                : {
                    scale: kalamStageScale,
                    x: kalamStageX,
                    y: kalamStageY,
                    rotate: kalamStageRotate,
                    transformOrigin: `${kalamGeom.originX}px ${kalamGeom.originY}px`,
                  }
            }
            className={
              prefersReduced
                ? "w-full"
                : "pointer-events-none absolute inset-0 z-10 flex items-center"
            }
          >
            <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
              <motion.div
                style={
                  prefersReduced
                    ? {}
                    : {
                        scaleX: dividerScaleX,
                        transformOrigin: "left",
                        opacity: quoteExitOpacity,
                      }
                }
                className="h-px w-full bg-[var(--hairline-strong)]"
              />

              <div className="mt-10 grid grid-cols-1 items-center gap-10 sm:mt-14 lg:grid-cols-12 lg:gap-12">
                <motion.div
                  style={
                    prefersReduced
                      ? {}
                      : { x: quoteEnterX, opacity: quoteExitOpacity }
                  }
                  className="order-2 lg:order-1 lg:col-span-7"
                >
                  <motion.div style={prefersReduced ? {} : { x: quoteExitX }}>
                    <span className="font-mono text-xs tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
                      What I Learnt
                    </span>

                    <div className="mt-5">
                      <ScrollWordReveal
                        text="“Don't just practice a skill; when a problem is deemed impossible, become the Meaning for the solution. Your name should be the world's only hope. That 🔥 AURA 💙 of absolute mastery doesn't just build trust — it makes the impossible look like a warm-up.”"
                        progress={tributeProgress}
                        startOffset={0.08}
                        endOffset={0.92}
                        className="font-display text-2xl leading-[1.34] font-semibold tracking-tight text-[var(--ink)] sm:text-3xl sm:leading-[1.3]"
                      />
                    </div>

                    <motion.p
                      style={
                        prefersReduced ? {} : { opacity: attrOpacity, y: attrY }
                      }
                      className="mt-4 font-mono text-sm font-semibold tracking-wider text-[var(--ink)] sm:text-base"
                    >
                      - Sham
                    </motion.p>

                    <motion.p
                      style={
                        prefersReduced ? {} : { opacity: attrOpacity, y: attrY }
                      }
                      className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base"
                    >
                      Guided by Dr. A.P.J. Abdul Kalam&apos;s enduring vision of
                      multidisciplinary science and engineering serving humanity.
                    </motion.p>

                    {!prefersReduced && (
                      <motion.p
                        style={{ opacity: scrollCueOpacity }}
                        className="mt-8 font-mono text-[11px] tracking-[0.18em] text-[var(--ink-subtle)] uppercase"
                      >
                        Scroll through eyepiece · Return Home ↓
                      </motion.p>
                    )}
                  </motion.div>
                </motion.div>

                <div className="order-1 mx-auto w-full max-w-[260px] sm:max-w-[300px] lg:order-2 lg:col-span-5 lg:ml-auto lg:max-w-[330px]">
                  <div ref={kalamFrameRef} id="tribute-kalam-frame">
                    <motion.div
                      style={
                        prefersReduced
                          ? {}
                          : {
                              opacity: printOpacity,
                              scale: printEnterScale,
                            }
                      }
                    >
                      <div className="-rotate-1.5 rounded-3xl bg-[#F5F2EB] p-4 shadow-2xl shadow-black/15 ring-1 ring-black/10 sm:p-5 dark:shadow-black/75 dark:ring-white/15">
                        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-[#F5F2EB]">
                          <Image
                            src="/images/apj-kalam-sketch.jpg"
                            alt="Illustration of Dr. A.P.J. Abdul Kalam — You have to dream before your dreams can come true."
                            fill
                            sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 330px"
                            className="object-contain mix-blend-multiply"
                          />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Sub-Layer B: Infinite-Resolution Vector Microscope + Lab Bench Enclosing Dr. Kalam's Portrait */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: maskVisibleOpacity }}
              className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center overflow-hidden"
            >
              <motion.div
                style={{
                  scale: maskScale,
                  rotate: maskRotate,
                  transformOrigin: "50% 49%",
                }}
                className="relative aspect-video min-h-full min-w-full shrink-0"
              >
                <Image
                  src={
                    isDark
                      ? "/images/lab-bench-dark-socket-masked.png"
                      : "/images/lab-bench-light-socket-masked.png"
                  }
                  alt="3D laboratory bench"
                  fill
                  quality={85}
                  sizes="100vw"
                  className="object-cover"
                />

                {/* Monumental FROM CELLS TO CODE Typography */}
                <motion.div
                  style={{ opacity: sloganOpacity }}
                  className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden select-none"
                >
                  <motion.div
                    style={{ scale: sloganScale }}
                    className="grid w-full max-w-[1440px] -rotate-[7deg] grid-cols-2 items-center gap-x-[24vw] gap-y-[1.8vw] px-6 sm:gap-x-[22vw] md:gap-x-[20vw]"
                  >
                    <motion.p
                      style={{
                        x: leftWordsX,
                        textShadow:
                          "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                      }}
                      className="font-display text-right whitespace-nowrap text-[clamp(2rem,5vw,4.6rem)] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase dark:text-[#F4F4F5]/90"
                    >
                      FROM
                    </motion.p>
                    <motion.p
                      style={{
                        x: rightWordsX,
                        textShadow:
                          "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                      }}
                      className="font-display text-left whitespace-nowrap text-[clamp(2rem,5vw,4.6rem)] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase dark:text-[#F4F4F5]/90"
                    >
                      CELLS
                    </motion.p>
                    <motion.p
                      style={{
                        x: leftWordsX,
                        textShadow:
                          "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                      }}
                      className="font-display text-right whitespace-nowrap text-[clamp(2rem,5vw,4.6rem)] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase dark:text-[#F4F4F5]/90"
                    >
                      TO
                    </motion.p>
                    <motion.p
                      style={{
                        x: rightWordsX,
                        textShadow:
                          "0 2px 0 rgba(255,255,255,0.25), 0 5px 0 rgba(0,0,0,0.16), 0 14px 24px rgba(0,0,0,0.22)",
                      }}
                      className="font-display text-left whitespace-nowrap text-[clamp(2rem,5vw,4.6rem)] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase dark:text-[#F4F4F5]/90"
                    >
                      CODE
                    </motion.p>
                  </motion.div>
                </motion.div>

                {/* Vector Microscope Eyepiece */}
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
          )}
        </motion.div>
      </div>
    </section>
  );
}

/**
 * Streamlined Mobile-First About + Dr. Kalam Tribute View (< 768px):
 * Zero simulated desktop laptop bezel, zero 8.5x SVG mask zoom, zero per-word MotionValue overhead,
 * and 100% native touch scrolling at locked 60 fps.
 */
export function MobileAboutView({
  onBackHome,
  onOpenMilestones,
}: {
  onBackHome: () => void;
  onOpenMilestones: () => void;
}) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id="about"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.93, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto min-h-screen max-w-2xl px-4 pt-4 pb-24"
    >
      {/* Compact Sticky Mobile Top Bar */}
      <div className="sticky top-3 z-30 mb-6 flex items-center justify-between gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]/95 px-2.5 py-1.5 shadow-md">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink)] active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home</span>
        </button>

        <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
          About · Bio
        </span>

        <button
          type="button"
          onClick={onOpenMilestones}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--ink)] px-3 py-1.5 font-mono text-[10.5px] font-medium text-[var(--canvas)] active:scale-95"
        >
          <Compass className="h-3 w-3" />
          <span>Milestones</span>
        </button>
      </div>

      {/* Full-Bleed Readable Editorial Bio Card */}
      <article className="editorial-card rounded-3xl p-5">
        <div className="flex items-center gap-4">
          <div className="relative w-[96px] shrink-0 overflow-hidden rounded-[38%_62%_56%_44%/44%_36%_64%_56%] border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] shadow-md">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src="/images/sham-about-portrait.jpg"
                alt="Sham Kumar G portrait"
                fill
                priority
                quality={85}
                sizes="192px"
                className="object-cover object-[50%_18%]"
              />
            </div>
          </div>

          <div className="min-w-0 flex-1">
            <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
              Who I Am
            </span>
            <h2 className="font-display mt-0.5 text-2xl font-bold tracking-tight text-[var(--ink)]">
              About
            </h2>
            <p className="mt-1 font-mono text-[11px] leading-snug text-[var(--ink-muted)]">
              Biotechnology Engineering ·{" "}
              <span className="font-semibold text-[#DC2626] dark:text-[#FF3B30]">
                Prathyusha Engineering College
              </span>
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-3.5">
          <p className="font-display text-[17px] leading-[1.35] font-semibold tracking-tight text-[var(--ink)]">
            Hi!! I&apos;m Sham Kumar G, a Biotechnology Engineering student @{" "}
            <span className="text-[#DC2626] dark:text-[#FF3B30]">
              Prathyusha Engineering College
            </span>
            , passionate about Bioinformatics, Computational Biology, AI-driven
            biotechnology, and interdisciplinary innovation.
          </p>

          <p className="text-[14px] leading-relaxed text-[var(--ink-muted)]">
            As I approach the final phase of my undergraduate journey, I look
            forward to connecting with like-minded individuals, exchanging ideas,
            and embracing new opportunities with curiosity and confidence.
            Driven by a passion for continuous learning and exploration, I seek
            to broaden my perspectives while navigating the evolving intersection
            of wet-lab biology and computational sciences. My interests extend to
            Machine Learning, IoT, and biological data analysis, with a
            particular focus on integrating computational approaches with
            experimental biology to contribute to advancements in drug discovery
            and computational biotechnology.
          </p>

          <p className="font-display text-sm leading-relaxed font-medium text-[var(--ink)]">
            I enjoy learning, building, experimenting, and collaborating across
            domains where biology meets intelligent technology.
          </p>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[var(--hairline)] pt-4">
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (RESUME_PDF_URL === "#") e.preventDefault();
            }}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink)]"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Open Resume</span>
          </a>
        </div>
      </article>

      {/* Inspiration & Dr. A.P.J. Abdul Kalam Tribute */}
      <article className="mt-6 rounded-3xl border border-[var(--hairline)] bg-[#ECE9E2] p-5 dark:bg-[#14151B]">
        <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
          What I Learnt · Inspiration
        </span>

        <div className="mx-auto mt-4 w-full max-w-[230px]">
          <div className="-rotate-1 rounded-2xl bg-[#F5F2EB] p-3 shadow-lg ring-1 ring-black/10">
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F5F2EB]">
              <Image
                src="/images/apj-kalam-sketch.jpg"
                alt="Illustration of Dr. A.P.J. Abdul Kalam"
                fill
                sizes="230px"
                className="object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>

        <blockquote className="font-display mt-5 text-lg leading-snug font-semibold tracking-tight text-[var(--ink)]">
          “Don&apos;t just practice a skill; when a problem is deemed impossible,
          become the Meaning for the solution. Your name should be the
          world&apos;s only hope. That 🔥 AURA 💙 of absolute mastery doesn&apos;t
          just build trust — it makes the impossible look like a warm-up.”
        </blockquote>

        <p className="mt-3 font-mono text-xs font-semibold tracking-wider text-[var(--ink)]">
          - Sham
        </p>

        <p className="mt-3 text-xs leading-relaxed text-[var(--ink-muted)]">
          Guided by Dr. A.P.J. Abdul Kalam&apos;s enduring vision of
          multidisciplinary science and engineering serving humanity.
        </p>
      </article>
    </motion.section>
  );
}
