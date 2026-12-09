"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { VectorMicroscope } from "./VectorMicroscope";

const EASE_CINEMATIC: [number, number, number, number] = [0.16, 1, 0.3, 1];
const NAME_CHARS = "G. Sham Kumar".split("");

function Bubbling3DName({ prefersReduced }: { prefersReduced: boolean | null }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <motion.h1
      initial={
        prefersReduced
          ? false
          : { y: "105%", letterSpacing: "0.04em", opacity: 0 }
      }
      animate={{ y: "0%", letterSpacing: "-0.03em", opacity: 1 }}
      transition={{ duration: 1.25, delay: 0.08, ease: EASE_CINEMATIC }}
      onMouseLeave={() => setHoveredIdx(null)}
      style={{ perspective: 900 }}
      className="font-display inline-flex whitespace-nowrap text-[1.9rem] leading-[1.12] font-bold tracking-tight text-[var(--ink)] select-none sm:text-[2.65rem] lg:text-[2.8rem] xl:text-[3.3rem]"
      aria-label="G. Sham Kumar"
    >
      {NAME_CHARS.map((char, idx) => {
        const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
        const isExact = dist === 0;
        const isNear = dist === 1;
        const isOuter = dist === 2;

        const targetScale = prefersReduced
          ? 1
          : isExact
            ? 1.28
            : isNear
              ? 1.14
              : isOuter
                ? 1.05
                : 1;

        const targetY = prefersReduced
          ? 0
          : isExact
            ? -14
            : isNear
              ? -7
              : isOuter
                ? -2
                : 0;

        const targetRotateX = prefersReduced
          ? 0
          : isExact
            ? -16
            : isNear
              ? -8
              : 0;

        const targetRotateY =
          prefersReduced || hoveredIdx === null
            ? 0
            : isExact
              ? 0
              : idx < hoveredIdx
                ? -10
                : 10;

        return (
          <motion.span
            key={`${char}-${idx}`}
            onMouseEnter={() => setHoveredIdx(idx)}
            animate={{
              scale: targetScale,
              y: targetY,
              rotateX: targetRotateX,
              rotateY: targetRotateY,
            }}
            transition={{
              type: "spring",
              stiffness: 340,
              damping: 14,
              mass: 0.45,
            }}
            style={{
              transformStyle: "preserve-3d",
              display: "inline-block",
              textShadow: isExact
                ? "0 14px 24px rgba(0, 0, 0, 0.22)"
                : isNear
                  ? "0 8px 14px rgba(0, 0, 0, 0.12)"
                  : "none",
            }}
            className="cursor-default will-change-transform"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        );
      })}
    </motion.h1>
  );
}

function PushpinNail({
  animatePin = false,
  delay = 0.55,
}: {
  animatePin?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      aria-hidden="true"
      initial={animatePin ? { y: -12, scale: 1.28 } : false}
      animate={animatePin ? { y: 0, scale: 1 } : undefined}
      transition={
        animatePin
          ? { type: "spring", stiffness: 360, damping: 16, delay }
          : undefined
      }
      className="pointer-events-none absolute -top-2.5 left-1/2 z-30 h-4 w-4 -translate-x-1/2"
    >
      <div className="absolute top-2.5 left-1 h-3 w-3 rounded-full bg-black/35 blur-[2px]" />
      <div className="mx-auto h-1.5 w-1 rounded-b-full bg-gradient-to-b from-zinc-400 to-zinc-700" />
      <div
        className="-mt-2.5 h-4 w-4 rounded-full border border-white/40 shadow-md"
        style={{
          background:
            "radial-gradient(circle at 32% 28%, #E4E4E7 0%, #71717A 45%, #27272A 100%)",
        }}
      />
    </motion.div>
  );
}

/**
 * Rich Desktop-Grade Mobile Preview for Pin #1 (ABOUT):
 * Renders the real 3D Lab Bench + FROM CELLS TO CODE + infinite-resolution VectorMicroscope
 * without mounting the heavy 260vh SVG-mask scroll stage.
 */
