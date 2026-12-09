"use client";

import { useEffect, useRef, useState } from "react";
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
import { SKILL_DOMAINS, type SkillGroup } from "@/data/portfolio";
import { SkillLogo } from "@/components/SkillLogos";

interface BentoLayoutConfig {
  cardSpan: string;
  innerGrid: string;
  tileSpan: (idx: number, total: number) => string;
}

const BENTO_LAYOUTS: Record<string, BentoLayoutConfig> = {
  // Track 01 · Biotechnology & Bioprocess (6+6 = 12 cols)
  "Upstream & Wet-Lab Operations": {
    cardSpan: "lg:col-span-6",
    innerGrid: "grid-cols-3",
    tileSpan: () => "",
  },
  "Downstream Bioprocess & QA/QC": {
    cardSpan: "lg:col-span-6",
    innerGrid: "grid-cols-3",
    tileSpan: () => "",
  },
  // Track 02 · Computational, AI & Hardware Systems (Row 1: 4+8, Row 2: 4+8, Row 3: 12)
  "Computational Languages": {
    cardSpan: "lg:col-span-4",
    innerGrid: "grid-cols-2",
    tileSpan: () => "",
  },
  "Agentic AI & RAG Orchestration": {
    cardSpan: "lg:col-span-8",
    innerGrid: "grid-cols-3",
    tileSpan: () => "",
  },
  "Biostatistics & Predictive ML": {
    cardSpan: "lg:col-span-4",
    innerGrid: "grid-cols-2",
    tileSpan: () => "",
  },
  "Vector Cloud & Data Science": {
    cardSpan: "lg:col-span-8",
    innerGrid: "grid-cols-3",
    tileSpan: () => "",
  },
  "Embedded Hardware & CAD Systems": {
    cardSpan: "lg:col-span-12",
    innerGrid: "grid-cols-2 sm:grid-cols-4",
    tileSpan: () => "",
  },
};

