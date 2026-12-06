"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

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
      className="font-display inline-flex whitespace-nowrap text-[2.2rem] leading-[1.12] font-semibold tracking-tight text-[var(--ink)] select-none sm:text-5xl lg:text-[3.55rem] xl:text-[4.15rem]"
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

function PushpinNail() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -top-2.5 left-1/2 z-30 -translate-x-1/2"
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
    </div>
  );
}

export type HeroPortalRoute = "about" | "milestones" | "skills";

export function Hero({
  selectedRoute = "about",
  onSelectRoute,
  onSelectSkills,
  showPinFallbacks = false,
  previewOnly = false,
}: {
  selectedRoute?: HeroPortalRoute;
  onSelectRoute?: (route: HeroPortalRoute) => void;
  onSelectSkills?: () => void;
  showPinFallbacks?: boolean;
  previewOnly?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const photoContainerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const skipIntro = Boolean(prefersReduced) || previewOnly;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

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
      className="relative flex min-h-[100svh] items-center pt-28 pb-14 sm:pt-28 sm:pb-20"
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
        className="pointer-events-none absolute top-0 left-2 z-20 aspect-square w-[112px] select-none sm:left-6 sm:w-[155px] lg:left-[47%] lg:w-[205px] lg:-translate-x-1/2 xl:w-[225px]"
      >
        <Image
          src="/images/spider-web-light.png"
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 112px, (max-width: 1024px) 155px, 225px"
          className="block object-contain object-top opacity-85 dark:hidden"
        />
        <Image
          src="/images/spider-web-dark.png"
          alt=""
          fill
          priority
          sizes="(max-width: 640px) 112px, (max-width: 1024px) 155px, 225px"
          className="hidden object-contain object-top opacity-80 dark:block"
        />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 sm:gap-12 sm:px-8 lg:grid-cols-12 lg:gap-10 lg:pr-28 xl:gap-12 xl:pr-20">
        {/* Left Column — Welcome Copy, 3D Bubbling Single-Line Name, Bio & Pinned Lab Snapshot */}
        <div className="relative z-10 order-2 lg:order-1 lg:col-span-6">
          <motion.p
            initial={skipIntro ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.04, ease: EASE_CINEMATIC }}
            className="mb-1.5 font-mono text-[11px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase sm:text-xs"
          >
            Welcome to my portfolio · Glad you&apos;re here
          </motion.p>

          <div className="py-1">
            <Bubbling3DName prefersReduced={skipIntro} />
          </div>

          {/* Slow Expanding Architectural Rule */}
          <motion.div
            initial={skipIntro ? false : { scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.15, delay: 0.28, ease: EASE_CINEMATIC }}
            style={{ transformOrigin: "left" }}
            className="mt-4 h-[1.5px] w-20 bg-[var(--ink)]/30 sm:mt-5 sm:w-28"
          />

          {/* Bio */}
          <motion.p
            initial={skipIntro ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.15, delay: 0.42, ease: EASE_CINEMATIC }}
            className="mt-5 max-w-lg text-[15px] leading-relaxed text-[var(--ink-muted)] sm:mt-6 sm:text-lg sm:leading-relaxed"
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
            className="mt-3 max-w-lg text-xs leading-relaxed text-[var(--ink-subtle)] sm:text-sm"
          >
            Step inside to explore my academic journey, interdisciplinary
            research, wet-lab training, and builds—from cells to code.
          </motion.p>

          {/* Side-by-Side Interactive Nailed Live Portals: #1 ABOUT (Microscope) + #2 MILESTONES (Live 3D Cell) */}
          <motion.div
            initial={skipIntro ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.45, ease: EASE_CINEMATIC }}
            className="mt-8 sm:mt-9"
          >
            <div className="flex flex-nowrap items-center gap-3 sm:gap-5">
              {/* Pin #1: ABOUT (Live Microscope Projection Inside Bezel) */}
              <button
                type="button"
                onClick={() => onSelectRoute?.("about")}
                style={{
                  transform: "rotate(-3.5deg)",
                  transformOrigin: "50% 43%",
                }}
                className="group relative inline-block shrink-0 cursor-pointer text-left focus:outline-none"
              >
                <PushpinNail />
                <div
                  className={`rounded-xl bg-[#FAF8F4] p-1.5 pb-2 transition-all duration-300 dark:bg-[#191B21] ${
                    selectedRoute === "about"
                      ? "shadow-[0_22px_44px_-8px_rgba(0,0,0,0.34)] ring-2 ring-[var(--ink)] dark:shadow-[0_24px_48px_-8px_rgba(0,0,0,0.9)]"
                      : "opacity-80 shadow-[0_14px_28px_-10px_rgba(0,0,0,0.2)] ring-1 ring-black/10 hover:opacity-100 dark:ring-white/15"
                  }`}
                >
                  <div
                    id={previewOnly ? undefined : "hero-pinned-lab"}
                    data-pin="lab"
                    className="relative aspect-video w-[calc(41vw-14px)] max-w-[156px] overflow-hidden rounded-lg bg-[#ECE9E2] sm:w-[192px] sm:max-w-none dark:bg-[#0B0C10]"
                  >
                    {showPinFallbacks && (
                      <Image
                        src="/images/pinned-lab-preview.jpg"
                        alt="About microscope lab preview"
                        fill
                        sizes="192px"
                        className="object-cover"
                      />
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1 px-1 font-mono text-[7.5px] tracking-[0.1em] whitespace-nowrap uppercase sm:text-[8.5px] sm:tracking-[0.12em]">
                    <span className="font-bold text-[var(--ink)]">ABOUT</span>
                    <span className="text-[var(--ink-subtle)]">
                      {selectedRoute === "about" ? "SCROLL ↓" : "CLICK"}
                    </span>
                  </div>
                </div>
              </button>

              {/* Pin #2: MILESTONES (Live 3D Cell Projection Inside Bezel — Zero Thumbnail!) */}
              <button
                type="button"
                onClick={() => onSelectRoute?.("milestones")}
                style={{
                  transform: "rotate(3.2deg)",
                  transformOrigin: "50% 43%",
                }}
                className="group relative inline-block shrink-0 cursor-pointer text-left focus:outline-none"
              >
                <PushpinNail />
                <div
                  className={`rounded-xl bg-[#FAF8F4] p-1.5 pb-2 transition-all duration-300 dark:bg-[#191B21] ${
                    selectedRoute === "milestones"
                      ? "shadow-[0_22px_44px_-8px_rgba(0,0,0,0.34)] ring-2 ring-[var(--ink)] dark:shadow-[0_24px_48px_-8px_rgba(0,0,0,0.9)]"
                      : "opacity-80 shadow-[0_14px_28px_-10px_rgba(0,0,0,0.2)] ring-1 ring-black/10 hover:opacity-100 dark:ring-white/15"
                  }`}
                >
                  <div
                    id={previewOnly ? undefined : "hero-pinned-cell"}
                    data-pin="cell"
                    className="relative aspect-video w-[calc(41vw-14px)] max-w-[156px] overflow-hidden rounded-lg bg-[#06070B] sm:w-[192px] sm:max-w-none"
                  >
                    {(previewOnly || showPinFallbacks) && (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full items-center justify-center"
                        style={{
                          background:
                            "radial-gradient(circle at center, rgba(45,212,191,0.34) 0%, rgba(16,185,129,0.14) 36%, rgba(6,7,11,1) 72%)",
                        }}
                      >
                        <div className="h-9 w-9 rounded-full border border-emerald-400/50 bg-emerald-500/15 flex items-center justify-center">
                          <div className="h-3.5 w-3.5 rounded-full bg-indigo-400/75 shadow-[0_0_12px_rgba(129,140,248,0.85)]" />
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="mt-1.5 flex items-center justify-between gap-1 px-1 font-mono text-[7.5px] tracking-[0.1em] whitespace-nowrap uppercase sm:text-[8.5px] sm:tracking-[0.12em]">
                    <span className="font-bold text-[var(--ink)]">
                      MILESTONES
                    </span>
                    <span className="text-[var(--ink-subtle)]">
                      {selectedRoute === "milestones" ? "SCROLL ↓" : "CLICK"}
                    </span>
                  </div>
                </div>
              </button>
            </div>

            <p className="mt-3 font-mono text-[10px] tracking-[0.14em] text-[var(--ink-subtle)] uppercase">
              (Click &amp; Scroll)
            </p>
          </motion.div>
        </div>

        {/* Right Column — 3D Interactive Bubbling Photo + Solid Depth Shapes (Strictly Behind) */}
        <div className="relative order-1 lg:order-2 lg:col-span-6">
          <div
            ref={photoContainerRef}
            onMouseMove={handlePhotoMove}
            onMouseEnter={() => setPhotoHovered(true)}
            onMouseLeave={handlePhotoLeave}
            className="relative isolate mx-auto w-full max-w-[540px] px-2 py-2 sm:px-4 sm:py-4 lg:max-w-[490px] xl:max-w-[520px]"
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
                className="relative aspect-[4/3] w-full overflow-hidden rounded-tl-[3rem] rounded-tr-[1.25rem] rounded-br-[3rem] rounded-bl-[1.25rem] bg-[var(--surface-subtle)] shadow-2xl shadow-black/15 ring-1 ring-black/[0.08] will-change-transform sm:rounded-tl-[4.25rem] sm:rounded-tr-[1.5rem] sm:rounded-br-[4.25rem] sm:rounded-bl-[1.5rem] dark:shadow-black/70 dark:ring-white/[0.1]"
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

          {/* Mobile/Tablet Cobweb Spider Arrow (below right corner of portrait) */}
          {!previewOnly && onSelectSkills && (
            <motion.button
              type="button"
              onClick={onSelectSkills}
              onWheel={(e) => {
                if (e.deltaY > 0) onSelectSkills();
              }}
              aria-label="Touch or scroll arrow to view My Skills and Contact details"
              initial={skipIntro ? false : { opacity: 0, y: -20 }}
              animate={
                prefersReduced
                  ? { opacity: 1, y: 0 }
                  : { opacity: 1, y: [0, 8, 0] }
              }
              transition={{
                opacity: { duration: 0.9, delay: 0.55, ease: EASE_CINEMATIC },
                y: {
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.7,
                },
              }}
              whileHover={prefersReduced ? {} : { scale: 1.07, y: 8 }}
              whileTap={{ scale: 0.95 }}
              className="mt-1 mr-1 ml-auto flex cursor-pointer items-center justify-center focus:outline-none lg:hidden"
            >
              <div className="relative aspect-[682/1024] w-24 sm:w-28">
                <Image
                  src="/images/spider-scroll-arrow.png"
                  alt="Spiderweb scroll down arrow for Skills and Contact"
                  fill
                  sizes="112px"
                  className="object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.28)] dark:drop-shadow-[0_0_18px_rgba(255,255,255,0.28)]"
                />
              </div>
            </motion.button>
          )}
        </div>
      </div>

      {/* Desktop Right-Gap Cobweb Spider Scroll Arrow -> Touch / Scroll Down Hero to My Skills & Contact */}
      {!previewOnly && onSelectSkills && (
        <motion.button
          type="button"
          onClick={onSelectSkills}
          onWheel={(e) => {
            if (e.deltaY > 0) onSelectSkills();
          }}
          aria-label="Touch or scroll arrow to view My Skills and Contact details"
          initial={skipIntro ? false : { opacity: 0, y: -28 }}
          animate={
            prefersReduced
              ? { opacity: 1, y: 0 }
              : { opacity: 1, y: [0, 10, 0] }
          }
          transition={{
            opacity: { duration: 0.9, delay: 0.55, ease: EASE_CINEMATIC },
            y: {
              duration: 2.9,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 0.7,
            },
          }}
          whileHover={prefersReduced ? {} : { scale: 1.08, y: 10 }}
          whileTap={{ scale: 0.95 }}
          className="absolute top-1/2 right-2 z-30 hidden -translate-y-1/2 cursor-pointer items-center justify-center focus:outline-none lg:flex xl:right-6 2xl:right-10"
        >
          <div className="relative aspect-[682/1024] w-32 xl:w-40">
            <Image
              src="/images/spider-scroll-arrow.png"
              alt="Spiderweb scroll down arrow for Skills and Contact"
              fill
              sizes="(max-width: 1280px) 128px, 160px"
              className="object-contain drop-shadow-[0_14px_24px_rgba(0,0,0,0.3)] dark:drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            />
          </div>
        </motion.button>
      )}
    </section>
  );
}