function MobileBenchPinPreview({ isDark }: { isDark: boolean }) {
  const zeroNum = useMotionValue(0);
  const zeroStr = useMotionValue("0%");
  const darkFilter = useMotionValue(0.95);
  const edgeFeather = useMotionValue(1);
  const glare = useMotionValue(0.75);

  return (
    <div
      aria-hidden="true"
      className="relative h-full w-full overflow-hidden select-none"
    >
      <Image
        src={
          isDark
            ? "/images/lab-bench-dark-socket-masked.png"
            : "/images/lab-bench-light-socket-masked.png"
        }
        alt=""
        fill
        sizes="320px"
        className="object-cover"
      />

      {/* Diagonal 3D FROM CELLS / TO CODE Typography Under VectorMicroscope */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
        <div className="grid grid-cols-2 items-center gap-x-[5.8rem] gap-y-1.5 -rotate-[13deg] font-display text-[15px] leading-[0.88] font-bold tracking-[-0.04em] text-[#141519]/90 uppercase dark:text-[#F4F4F5]/92">
          <span
            className="text-right"
            style={{
              textShadow:
                "0 1px 0 rgba(255,255,255,0.25), 0 3px 8px rgba(0,0,0,0.28)",
            }}
          >
            FROM
          </span>
          <span
            className="text-left"
            style={{
              textShadow:
                "0 1px 0 rgba(255,255,255,0.25), 0 3px 8px rgba(0,0,0,0.28)",
            }}
          >
            CELLS
          </span>
          <span
            className="text-right"
            style={{
              textShadow:
                "0 1px 0 rgba(255,255,255,0.25), 0 3px 8px rgba(0,0,0,0.28)",
            }}
          >
            TO
          </span>
          <span
            className="text-left"
            style={{
              textShadow:
                "0 1px 0 rgba(255,255,255,0.25), 0 3px 8px rgba(0,0,0,0.28)",
            }}
          >
            CODE
          </span>
        </div>
      </div>

      {/* Real Full 3D-Shaded VectorMicroscope */}
      <div className="pointer-events-none absolute top-[52.8%] left-[50%] z-20 aspect-square w-[46%] -translate-x-1/2 -translate-y-1/2">
        <VectorMicroscope
          outerRingRotate={zeroNum}
          innerRingRotate={zeroNum}
          mainKnobRollY={zeroStr}
          fineKnobRollY={zeroStr}
          darkFilterOpacity={darkFilter}
          edgeFeatherOpacity={edgeFeather}
          glassGlareOpacity={glare}
        />
      </div>
    </div>
  );
}

/**
 * Rich Desktop-Grade Mobile Preview for Pin #2 (MILESTONES):
 * Multi-layered volumetric 3D-shaded Eukaryotic Cell membrane, geodesic wireframe lattice,
 * amber mitochondria capsules, cyan vesicles, nuclear envelope, and twisted 3D DNA helix.
 */
function MobileCellPinPreview() {
  const rungs = [-24, -18, -12, -6, 0, 6, 12, 18, 24];

  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#06070B]"
      style={{
        background:
          "radial-gradient(circle at 50% 50%, rgba(16,185,129,0.28) 0%, rgba(6,182,212,0.12) 44%, rgba(6,7,11,1) 78%)",
      }}
    >
      <svg viewBox="0 0 240 135" className="h-full w-full">
        <defs>
          <radialGradient id="mobMembrane" cx="38%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#34D399" stopOpacity="0.28" />
            <stop offset="55%" stopColor="#059669" stopOpacity="0.16" />
            <stop offset="88%" stopColor="#047857" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.06" />
          </radialGradient>
          <radialGradient id="mobNucleus" cx="36%" cy="32%" r="68%">
            <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#7C3AED" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#4C1D95" stopOpacity="0.48" />
          </radialGradient>
          <linearGradient id="mobMito" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCD34D" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <radialGradient id="mobVesicle" cx="32%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#A5F3FC" />
            <stop offset="55%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#164E63" />
          </radialGradient>
          <linearGradient id="mobStrandA" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6EE7B7" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <linearGradient id="mobStrandB" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="50%" stopColor="#06B6D4" />
            <stop offset="100%" stopColor="#0E7490" />
          </linearGradient>
        </defs>

        {/* Outer Volumetric Phospholipid Cell Sphere */}
        <circle cx="120" cy="67.5" r="56" fill="url(#mobMembrane)" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1.2" />
        {/* Outer Specular Rim Arc */}
        <path d="M 76 36 A 52 52 0 0 1 154 27" fill="none" stroke="#A7F3D0" strokeOpacity="0.4" strokeWidth="1.4" strokeLinecap="round" />

        {/* Geodesic Cell Membrane Faceted Wireframe Lattice */}
        <g stroke="#34D399" strokeOpacity="0.22" strokeWidth="0.7" fill="none">
          <polygon points="120,13 158,28 173,67 158,107 120,122 82,107 67,67 82,28" />
          <polygon points="120,24 148,40 156,67 148,95 120,111 92,95 84,67 92,40" />
          <line x1="120" y1="13" x2="120" y2="24" />
          <line x1="158" y1="28" x2="148" y2="40" />
          <line x1="173" y1="67" x2="156" y2="67" />
          <line x1="158" y1="107" x2="148" y2="95" />
          <line x1="120" y1="122" x2="120" y2="111" />
          <line x1="82" y1="107" x2="92" y2="95" />
          <line x1="67" y1="67" x2="84" y2="67" />
          <line x1="82" y1="28" x2="92" y2="40" />
          <line x1="82" y1="28" x2="148" y2="40" />
          <line x1="158" y1="28" x2="156" y2="67" />
          <line x1="158" y1="107" x2="120" y2="111" />
          <line x1="82" y1="107" x2="84" y2="67" />
        </g>

        {/* Cytoplasmic Organelles: Shaded Mitochondria Capsules */}
        <g transform="translate(80 45) rotate(-28)">
          <rect x="-8" y="-3.5" width="16" height="7" rx="3.5" fill="url(#mobMito)" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="0.6" />
          <path d="M -5 0 Q -3 -2 -1 0 T 3 0 T 6 0" fill="none" stroke="#78350F" strokeOpacity="0.6" strokeWidth="0.8" />
        </g>
        <g transform="translate(159 86) rotate(24)">
          <rect x="-8" y="-3.5" width="16" height="7" rx="3.5" fill="url(#mobMito)" stroke="#FDE68A" strokeOpacity="0.45" strokeWidth="0.6" />
          <path d="M -5 0 Q -3 -2 -1 0 T 3 0 T 6 0" fill="none" stroke="#78350F" strokeOpacity="0.6" strokeWidth="0.8" />
        </g>
        <g transform="translate(155 43) rotate(36)">
          <rect x="-7" y="-3" width="14" height="6" rx="3" fill="url(#mobMito)" opacity="0.92" />
        </g>
        <g transform="translate(83 92) rotate(18)">
          <rect x="-6.5" y="-2.8" width="13" height="5.6" rx="2.8" fill="url(#mobMito)" opacity="0.88" />
        </g>

        {/* Cytoplasmic Cyan Vesicle Spheres */}
        <circle cx="94" cy="108" r="3.2" fill="url(#mobVesicle)" />
        <circle cx="145" cy="107" r="2.8" fill="url(#mobVesicle)" />
        <circle cx="166" cy="64" r="3.4" fill="url(#mobVesicle)" />
        <circle cx="72" cy="68" r="2.9" fill="url(#mobVesicle)" />
        <circle cx="128" cy="24" r="2.6" fill="url(#mobVesicle)" />

        {/* Inner Violet Nuclear Envelope + Geodesic Wireframe */}
        <circle cx="120" cy="67.5" r="28" fill="url(#mobNucleus)" stroke="#A78BFA" strokeOpacity="0.65" strokeWidth="1.2" />
        <g stroke="#C4B5FD" strokeOpacity="0.32" strokeWidth="0.65" fill="none">
          <polygon points="120,40 140,48 148,67.5 140,87 120,95 100,87 92,67.5 100,48" />
          <ellipse cx="120" cy="67.5" rx="27" ry="11" transform="rotate(-22 120 67.5)" />
          <ellipse cx="120" cy="67.5" rx="27" ry="11" transform="rotate(28 120 67.5)" />
        </g>

        {/* Molecular 3D DNA Double Helix Core Inside Nucleus */}
        <g>
          {rungs.map((dy, i) => {
            const y = 67.5 + dy;
            const phase = (dy / 26) * Math.PI * 1.45;
            const span = Math.sin(phase) * 10.5;
            return (
              <g key={i}>
                <line
                  x1={120 - span}
                  y1={y}
                  x2={120 + span}
                  y2={y}
                  stroke="#A78BFA"
                  strokeOpacity="0.82"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <circle cx={120 - span} cy={y} r="1.6" fill="#6EE7B7" />
                <circle cx={120 + span} cy={y} r="1.6" fill="#67E8F9" />
              </g>
            );
          })}
          <path
            d="M 111 41 C 132 50, 108 62, 120 67.5 C 132 73, 108 85, 129 94"
            fill="none"
            stroke="url(#mobStrandB)"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M 129 41 C 108 50, 132 62, 120 67.5 C 108 73, 132 85, 111 94"
            fill="none"
            stroke="url(#mobStrandA)"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

export type HeroPortalRoute = "about" | "milestones" | "skills";

export function Hero({
  selectedRoute = "skills",
  onSelectRoute,
  previewOnly = false,
  suppressIntro = false,
  lightweightPins = false,
}: {
  selectedRoute?: HeroPortalRoute;
  onSelectRoute?: (route: HeroPortalRoute) => void;
  previewOnly?: boolean;
  suppressIntro?: boolean;
  lightweightPins?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoContainerRef = useRef<HTMLDivElement>(null);
  const diveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [enteringRoute, setEnteringRoute] = useState<
    "about" | "milestones" | null
  >(null);
  const skipIntro =
    Boolean(prefersReduced) || previewOnly || suppressIntro || lightweightPins;
  const isDark = mounted ? resolvedTheme === "dark" : true;

  useEffect(() => {
    setMounted(true);
    return () => {
      if (diveTimerRef.current) clearTimeout(diveTimerRef.current);
    };
  }, []);

  const handlePortalTap = (route: "about" | "milestones") => {
    if (!lightweightPins || prefersReduced) {
      onSelectRoute?.(route);
      return;
    }
    if (enteringRoute) return;
    setEnteringRoute(route);
    diveTimerRef.current = setTimeout(() => {
      onSelectRoute?.(route);
    }, 410);
  };

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Hero normal scroll exit parallax on Portrait & Hint (Left Column stays welded 1:1 with live portals!)
  const isNormalScrollMode =
    selectedRoute === "skills" && !previewOnly && !prefersReduced;
  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  });
  const heroRightY = useTransform(smoothScrollProgress, [0, 0.9], [0, -28]);
  const heroRightScale = useTransform(
    smoothScrollProgress,
    [0.12, 0.9],
    [1, 0.94]
  );
  const heroRightOpacity = useTransform(
    smoothScrollProgress,
    [0.24, 0.92],
    [1, 0]
  );
  const scrollHintOpacity = useTransform(
    smoothScrollProgress,
    [0, 0.14],
    [1, 0]
  );

  // Subtle multi-layer scroll parallax
  const photoScrollY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);
  const solidBackScrollY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);

  // 3D interactive bubbling tilt & specular sheen on Photo
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const [photoHovered, setPhotoHovered] = useState(false);

  const springConfig = { stiffness: 180, damping: 16, mass: 0.65 };
  const smoothX = useSpring(pointerX, springConfig);
  const smoothY = useSpring(pointerY, springConfig);

  const rotateX = useTransform(smoothY, [0, 1], [13, -13]);
  const rotateY = useTransform(smoothX, [0, 1], [-14, 14]);
  const backdropShiftX = useTransform(smoothX, [0, 1], [14, -14]);
  const backdropShiftY = useTransform(smoothY, [0, 1], [12, -12]);
  const accentShiftX = useTransform(smoothX, [0, 1], [-16, 16]);
  const accentShiftY = useTransform(smoothY, [0, 1], [-12, 12]);
  const sheenX = useTransform(smoothX, [0, 1], [0, 100]);
  const sheenY = useTransform(smoothY, [0, 1], [0, 100]);
  const sheenBackground = useMotionTemplate`radial-gradient(circle at ${sheenX}% ${sheenY}%, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.06) 36%, transparent 68%)`;

  const handlePhotoMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !photoContainerRef.current) return;
    const rect = photoContainerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    pointerX.set(Math.max(0, Math.min(1, nx)));
    pointerY.set(Math.max(0, Math.min(1, ny)));
  };

  const handlePhotoLeave = () => {
    setPhotoHovered(false);
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  return (
    <section
      ref={sectionRef}
      id={previewOnly ? undefined : "top"}
      className="relative flex min-h-[100svh] items-center pt-10 pb-6 sm:pt-24 sm:pb-12"
    >
      {/* Hanging Spiderweb & Spider Decoration — Anchored to Top Edge (Auto Light & Dark) */}
      <motion.div
        aria-hidden="true"
        initial={skipIntro ? false : { opacity: 0, y: -44 }}
        animate={
          prefersReduced
            ? { opacity: 0.85, y: 0 }
            : {
                opacity: 0.85,
                y: 0,
                rotate: [-1.4, 1.4, -1.4],
              }
        }
        transition={{
          opacity: { duration: 1.2, delay: 0.15, ease: EASE_CINEMATIC },
          y: { duration: 1.35, delay: 0.15, ease: EASE_CINEMATIC },
          rotate: {
            duration: 7.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1.2,
          },
        }}
        style={{ transformOrigin: "top center" }}
        className="pointer-events-none absolute top-0 right-2 left-auto z-20 aspect-square w-[82px] select-none sm:right-auto sm:left-6 sm:w-[155px] lg:left-[47%] lg:w-[205px] lg:-translate-x-1/2 xl:w-[225px]"
      >
        <Image
          src="/images/spider-web-light.png"
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 82px, (max-width: 1024px) 155px, 225px"
          className="block object-contain object-top opacity-85 dark:hidden"
        />
        <Image
          src="/images/spider-web-dark.png"
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 82px, (max-width: 1024px) 155px, 225px"
          className="hidden object-contain object-top opacity-80 dark:block"
        />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-4 px-5 sm:gap-8 sm:px-8 lg:grid-cols-12 lg:gap-x-12 lg:gap-y-0">
        {/* Block 1 — Top on Mobile, Top-Left on Desktop: Welcome Copy, Name & Rule */}
        <div className="relative z-10 order-1 lg:col-start-1 lg:col-end-7 lg:row-start-1 lg:self-end">
          <motion.p
            initial={skipIntro ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.04, ease: EASE_CINEMATIC }}
            className="mb-1 pr-14 font-mono text-[10px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase sm:mb-1.5 sm:pr-0 sm:text-xs"
          >
            Welcome to my portfolio · Glad you&apos;re here
          </motion.p>

          <div className="py-0.5 sm:py-1">
            <Bubbling3DName prefersReduced={skipIntro} />
          </div>

          {/* Slow Expanding Architectural Rule */}
          <motion.div
            initial={skipIntro ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.28, ease: EASE_CINEMATIC }}
            style={{ transformOrigin: "left" }}
            className="mt-2 h-[1.5px] w-16 bg-[var(--ink)]/30 sm:mt-5 sm:w-28"
          />
        </div>

        {/* Block 3 — Bottom on Mobile, Bottom-Left on Desktop: Bio & Pinned Live Portals */}
        <div className="relative z-10 order-3 lg:col-start-1 lg:col-end-7 lg:row-start-2 lg:self-start">
          {/* Bio */}
          <motion.p
            initial={skipIntro ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.42, ease: EASE_CINEMATIC }}
            className="max-w-lg text-[16px] leading-[1.58] text-[var(--ink-muted)] sm:mt-6 sm:text-lg sm:leading-relaxed"
          >
            Biotechnology undergraduate advancing into Computational
            Biology—uniting wet-lab rigor, bio-instrumentation, and
            computational systems to build translational science with real human
            impact.
          </motion.p>

          <motion.p
            initial={skipIntro ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.54, ease: EASE_CINEMATIC }}
            className="mt-2.5 max-w-lg text-[13.5px] leading-relaxed text-[var(--ink-subtle)] sm:mt-3 sm:text-sm"
          >
            Step inside to explore my academic journey, interdisciplinary
            research, wet-lab training, and builds—from cells to code.
          </motion.p>

          {/* Side-by-Side (Desktop) / Stacked One-by-One Floating Paper Prints (Mobile) */}
          <motion.div
            initial={skipIntro ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE_CINEMATIC }}
            className="mt-7 md:mt-9"
          >
            <div className="flex flex-col items-center gap-8 md:flex-row md:flex-nowrap md:items-center md:gap-5">
              {/* Pin #1: ABOUT — Rolls/Flutters Through Air & Lands Pinned onto Board (Mobile) */}
              <div
                style={lightweightPins ? { perspective: 950 } : undefined}
                className="w-full max-w-[300px] md:w-auto md:max-w-none"
              >
                <motion.div
                  initial={
                    lightweightPins && !prefersReduced
                      ? {
                          opacity: 0,
                          x: -46,
                          y: -86,
                          scale: 0.72,
                          rotate: -38,
                          rotateX: 48,
                          rotateY: -30,
                        }
                      : false
                  }
                  whileInView={
                    lightweightPins && !prefersReduced
                      ? {
                          opacity: [0, 1, 1, 1],
                          x: [-46, 14, -4, 0],
                          y: [-86, -24, 5, 0],
                          scale: [0.72, 0.94, 1.03, 1],
                          rotate: [-38, 12, -5, -2.2],
                          rotateX: [48, -14, 5, 0],
                          rotateY: [-30, 14, -4, 0],
                        }
                      : undefined
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={
                    lightweightPins && !prefersReduced
                      ? {
                          duration: 0.95,
                          delay: 0.05,
                          times: [0, 0.45, 0.78, 1],
                          ease: [0.22, 1, 0.36, 1],
                        }
                      : undefined
                  }
                  style={
                    lightweightPins ? { transformOrigin: "50% 6%" } : undefined
                  }
                >
                  <motion.div
                    animate={
                      lightweightPins && !prefersReduced
                        ? enteringRoute === "about"
                          ? { y: -8, rotate: 0, scale: 1.09 }
                          : { y: [0, -3, 0], rotate: [-0.8, 1.4, -0.8], scale: 1 }
                        : undefined
                    }
                    transition={
                      enteringRoute === "about"
                        ? { duration: 0.32, ease: EASE_CINEMATIC }
                        : lightweightPins && !prefersReduced
                          ? {
                              duration: 5.2,
                              delay: 1.25,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                          : undefined
                    }
                    style={
                      lightweightPins ? { transformOrigin: "50% 6%" } : undefined
                    }
                  >
                    <button
                      type="button"
                      onClick={() => handlePortalTap("about")}
                      style={
                        lightweightPins
                          ? undefined
                          : {
                              transform: "rotate(-3.5deg)",
                              transformOrigin: "50% 43%",
                            }
                      }
                      className="group relative block w-full shrink-0 cursor-pointer text-left focus:outline-none active:scale-[0.98] md:inline-block md:w-auto"
                    >
                      <PushpinNail
                        animatePin={Boolean(lightweightPins && !prefersReduced)}
                        delay={0.55}
                      />
                  <div
                    className={`rounded-2xl bg-[#FAF8F4] p-2 pb-2.5 transition-all duration-300 md:rounded-xl md:p-1.5 md:pb-2 dark:bg-[#191B21] ${
                      selectedRoute === "about" || enteringRoute === "about"
                        ? "shadow-[0_24px_48px_-8px_rgba(0,0,0,0.4)] ring-2 ring-[var(--ink)] dark:shadow-[0_26px_52px_-8px_rgba(0,0,0,0.92)]"
                        : "opacity-95 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.28)] ring-1 ring-black/10 hover:opacity-100 dark:ring-white/15"
                    }`}
                  >
                    <div
                      id={previewOnly || lightweightPins ? undefined : "hero-pinned-lab"}
                      data-pin="lab"
                      className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#ECE9E2] md:w-[192px] md:rounded-lg dark:bg-[#0B0C10]"
                    >
                      {lightweightPins && !previewOnly && (
                        <MobileBenchPinPreview isDark={isDark} />
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-1 px-1.5 font-mono text-[10.5px] tracking-[0.12em] whitespace-nowrap uppercase md:mt-1.5 md:px-1 md:text-[8.5px]">
                      <span className="font-bold text-[var(--ink)]">ABOUT</span>
                      <span className="text-[var(--ink-subtle)]">
                        {lightweightPins
                          ? "TAP TO OPEN →"
                          : selectedRoute === "about"
                            ? "SCROLL ↓"
                            : "CLICK"}
                      </span>
                    </div>
                  </div>
                </button>
                  </motion.div>
                </motion.div>
              </div>

              {/* Pin #2: MILESTONES — Rolls/Flutters Through Air & Lands Pinned onto Board (Mobile) */}
              <div
                style={lightweightPins ? { perspective: 950 } : undefined}
                className="w-full max-w-[300px] md:w-auto md:max-w-none"
              >
                <motion.div
                  initial={
                    lightweightPins && !prefersReduced
                      ? {
                          opacity: 0,
                          x: 46,
                          y: -86,
                          scale: 0.72,
                          rotate: 38,
                          rotateX: 48,
                          rotateY: 30,
                        }
                      : false
                  }
                  whileInView={
                    lightweightPins && !prefersReduced
                      ? {
                          opacity: [0, 1, 1, 1],
                          x: [46, -14, 4, 0],
                          y: [-86, -24, 5, 0],
                          scale: [0.72, 0.94, 1.03, 1],
                          rotate: [38, -12, 5, 2.2],
                          rotateX: [48, -14, 5, 0],
                          rotateY: [30, -14, 4, 0],
                        }
                      : undefined
                  }
                  viewport={{ once: true, amount: 0.15 }}
                  transition={
                    lightweightPins && !prefersReduced
                      ? {
                          duration: 0.95,
                          delay: 0.18,
                          times: [0, 0.45, 0.78, 1],
                          ease: [0.22, 1, 0.36, 1],
                        }
                      : undefined
                  }
                  style={
                    lightweightPins ? { transformOrigin: "50% 6%" } : undefined
                  }
                >
                  <motion.div
                    animate={
                      lightweightPins && !prefersReduced
                        ? enteringRoute === "milestones"
                          ? { y: -8, rotate: 0, scale: 1.09 }
                          : { y: [0, -3, 0], rotate: [0.8, -1.4, 0.8], scale: 1 }
                        : undefined
                    }
                    transition={
                      enteringRoute === "milestones"
                        ? { duration: 0.32, ease: EASE_CINEMATIC }
                        : lightweightPins && !prefersReduced
                          ? {
                              duration: 5.9,
                              delay: 1.4,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }
                          : undefined
                    }
                    style={
                      lightweightPins ? { transformOrigin: "50% 6%" } : undefined
                    }
                  >
                    <button
                      type="button"
                      onClick={() => handlePortalTap("milestones")}
                      style={
                        lightweightPins
                          ? undefined
                          : {
                              transform: "rotate(3.2deg)",
                              transformOrigin: "50% 43%",
                            }
                      }
                      className="group relative block w-full shrink-0 cursor-pointer text-left focus:outline-none active:scale-[0.98] md:inline-block md:w-auto"
                    >
                      <PushpinNail
                        animatePin={Boolean(lightweightPins && !prefersReduced)}
                        delay={0.7}
                      />
                  <div
                    className={`rounded-2xl bg-[#FAF8F4] p-2 pb-2.5 transition-all duration-300 md:rounded-xl md:p-1.5 md:pb-2 dark:bg-[#191B21] ${
                      selectedRoute === "milestones" ||
                      enteringRoute === "milestones"
                        ? "shadow-[0_24px_48px_-8px_rgba(0,0,0,0.4)] ring-2 ring-[var(--ink)] dark:shadow-[0_26px_52px_-8px_rgba(0,0,0,0.92)]"
                        : "opacity-95 shadow-[0_18px_36px_-10px_rgba(0,0,0,0.28)] ring-1 ring-black/10 hover:opacity-100 dark:ring-white/15"
                    }`}
                  >
                    <div
                      id={previewOnly || lightweightPins ? undefined : "hero-pinned-cell"}
                      data-pin="cell"
                      className="relative aspect-video w-full overflow-hidden rounded-xl bg-[#06070B] md:w-[192px] md:rounded-lg"
                    >
                      {(previewOnly || lightweightPins) && (
                        <MobileCellPinPreview />
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-1 px-1.5 font-mono text-[10.5px] tracking-[0.12em] whitespace-nowrap uppercase md:mt-1.5 md:px-1 md:text-[8.5px]">
                      <span className="font-bold text-[var(--ink)]">
                        MILESTONES
                      </span>
                      <span className="text-[var(--ink-subtle)]">
                        {lightweightPins
                          ? "TAP TO OPEN →"
                          : selectedRoute === "milestones"
                            ? "SCROLL ↓"
                            : "CLICK"}
                      </span>
                    </div>
                  </div>
                </button>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            <p className="mt-3 text-center font-mono text-[10px] tracking-[0.14em] text-[var(--ink-subtle)] uppercase md:mt-3 md:text-left">
              {lightweightPins ? "(Tap Card to Dive Inside)" : "(Click & Scroll)"}
            </p>
          </motion.div>
        </div>

        {/* Block 2 — Middle on Mobile, Right Column Full Span on Desktop: 3D Interactive Photo */}
        <motion.div
          style={
            isNormalScrollMode
              ? {
                  y: heroRightY,
                  scale: heroRightScale,
                  opacity: heroRightOpacity,
                }
              : undefined
          }
          className="relative order-2 lg:col-start-7 lg:col-end-13 lg:row-start-1 lg:row-span-2 lg:self-center"
        >
          <div
            ref={photoContainerRef}
            onMouseMove={handlePhotoMove}
            onMouseEnter={() => setPhotoHovered(true)}
            onMouseLeave={handlePhotoLeave}
            className="relative isolate mx-auto w-full max-w-[330px] px-2 py-1 sm:max-w-[460px] sm:px-4 sm:py-4 lg:max-w-[540px]"
          >
            {/* Solid Offset Architectural Backdrop Shape (Strictly Behind at z-0) */}
            <motion.div
              aria-hidden="true"
              initial={
                skipIntro ? false : { opacity: 0, x: 24, y: -18, scale: 0.94 }
              }
              animate={{
                opacity: 1,
                scale: photoHovered && !prefersReduced ? 1.03 : 1,
              }}
              transition={{
                opacity: { duration: 1.3, delay: 0.25, ease: EASE_CINEMATIC },
                scale: { type: "spring", stiffness: 220, damping: 16 },
              }}
              style={
                prefersReduced
                  ? {}
                  : {
                      x: backdropShiftX,
                      y: photoHovered ? backdropShiftY : solidBackScrollY,
                    }
              }
              className="pointer-events-none absolute top-0 right-0 z-0 h-[78%] w-[78%] rounded-tl-[3.25rem] rounded-tr-[1.25rem] rounded-br-[3.25rem] rounded-bl-[1.25rem] bg-[#E5E0D5] sm:rounded-tl-[4.5rem] sm:rounded-br-[4.5rem] dark:bg-[#19191E]"
            />

            {/* Solid Offset Architectural Accent Block (Strictly Behind at z-0) */}
            <motion.div
              aria-hidden="true"
              initial={skipIntro ? false : { opacity: 0, x: -20, y: 18 }}
              animate={{
                opacity: 1,
                scale: photoHovered && !prefersReduced ? 1.06 : 1,
              }}
              transition={{
                opacity: { duration: 1.35, delay: 0.35, ease: EASE_CINEMATIC },
                scale: { type: "spring", stiffness: 240, damping: 15 },
              }}
              style={
                prefersReduced
                  ? {}
                  : { x: accentShiftX, y: accentShiftY }
              }
              className="pointer-events-none absolute bottom-0 left-0 z-0 h-20 w-24 rounded-tl-[1rem] rounded-tr-[2rem] rounded-br-[1rem] rounded-bl-[2rem] border border-[var(--hairline-strong)] bg-[#ECE8DF] sm:h-28 sm:w-32 dark:bg-[#141418]"
            />

            {/* Isolated 3D Perspective Wrapper (Always Strictly in Front at z-20) */}
            <div className="relative z-20" style={{ perspective: 1200 }}>
              <motion.div
                initial={
                  skipIntro
                    ? false
                    : {
                        clipPath:
                          "inset(100% 0% 0% 0% round 3rem 1.25rem 3rem 1.25rem)",
                        opacity: 0.35,
                      }
                }
                animate={{
                  clipPath:
                    "inset(0% 0% 0% 0% round 3rem 1.25rem 3rem 1.25rem)",
                  opacity: 1,
                  scale: photoHovered && !prefersReduced ? 1.045 : 1,
                  y: photoHovered && !prefersReduced ? -8 : 0,
                }}
                transition={{
                  clipPath: { duration: 1.4, delay: 0.14, ease: EASE_CINEMATIC },
                  opacity: { duration: 1.4, delay: 0.14, ease: EASE_CINEMATIC },
                  scale: { type: "spring", stiffness: 260, damping: 15, mass: 0.6 },
                  y: { type: "spring", stiffness: 260, damping: 15, mass: 0.6 },
                }}
                style={
                  prefersReduced
                    ? {}
                    : {
                        rotateX,
                        rotateY,
                      }
                }
                className="relative aspect-[16/10] w-full overflow-hidden rounded-tl-[2.5rem] rounded-tr-[1rem] rounded-br-[2.5rem] rounded-bl-[1rem] bg-[var(--surface-subtle)] shadow-2xl shadow-black/15 ring-1 ring-black/[0.08] will-change-transform sm:aspect-[4/3] sm:rounded-tl-[4.25rem] sm:rounded-tr-[1.5rem] sm:rounded-br-[4.25rem] sm:rounded-bl-[1.5rem] dark:shadow-black/70 dark:ring-white/[0.1]"
              >
                <motion.div
                  initial={skipIntro ? false : { scale: 1.15 }}
                  animate={{
                    scale: photoHovered && !prefersReduced ? 1.06 : 1,
                  }}
                  transition={{
                    duration: photoHovered ? 0.55 : 1.5,
                    ease: EASE_CINEMATIC,
                  }}
                  style={prefersReduced ? {} : { y: photoScrollY }}
                  className="relative h-full w-full will-change-transform"
                >
                  <Image
                    src="/images/sham-laf-lab-v2.jpg"
                    alt="G. Sham Kumar working at the Laminar Air Flow aseptic bench"
                    fill
                    priority
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 540px"
                    className="object-cover object-[60%_center]"
                  />
                </motion.div>

                {/* Dynamic 3D Specular Light Sheen Following Cursor */}
                <motion.div
                  aria-hidden="true"
                  style={{ background: sheenBackground }}
                  animate={{ opacity: photoHovered && !prefersReduced ? 1 : 0 }}
                  transition={{ duration: 0.35 }}
                  className="pointer-events-none absolute inset-0 z-20"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Subtle Animated Bottom Scroll Indicator in Default Scroll Mode */}
      {isNormalScrollMode && (
        <motion.div
          aria-hidden="true"
          style={{ opacity: scrollHintOpacity }}
          className="pointer-events-none absolute inset-x-0 bottom-4 z-10 hidden justify-center sm:flex"
        >
          <div className="flex flex-col items-center gap-1.5">
            <span className="font-mono text-[9.5px] tracking-[0.22em] text-[var(--ink-subtle)] uppercase">
              Scroll to explore stack
            </span>
            <motion.span
              animate={{ y: [0, 6, 0], opacity: [0.35, 1, 0.35] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="h-4 w-[1.5px] rounded-full bg-[var(--ink-muted)]"
            />
          </div>
        </motion.div>
      )}
      {/* Mobile Portal Dive-In Transition Overlay (GPU Transform + Opacity Only) */}
      <AnimatePresence>
        {enteringRoute && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="pointer-events-none fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[var(--canvas)]"
          >
            <motion.div
              initial={{ scale: 0.22, rotate: enteringRoute === "about" ? -18 : 18, opacity: 0.4 }}
              animate={{ scale: 1.9, rotate: 0, opacity: 1 }}
              transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-64 w-64 items-center justify-center rounded-full border-2"
              style={{
                borderColor:
                  enteringRoute === "about" ? "#06B6D4" : "#10B981",
                background:
                  enteringRoute === "about"
                    ? "radial-gradient(circle, rgba(6,182,212,0.22) 0%, rgba(15,23,42,0.08) 55%, transparent 74%)"
                    : "radial-gradient(circle, rgba(16,185,129,0.24) 0%, rgba(139,92,246,0.12) 55%, transparent 74%)",
              }}
            >
              <div
                className="h-32 w-32 rounded-full border border-dashed"
                style={{
                  borderColor:
                    enteringRoute === "about" ? "#38BDF8" : "#8B5CF6",
                }}
              />
            </motion.div>
            <motion.span
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.28, delay: 0.06 }}
              className="absolute font-mono text-xs font-semibold tracking-[0.22em] text-[var(--ink)] uppercase"
            >
              {enteringRoute === "about" ? "Entering About..." : "Entering Milestones..."}
            </motion.span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