function SkillBentoCard({
  group,
  idx,
  layout,
  prefersReduced,
}: {
  group: SkillGroup;
  idx: number;
  layout: BentoLayoutConfig;
  prefersReduced: boolean | null;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(50);
  const my = useMotionValue(20);
  const smoothX = useSpring(mx, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(my, { stiffness: 220, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${smoothX}% ${smoothY}%, ${group.accent}1A 0%, transparent 72%)`;

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100);
    my.set(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100);
  };

  const fromX = idx % 2 === 0 ? -24 : 24;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMouseMove}
      initial={
        prefersReduced
          ? false
          : { opacity: 0, x: fromX, y: 28, scale: 0.96 }
      }
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.65,
        delay: (idx % 2) * 0.08 + Math.floor(idx / 2) * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={`editorial-card group/card relative flex flex-col overflow-hidden rounded-2xl p-3 sm:rounded-[26px] sm:p-6 ${layout.cardSpan}`}
    >
      {/* Cursor-following accent spotlight */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        />
      )}

      {/* Top gradient hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity group-hover/card:opacity-100"
        style={{
          background: `linear-gradient(90deg, ${group.accent}, transparent)`,
        }}
      />

      {/* Soft ambient corner tint (GPU-friendly radial gradient — zero blur filter pass) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full opacity-[0.14] transition-opacity duration-300 group-hover/card:opacity-[0.26]"
        style={{
          background: `radial-gradient(circle, ${group.accent} 0%, transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{
              backgroundColor: group.accent,
              boxShadow: `0 0 12px ${group.accent}88`,
            }}
          />
          <h3 className="font-display text-xs font-bold tracking-wide text-[var(--ink)] uppercase sm:text-[15px]">
            {group.title}
          </h3>
        </div>
        <span className="rounded-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[9px] tracking-[0.12em] text-[var(--ink-subtle)] sm:px-2.5 sm:text-[10px]">
          0{idx + 1}
        </span>
      </div>

      <div
        className={`relative z-10 mt-2.5 grid flex-1 auto-rows-fr gap-1.5 sm:mt-4 sm:gap-2.5 ${layout.innerGrid}`}
      >
        {group.items.map((tool, itemIdx) => (
          <motion.div
            key={tool}
            whileHover={prefersReduced ? {} : { y: -3, scale: 1.02 }}
            transition={{ type: "spring", stiffness: 360, damping: 20 }}
            className={`group/tile flex flex-col items-center justify-center gap-1.5 rounded-xl border border-[var(--hairline)] bg-[var(--surface-subtle)]/75 px-1.5 py-2.5 text-center shadow-[0_1px_0_rgba(255,255,255,0.04)_inset] transition-colors duration-200 hover:border-[var(--hairline-strong)] hover:bg-[var(--surface)] hover:shadow-md sm:gap-2.5 sm:rounded-2xl sm:px-3 sm:py-4 ${layout.tileSpan(
              itemIdx,
              group.items.length
            )}`}
          >
            <div className="transition-transform duration-200 group-hover/tile:scale-110">
              <SkillLogo name={tool} />
            </div>
            <span className="text-[10px] leading-[1.18] font-semibold tracking-tight text-[var(--ink)] sm:text-xs">
              {tool}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

export function LabSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [mobileDomainFilter, setMobileDomainFilter] = useState<
    "all" | "biotech" | "computational"
  >("all");

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : true;

  // Entrance timeline as Hero hands off to Skills
  const { scrollYProgress: rawEnter } = useScroll({
    target: sectionRef,
    offset: ["start 95%", "start 18%"],
  });
  const enterProgress = useSpring(rawEnter, {
    stiffness: 115,
    damping: 24,
    mass: 0.45,
  });

  // Full-section traversal timeline for continuous background drift & rotating vectors
  const { scrollYProgress: rawSpan } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const spanProgress = useSpring(rawSpan, {
    stiffness: 90,
    damping: 24,
    mass: 0.5,
  });

  // GPU-composited opacity crossfade instead of per-frame backgroundColor repaint
  const tintOpacity = useTransform(
    spanProgress,
    [0.04, 0.28, 0.72, 0.96],
    [0, 1, 1, 0]
  );

  const orb1X = useTransform(spanProgress, [0, 1], ["-12%", "14%"]);
  const orb1Y = useTransform(spanProgress, [0, 1], ["-10%", "18%"]);
  const orb2X = useTransform(spanProgress, [0, 1], ["14%", "-12%"]);
  const orb2Y = useTransform(spanProgress, [0, 1], ["12%", "-16%"]);

  const vectorDraw = useTransform(enterProgress, [0.02, 0.86], [0, 1]);
  const orbitalOuterRotate = useTransform(spanProgress, [0, 1], [-45, 75]);
  const orbitalInnerRotate = useTransform(spanProgress, [0, 1], [60, -80]);

  const seamScaleX = useTransform(enterProgress, [0, 0.58], [0, 1]);
  const headerY = useTransform(enterProgress, [0.04, 0.72], [42, 0]);
  const headerOpacity = useTransform(enterProgress, [0.04, 0.52], [0, 1]);
  const gridY = useTransform(enterProgress, [0.14, 0.92], [56, 0]);
  const gridScale = useTransform(enterProgress, [0.14, 0.92], [0.94, 1]);

  return (
    <motion.section
      ref={sectionRef}
      id="lab"
      className="relative overflow-x-clip bg-[var(--canvas)] pt-9 pb-12 sm:pt-20 sm:pb-24"
    >
      {/* Compositor-Only Tinted Backdrop Crossfade (Zero CSS Paint on Scroll) */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          style={{
            opacity: tintOpacity,
            background: isDark
              ? "linear-gradient(180deg, #0C151F 0%, #0D1322 100%)"
              : "linear-gradient(180deg, #E5EEF1 0%, #E7ECF2 100%)",
          }}
          className="pointer-events-none absolute inset-0 z-0 will-change-[opacity]"
        />
      )}
      {/* Smooth Top & Bottom Gradient Blends into Hero & Contact Canvases */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 h-20 bg-gradient-to-b from-[var(--canvas)] to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-20 bg-gradient-to-t from-[var(--canvas)] to-transparent"
      />

      {/* Pre-Feathered Aura Mesh Orbs Drifting Continuously on Scroll (Desktop/Tablet) */}
      {!prefersReduced && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 hidden overflow-hidden sm:block"
        >
          <motion.div
            style={{
              x: orb1X,
              y: orb1Y,
              background: isDark
                ? "radial-gradient(circle, rgba(6,182,212,0.16) 0%, rgba(16,185,129,0.06) 42%, transparent 70%)"
                : "radial-gradient(circle, rgba(6,182,212,0.14) 0%, rgba(16,185,129,0.05) 42%, transparent 70%)",
            }}
            animate={{ scale: [1, 1.08, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-24 -left-24 h-[520px] w-[520px] rounded-full"
          />
          <motion.div
            style={{
              x: orb2X,
              y: orb2Y,
              background: isDark
                ? "radial-gradient(circle, rgba(139,92,246,0.16) 0%, rgba(236,72,153,0.05) 45%, transparent 72%)"
                : "radial-gradient(circle, rgba(139,92,246,0.12) 0%, rgba(236,72,153,0.04) 45%, transparent 72%)",
            }}
            animate={{ scale: [1.06, 0.96, 1.06] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-[-120px] bottom-[-140px] h-[560px] w-[560px] rounded-full"
          />
        </div>
      )}

      {/* Self-Drawing Molecular & Circuit Vector Lattice Behind the Showcase */}
      {!prefersReduced && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 680"
          fill="none"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-55 dark:opacity-45"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Left Molecular Hexagon + Circuit Trace */}
          <motion.path
            d="M 40 160 L 110 120 L 180 160 L 180 240 L 110 280 L 40 240 Z M 180 160 L 285 160 L 330 115 M 110 280 L 110 385 L 175 450"
            stroke={isDark ? "rgba(6,182,212,0.22)" : "rgba(14,116,144,0.18)"}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: vectorDraw }}
          />
          <motion.circle
            cx="330"
            cy="115"
            r="4"
            fill="#06B6D4"
            style={{ opacity: enterProgress }}
          />
          <motion.circle
            cx="175"
            cy="450"
            r="4"
            fill="#10B981"
            style={{ opacity: enterProgress }}
          />

          {/* Right Neural/Agentic Node Graph Trace */}
          <motion.path
            d="M 1160 480 L 1065 480 L 1010 535 L 905 535 M 1065 480 L 1020 390 L 930 390 M 1120 200 L 1040 200 L 990 150"
            stroke={isDark ? "rgba(139,92,246,0.22)" : "rgba(109,40,217,0.16)"}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: vectorDraw }}
          />
          <motion.circle
            cx="905"
            cy="535"
            r="4"
            fill="#8B5CF6"
            style={{ opacity: enterProgress }}
          />
          <motion.circle
            cx="990"
            cy="150"
            r="4"
            fill="#EC4899"
            style={{ opacity: enterProgress }}
          />
        </svg>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Hero -> Skills Vector Sine-Wave Horizon Seam */}
        <div className="mb-10 sm:mb-12">
          {!prefersReduced ? (
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 28"
              fill="none"
              className="h-7 w-full"
              preserveAspectRatio="none"
            >
              <motion.line
                x1="0"
                y1="14"
                x2="1200"
                y2="14"
                stroke="currentColor"
                strokeOpacity="0.16"
                strokeWidth="1"
                style={{ pathLength: seamScaleX }}
              />
              <motion.path
                d="M 0 14 Q 150 2 300 14 T 600 14 T 900 14 T 1200 14"
                stroke="url(#skillsWaveGrad)"
                strokeWidth="1.8"
                strokeLinecap="round"
                style={{ pathLength: vectorDraw }}
              />
              <defs>
                <linearGradient id="skillsWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06B6D4" stopOpacity="0.25" />
                  <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#10B981" stopOpacity="0.25" />
                </linearGradient>
              </defs>
            </svg>
          ) : (
            <div className="h-px w-full bg-[var(--hairline-strong)]" />
          )}
        </div>

        {/* Section Header + Scroll-Rotating Bio-Orbital Vector Ring */}
        <div className="flex items-center justify-between gap-6">
          <motion.div
            style={
              prefersReduced
                ? {}
                : { y: headerY, opacity: headerOpacity }
            }
            className="max-w-2xl"
          >
            <span className="font-mono text-xs tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
              Technical Stack &amp; Lab Proficiency
            </span>
            <h2 className="font-display mt-3 text-3xl font-bold tracking-tight text-[var(--ink)] uppercase sm:text-5xl">
              Skills &amp;{" "}
              <span className="font-serif-editorial text-3xl font-normal normal-case italic text-[var(--ink-muted)] sm:text-5xl">
                Experienced With
              </span>
            </h2>
          </motion.div>

          {/* Animated Counter-Rotating Vector Bio-Reticle */}
          {!prefersReduced && (
            <motion.div
              aria-hidden="true"
              style={{ opacity: headerOpacity }}
              className="hidden shrink-0 sm:block"
            >
              <svg viewBox="0 0 100 100" className="h-20 w-20 lg:h-24 lg:w-24">
                <motion.g
                  style={{
                    rotate: orbitalOuterRotate,
                    transformOrigin: "50px 50px",
                  }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="42"
                    fill="none"
                    stroke="#06B6D4"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                    strokeDasharray="8 6"
                  />
                  <circle cx="50" cy="8" r="3" fill="#06B6D4" />
                  <circle cx="50" cy="92" r="2.5" fill="#10B981" />
                </motion.g>
                <motion.g
                  style={{
                    rotate: orbitalInnerRotate,
                    transformOrigin: "50px 50px",
                  }}
                >
                  <circle
                    cx="50"
                    cy="50"
                    r="28"
                    fill="none"
                    stroke="#8B5CF6"
                    strokeOpacity="0.55"
                    strokeWidth="1.3"
                    strokeDasharray="16 8"
                  />
                  <circle cx="78" cy="50" r="2.8" fill="#8B5CF6" />
                </motion.g>
                <circle
                  cx="50"
                  cy="50"
                  r="6"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.4"
                  strokeWidth="1.2"
                />
                <circle cx="50" cy="50" r="2" fill="#EC4899" />
              </svg>
            </motion.div>
          )}
        </div>

        {/* Mobile Quick Track Filter (All / Biotech / Computational) */}
        <div className="mt-5 flex items-center gap-1.5 md:hidden">
          {(
            [
              { id: "all", label: "All Skills" },
              { id: "biotech", label: "Biotech" },
              { id: "computational", label: "Computational" },
            ] as const
          ).map((tab) => {
            const active = mobileDomainFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setMobileDomainFilter(tab.id)}
                className={`cursor-pointer rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)]"
                    : "border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink-muted)]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dual-Domain Scroll-Scaled Bento Grid Showcase (Biotech & Computational Tracks) */}
        <div style={{ perspective: 1200 }} className="mt-6 space-y-8 sm:mt-10 sm:space-y-14">
          {SKILL_DOMAINS.filter(
            (domain) =>
              mobileDomainFilter === "all" || domain.id === mobileDomainFilter
          ).map((domain, domainIdx) => (
            <div key={domain.id} className="space-y-3 sm:space-y-5">
              {/* Domain Track Header */}
              <div className="flex flex-col gap-1 border-b border-[var(--hairline)] pb-2.5 sm:flex-row sm:items-end sm:justify-between sm:pb-3.5">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{
                      backgroundColor: domain.accent,
                      boxShadow: `0 0 12px ${domain.accent}99`,
                    }}
                  />
                  <div>
                    <span className="block font-mono text-[9.5px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase sm:text-[10.5px]">
                      {domain.badge}
                    </span>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[var(--ink)] sm:text-2xl">
                      {domain.title}
                    </h3>
                  </div>
                </div>
                <p className="max-w-md text-[11px] leading-snug text-[var(--ink-muted)] sm:text-right sm:text-xs">
                  {domain.subtitle}
                </p>
              </div>

              <motion.div
                style={
                  prefersReduced || domainIdx > 0
                    ? {}
                    : { y: gridY, scale: gridScale }
                }
                className="grid grid-cols-1 gap-2.5 sm:gap-4 lg:grid-cols-12"
              >
                {domain.groups.map((group, idx) => {
                  const layout = BENTO_LAYOUTS[group.title] ?? {
                    cardSpan: "lg:col-span-6",
                    innerGrid: "grid-cols-3 sm:grid-cols-2",
                    tileSpan: () => "",
                  };

                  return (
                    <SkillBentoCard
                      key={group.title}
                      group={group}
                      idx={idx}
                      layout={layout}
                      prefersReduced={prefersReduced}
                    />
                  );
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
