"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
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
} from "lucide-react";
import { RESUME_PDF_URL } from "@/data/portfolio";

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
                          priority
                          unoptimized
                          quality={100}
                          sizes="(max-width: 640px) 380px, 720px"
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
 * Closing Tribute — Flows seamlessly on pure scroll right below the Laptop About Screen,
 * featuring scroll-illuminated "What I Learnt" typography + off-frame thrown Dr. A.P.J. Abdul Kalam print!
 */
export function AboutTribute() {
  const tributeRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: tributeRawProgress } = useScroll({
    target: tributeRef,
    offset: ["start 92%", "end 62%"],
  });
  const tributeProgress = useSpring(tributeRawProgress, {
    stiffness: 100,
    damping: 18,
    mass: 0.55,
  });

  const dividerScaleX = useTransform(tributeProgress, [0, 0.45], [0, 1]);

  // Off-frame "throw-in" spring trajectory for Dr. Kalam's archival print card
  const printX = useTransform(tributeProgress, [0, 0.72], [220, 0]);
  const printY = useTransform(tributeProgress, [0, 0.72], [90, 0]);
  const printRotate = useTransform(tributeProgress, [0, 0.72], [16, -1.5]);
  const printScale = useTransform(tributeProgress, [0, 0.72], [0.78, 1]);
  const printOpacity = useTransform(tributeProgress, [0, 0.3], [0, 1]);

  // Off-frame sweep for the quote block from the left
  const quoteX = useTransform(tributeProgress, [0, 0.65], [-90, 0]);

  return (
    <section
      id="about-tribute"
      aria-label="What I Learnt and Inspiration"
      className="relative overflow-x-clip bg-[#ECE9E2] pt-8 pb-24 sm:pt-12 sm:pb-32 dark:bg-[#101014]"
    >
      <div ref={tributeRef} className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          style={
            prefersReduced
              ? {}
              : { scaleX: dividerScaleX, transformOrigin: "left" }
          }
          className="h-px w-full bg-[var(--hairline-strong)]"
        />

        <div className="mt-14 grid grid-cols-1 items-center gap-12 sm:mt-16 lg:grid-cols-12 lg:gap-12">
          {/* Left — Scroll-Illuminating Quote Sweeping In from Off-Frame Left */}
          <motion.div
            style={prefersReduced ? {} : { x: quoteX }}
            className="order-2 will-change-transform lg:order-1 lg:col-span-7"
          >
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
                prefersReduced
                  ? {}
                  : {
                      opacity: useTransform(
                        tributeProgress,
                        [0.65, 0.95],
                        [0, 1]
                      ),
                      y: useTransform(tributeProgress, [0.65, 0.95], [14, 0]),
                    }
              }
              className="mt-6 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base"
            >
              Guided by Dr. A.P.J. Abdul Kalam&apos;s enduring vision of
              multidisciplinary science and engineering serving humanity.
            </motion.p>
          </motion.div>

          {/* Right — Off-Frame Thrown Archival Art Print of Dr. A.P.J. Abdul Kalam */}
          <div className="order-1 mx-auto w-full max-w-[260px] sm:max-w-[300px] lg:order-2 lg:col-span-5 lg:ml-auto lg:max-w-[330px]">
            <motion.div
              style={
                prefersReduced
                  ? {}
                  : {
                      x: printX,
                      y: printY,
                      rotate: printRotate,
                      scale: printScale,
                      opacity: printOpacity,
                    }
              }
              whileHover={prefersReduced ? {} : { rotate: 0, scale: 1.03, y: -6 }}
              transition={{ type: "spring", stiffness: 220, damping: 16 }}
              className="rounded-3xl bg-[#F5F2EB] p-4 shadow-2xl shadow-black/15 ring-1 ring-black/10 will-change-transform sm:p-5 dark:shadow-black/75 dark:ring-white/15"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <Image
                  src="/images/apj-kalam-sketch.jpg"
                  alt="Illustration of Dr. A.P.J. Abdul Kalam — You have to dream before your dreams can come true."
                  fill
                  sizes="(max-width: 640px) 260px, (max-width: 1024px) 300px, 330px"
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
