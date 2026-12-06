"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import {
  ArrowUp,
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  ExternalLink,
  FileCheck2,
  FlaskConical,
  Gauge,
  GraduationCap,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  Sparkles,
  Trophy,
  Wrench,
  X,
  ZoomIn,
} from "lucide-react";
import {
  ACADEMIC_JOURNEY,
  HACKATHONS_ACHIEVEMENTS,
  INTERNSHIPS_EXPERIENCE,
  RESEARCH_DISCIPLINES,
  RESEARCH_PROJECTS,
  type MilestoneCategoryId,
  type ResearchDiscipline,
  type ResearchProject,
} from "@/data/portfolio";
import { DeviceMockup } from "./DeviceMockup";

interface LightboxState {
  src: string;
  title: string;
  caption: string;
}

const DNA_MILESTONE_NODES: {
  id: MilestoneCategoryId;
  label: string;
  sublabel: string;
  targetId: string;
  accent: string;
  side: "left" | "right";
  yPercent: number;
  icon: typeof GraduationCap;
}[] = [
  {
    id: "academic",
    label: "ACADEMICS",
    sublabel: "B.Tech. Biotech · Facilities",
    targetId: "milestone-academics",
    accent: "#10B981",
    side: "left",
    yPercent: 18,
    icon: GraduationCap,
  },
  {
    id: "projects",
    label: "PROJECTS",
    sublabel: "4 Core Disciplines",
    targetId: "milestone-projects",
    accent: "#06B6D4",
    side: "right",
    yPercent: 40,
    icon: Layers,
  },
  {
    id: "internships",
    label: "INTERNSHIPS",
    sublabel: "Wet-Lab & Leadership",
    targetId: "milestone-internships",
    accent: "#F59E0B",
    side: "left",
    yPercent: 62,
    icon: Briefcase,
  },
  {
    id: "hackathons",
    label: "HACKATHONS",
    sublabel: "1st Place & Honors",
    targetId: "milestone-hackathons",
    accent: "#8B5CF6",
    side: "right",
    yPercent: 84,
    icon: Trophy,
  },
];

const DISCIPLINE_ICONS: Record<ResearchDiscipline, typeof Wrench> = {
  "Mechanical Engineering": Wrench,
  "Downstream Processing": FlaskConical,
  "Computational Biology": Cpu,
  "Artificial Intelligence & Machine Learning": Sparkles,
};

/**
 * Interactive DNA Helix Milestone Overlay (used directly inside Hero's live 3D Cell portal
 * when the visitor chooses MILESTONES).
 */
export function MilestonesDnaInteractiveOverlay({
  cellProgress,
  stageRawProgress,
  activeBond,
  onSelectBond,
  stageContainerRef,
  isActive,
}: {
  cellProgress: MotionValue<number>;
  stageRawProgress: MotionValue<number>;
  activeBond: MilestoneCategoryId | null;
  onSelectBond: (id: MilestoneCategoryId | null) => void;
  stageContainerRef: React.RefObject<HTMLDivElement | null>;
  isActive: boolean;
}) {
  const reopenLockUntilRef = useRef<number>(0);
  const [bondsInteractive, setBondsInteractive] = useState(false);
  const [openTab, setOpenTab] = useState<MilestoneCategoryId | null>(null);
  const [activeDiscipline, setActiveDiscipline] = useState<
    "all" | ResearchDiscipline
  >("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const handleZoomOutToHub = useCallback(() => {
    reopenLockUntilRef.current = Date.now() + 1400;
    setOpenTab(null);

    const el = stageContainerRef.current;
    if (el) {
      const rect = el.getBoundingClientRect();
      const stageTop = rect.top + window.scrollY;
      const scrollable = Math.max(0, el.offsetHeight - window.innerHeight);
      // Smoothly return to p = 0.64 (Vertical DNA + MILESTONES Hub frame)
      window.scrollTo({
        top: stageTop + scrollable * 0.64,
        behavior: "smooth",
      });
    }
    // Keep activeBond active briefly so the white veil & camera unwind smoothly together
    setTimeout(() => {
      onSelectBond(null);
    }, 520);
  }, [onSelectBond, stageContainerRef]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (lightbox) setLightbox(null);
        else if (openTab) handleZoomOutToHub();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, openTab, handleZoomOutToHub]);

  const handleSelectBond = (id: MilestoneCategoryId) => {
    onSelectBond(id);
    // If user is already past peak hub scroll, settle cleanly at the DNA hub so they can scroll into the clockwise zoom
    if (stageRawProgress.get() > 0.78 && stageContainerRef.current) {
      const rect = stageContainerRef.current.getBoundingClientRect();
      const stageTop = rect.top + window.scrollY;
      const scrollable = Math.max(
        0,
        stageContainerRef.current.offsetHeight - window.innerHeight
      );
      window.scrollTo({
        top: stageTop + scrollable * 0.62,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (!isActive) {
      setBondsInteractive(false);
      setOpenTab(null);
      return;
    }
    const sync = (val: number) => {
      setBondsInteractive(val >= 0.45 && (activeBond ? val <= 0.85 : true));
      if (val >= 0.91 && activeBond && Date.now() > reopenLockUntilRef.current) {
        setOpenTab((prev) => prev ?? activeBond);
      }
    };
    sync(stageRawProgress.get());
    const unsub = stageRawProgress.on("change", sync);
    return () => unsub();
  }, [isActive, stageRawProgress, activeBond]);

  // Keep pills visible at DNA hub (cellProgress ~0.52); fade out as clockwise 3D zoom begins (0.56 -> 0.72)
  const overlayOpacity = useTransform(
    cellProgress,
    [0.26, 0.42, 0.58, 0.74],
    [0, 1, 1, activeBond ? 0 : 1]
  );
  const overlayScale = useTransform(
    cellProgress,
    [0.26, 0.42, 0.58, 0.74],
    [0.94, 1, 1, activeBond ? 1.24 : 1]
  );

  if (!isActive) return null;

  const helixPositions = [27, 45, 63, 81];

  return (
    <>
      {/* Subtle Optical Microscope Circular Aperture Ring */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: overlayOpacity }}
        className="pointer-events-none absolute inset-0 z-[22] flex items-center justify-center"
      >
        <div className="h-[min(90vw,82vh)] w-[min(90vw,82vh)] rounded-full border border-[var(--hairline-strong)]/60 shadow-[inset_0_0_90px_rgba(6,182,212,0.06)]" />
      </motion.div>

      {/* Heading — MILESTONES with (Click & Scroll) inside Architectural 3D Backdrop Shape */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="pointer-events-none absolute top-5 left-1/2 z-[35] -translate-x-1/2 sm:top-7"
      >
        <div className="relative inline-flex items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-2xl bg-[var(--ink)]/20 dark:bg-black/65"
          />
          <div className="relative rounded-2xl border border-[var(--hairline-strong)] bg-[var(--surface)]/92 px-6 py-2 text-center shadow-xl backdrop-blur-xl sm:px-8 sm:py-2.5">
            <h2 className="font-display text-xl font-bold tracking-[0.2em] text-[var(--ink)] uppercase sm:text-3xl">
              MILESTONES
            </h2>
            <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-[var(--ink-subtle)] sm:text-[11px]">
              (Click &amp; Scroll)
            </p>
          </div>
        </div>
      </motion.div>

      {/* 4 Clean Clickable DNA Helix Point Anchors — Absolutely Centered Over the 3D Sticky Viewport */}
      <motion.div
        style={{ opacity: overlayOpacity, scale: overlayScale }}
        className={`absolute inset-x-0 top-1/2 z-30 mx-auto mt-6 h-[460px] w-full max-w-5xl -translate-y-1/2 px-4 will-change-transform sm:h-[520px] sm:px-8 ${
          bondsInteractive ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        {DNA_MILESTONE_NODES.map((node, idx) => {
          const Icon = node.icon;
          const selected = activeBond === node.id;
          const isLeft = node.side === "left";
          const topPct = helixPositions[idx] ?? 50;

          return (
            <div
              key={node.id}
              style={{ top: `${topPct}%` }}
              className="pointer-events-none absolute inset-x-0 -translate-y-1/2"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--canvas)] transition-transform duration-300 sm:block ${
                  selected ? "h-5 w-5 scale-110" : "h-3.5 w-3.5"
                }`}
                style={{
                  backgroundColor: node.accent,
                  boxShadow: selected
                    ? `0 0 24px ${node.accent}, 0 0 8px #ffffff`
                    : `0 0 14px ${node.accent}`,
                }}
              />

              <span
                aria-hidden="true"
                className={`absolute top-1/2 hidden h-[1.5px] -translate-y-1/2 border-t-2 border-dashed sm:block ${
                  isLeft ? "right-1/2 left-[24%]" : "right-[24%] left-1/2"
                }`}
                style={{ borderColor: node.accent }}
              />

              <button
                type="button"
                onClick={() => handleSelectBond(node.id)}
                className={`pointer-events-auto absolute top-1/2 inline-flex -translate-y-1/2 cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2.5 backdrop-blur-md transition-all duration-300 sm:px-5 ${
                  isLeft
                    ? "left-3 sm:right-[76%] sm:left-auto sm:flex-row-reverse"
                    : "right-3 sm:right-auto sm:left-[76%]"
                } ${
                  selected
                    ? "scale-[1.07] border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)] shadow-2xl"
                    : "border-[var(--hairline-strong)] bg-[var(--surface)]/85 text-[var(--ink)] shadow-lg hover:scale-[1.04] hover:border-[var(--ink)]"
                }`}
              >
                <Icon
                  className="h-4 w-4 shrink-0"
                  style={{ color: selected ? "var(--canvas)" : node.accent }}
                />
                <span className="font-display text-xs font-bold tracking-[0.12em] uppercase sm:text-sm">
                  {node.label}
                </span>
              </button>
            </div>
          );
        })}
      </motion.div>

      {/* Exclusive Single-Milestone Tab Overlay -> Zooms Out to MILESTONES Hub at End of Scroll */}
      <AnimatePresence>
        {openTab && (
          <ExclusiveMilestoneTabOverlay
            tabId={openTab}
            activeDiscipline={activeDiscipline}
            onChangeDiscipline={setActiveDiscipline}
            onOpenLightbox={setLightbox}
            onZoomOutToHub={handleZoomOutToHub}
          />
        )}
      </AnimatePresence>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="editorial-card max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-3xl p-4 sm:p-6"
            >
              <div className="flex items-start justify-between gap-4 pb-3">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--ink)] sm:text-xl">
                    {lightbox.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)] sm:text-sm">
                    {lightbox.caption}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close image preview"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--hairline)] bg-black/10">
                <Image
                  src={lightbox.src}
                  alt={lightbox.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 900px"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/**
 * Reduced-Motion Accessible Fallback Panel with Vertical DNA Double-Helix
 */
function VerticalDNAFallbackPanel({
  activeId,
  onSelectBond,
}: {
  activeId: MilestoneCategoryId | null;
  onSelectBond: (id: MilestoneCategoryId, targetId: string) => void;
}) {
  return (
    <div className="editorial-card relative overflow-hidden rounded-[2rem] border border-violet-500/20 bg-[var(--surface)]/92 p-5 shadow-2xl backdrop-blur-md sm:p-8">
      {/* Subtle Inner Cellular Nucleus Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(139,92,246,0.08) 0%, rgba(6,182,212,0.04) 48%, transparent 78%)",
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex flex-col justify-between gap-2 border-b border-[var(--hairline)] pb-4 sm:flex-row sm:items-end">
        <div>
          <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--ink-subtle)] uppercase">
            Inside the Cell · Vertical DNA Architecture
          </span>
          <h2 className="font-display mt-1 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
            Milestones
          </h2>
        </div>
        <p className="font-mono text-[11px] text-[var(--ink-muted)]">
          Click any <span className="font-semibold text-[var(--ink)]">S — S</span>{" "}
          cross-bond on the helix to jump
        </p>
      </div>

      {/* Desktop & Mobile Vertical DNA Helix Interactive Structure */}
      <div className="relative z-10 mx-auto mt-6 h-[430px] w-full max-w-3xl select-none sm:h-[470px]">
        {/* Vertical 3D-Shaded DNA Double-Helix SVG down the Center (Mobile: Left-Aligned at 22%, Desktop: Center 50%) */}
        <svg
          viewBox="0 0 260 520"
          preserveAspectRatio="none"
          className="absolute top-0 bottom-0 left-[18%] h-full w-[140px] -translate-x-1/2 sm:left-1/2 sm:w-[220px]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="vHelixStrandA" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#10B981" />
              <stop offset="35%" stopColor="#06B6D4" />
              <stop offset="68%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
            <linearGradient id="vHelixStrandB" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.26" />
              <stop offset="50%" stopColor="var(--ink)" stopOpacity="0.52" />
              <stop offset="100%" stopColor="var(--ink)" stopOpacity="0.26" />
            </linearGradient>
          </defs>

          {/* Horizontal Base-Pair Nucleotide Rungs */}
          {Array.from({ length: 22 }, (_, i) => {
            const y = 26 + i * 22;
            const phase = (y / 520) * Math.PI * 4;
            const x1 = 130 + Math.sin(phase) * 58;
            const x2 = 130 - Math.sin(phase) * 58;
            return (
              <line
                key={y}
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="var(--ink)"
                strokeOpacity="0.16"
                strokeWidth="1.6"
                strokeDasharray="3 4"
              />
            );
          })}

          {/* Back Vertical Sugar-Phosphate Strand */}
          <path
            d="M 130 12 C 206 54, 206 118, 130 160 C 54 202, 54 266, 130 308 C 206 350, 206 414, 130 456 C 102 474, 92 492, 130 510"
            fill="none"
            stroke="url(#vHelixStrandB)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          {/* Front Vertical Sugar-Phosphate Strand */}
          <path
            d="M 130 12 C 54 54, 54 118, 130 160 C 206 202, 206 266, 130 308 C 54 350, 54 414, 130 456 C 158 474, 168 492, 130 510"
            fill="none"
            stroke="url(#vHelixStrandA)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* 4 Major Covalent Disulfide-Style Cross-Bond Bridges Across the Vertical Helix */}
          {DNA_MILESTONE_NODES.map((node) => {
            const y = (node.yPercent / 100) * 520;
            return (
              <g key={node.id}>
                <line
                  x1="68"
                  y1={y}
                  x2="192"
                  y2={y}
                  stroke={node.accent}
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <circle
                  cx="68"
                  cy={y}
                  r="6"
                  fill="var(--surface)"
                  stroke={node.accent}
                  strokeWidth="2.5"
                />
                <circle
                  cx="192"
                  cy={y}
                  r="6"
                  fill="var(--surface)"
                  stroke={node.accent}
                  strokeWidth="2.5"
                />
              </g>
            );
          })}
        </svg>

        {/* 4 Interactive Milestone Bond Nodes Branching Off the Vertical DNA Helix */}
        {DNA_MILESTONE_NODES.map((node) => {
          const Icon = node.icon;
          const isActive = activeId === node.id;
          const isLeft = node.side === "left";

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => onSelectBond(node.id, node.targetId)}
              style={{ top: `${node.yPercent}%` }}
              className={`group absolute -translate-y-1/2 cursor-pointer rounded-2xl border px-4 py-2.5 text-left transition-all duration-300 ${
                /* Mobile: all branch cleanly to the right of the left-aligned helix; Desktop: alternate left/right */
                isLeft
                  ? "left-[36%] right-2 sm:right-[57%] sm:left-4 sm:text-right"
                  : "left-[36%] right-2 sm:right-4 sm:left-[57%] sm:text-left"
              } ${
                isActive
                  ? "scale-[1.03] border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)] shadow-xl"
                  : "border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-md hover:scale-[1.02] hover:border-[var(--ink)]"
              }`}
            >
              {/* — S — S — Covalent Connector Line to Vertical DNA Center */}
              <span
                aria-hidden="true"
                className={`pointer-events-none absolute top-1/2 hidden h-[2px] w-8 -translate-y-1/2 sm:block ${
                  isLeft ? "-right-8" : "-left-8"
                }`}
                style={{ backgroundColor: node.accent }}
              />

              <div
                className={`flex items-center justify-between gap-2 ${
                  isLeft ? "sm:flex-row-reverse" : ""
                }`}
              >
                <span
                  className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9px] font-bold tracking-widest uppercase"
                  style={{
                    backgroundColor: isActive
                      ? "rgba(255,255,255,0.16)"
                      : `${node.accent}1C`,
                    color: isActive ? "var(--canvas)" : node.accent,
                  }}
                >
                  S — S
                </span>
                <Icon
                  className="h-3.5 w-3.5"
                  style={{ color: isActive ? "var(--canvas)" : node.accent }}
                />
              </div>

              <p className="font-display mt-1 text-sm font-bold tracking-[0.08em] uppercase sm:text-base">
                {node.label}
              </p>
              <p
                className={`font-mono text-[10px] ${
                  isActive ? "opacity-75" : "text-[var(--ink-subtle)]"
                }`}
              >
                {node.sublabel}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BajaVisualPanel() {
  const scopes = [
    "Chassis & Roll Cage",
    "Suspension",
    "Steering & Braking",
    "Powertrain",
    "3D CAD & Simulations",
    "Fabrication & Testing",
  ];
  const roles = [
    "Documentation Lead",
    "Finance Coordinator",
    "Purchase Auditor",
    "Main Driver",
  ];

  return (
    <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3.5">
        <div className="flex items-center gap-2">
          <Gauge className="h-4 w-4 text-[var(--ink)]" />
          <span className="font-mono text-xs font-medium text-[var(--ink)]">
            TEAM YANTRAMANAV · 25+ MEMBERS
          </span>
        </div>
        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
          Finals: Jun 19–21, 2026 · HCET Coimbatore
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <p className="font-mono text-[10px] tracking-wider text-[var(--ink-subtle)] uppercase">
            Vehicle Engineering Scope
          </p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {scopes.map((scope) => (
              <span
                key={scope}
                className="inline-flex items-center gap-1 rounded-lg border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-1 text-xs text-[var(--ink)]"
              >
                <Wrench className="h-3 w-3 text-[var(--ink-muted)]" />
                {scope}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="font-mono text-[10px] tracking-wider text-[var(--ink-subtle)] uppercase">
            Leadership &amp; Track Roles
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {roles.map((role) => (
              <div
                key={role}
                className="rounded-lg border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-2 font-mono text-[11px] font-medium text-[var(--ink)]"
              >
                {role}
              </div>
            ))}
          </div>
          <p className="mt-3 font-mono text-[11px] text-[var(--ink-muted)]">
            Mentored by{" "}
            <span className="text-[var(--ink)]">Mr. Gopinath Narayanan</span>
          </p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2 rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)] px-3.5 py-2.5 text-xs text-[var(--ink)]">
        <Award className="h-4 w-4 shrink-0 text-[var(--ink)]" />
        <span>
          <strong>3rd Prize in Mathematical Modelling</strong> &amp;{" "}
          <strong>
            Chairman Special Award for Hardwork, Perseverance &amp; Dedication
          </strong>
        </span>
      </div>
    </div>
  );
}

function BiomarkerVisualPanel({
  project,
  onOpenLightbox,
}: {
  project: ResearchProject;
  onOpenLightbox: (img: LightboxState) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline)] pb-3">
          <div className="flex items-center gap-2">
            <FileCheck2 className="h-4 w-4 text-[var(--ink)]" />
            <span className="font-mono text-xs font-medium text-[var(--ink)]">
              PMID-VERIFIED CLINICAL DOSSIER PIPELINE (.DOCX / .PDF / .MD)
            </span>
          </div>
          <span className="font-mono text-[11px] text-[var(--ink-muted)]">
            GRADE Framework + HITL
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-5">
          {project.stages?.map((stage) => (
            <div
              key={stage}
              className="rounded-xl border border-[var(--hairline)] bg-[var(--surface)] p-2.5 text-center"
            >
              <span className="block text-[11px] leading-snug font-medium text-[var(--ink)]">
                {stage}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 font-mono text-[10px] text-[var(--ink-subtle)] uppercase">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--ink-muted)]" />
            Grounded In:
          </span>
          {project.regulatoryStandards?.map((std) => (
            <span
              key={std}
              className="rounded-full border border-[var(--hairline)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink)]"
            >
              {std}
            </span>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: "/images/biomarker-architecture.jpg",
              title: "Biomarker Validation Strategy — System Architecture",
              caption:
                "Agentic AI + RAG Clinical Dossier Engine: LangGraph, LangSmith, LLM Synonym Expander & Quote-Verified Extractor, Supabase Vector DB, HITL & GRADE Framework.",
            })
          }
          className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-3 text-left transition-all hover:border-[var(--hairline-strong)]"
        >
          <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--hairline)]">
            <Image
              src="/images/biomarker-architecture.jpg"
              alt="Biomarker Validation Strategy architecture thumbnail"
              fill
              sizes="80px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--ink-subtle)] uppercase">
              <ImageIcon className="h-3 w-3" />
              Architecture Blueprint
            </span>
            <p className="mt-0.5 truncate text-sm font-semibold text-[var(--ink)]">
              View System Architecture
            </p>
          </div>
          <ZoomIn className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:scale-110 group-hover:text-[var(--ink)]" />
        </button>

        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: "/images/zenix-bio-certificate.jpg",
              title: "1st Place Certificate — Zenix Bio Hackathon 01",
              caption:
                "Awarded 1st Place (₹17,500 First Prize) at Zenix Bio Hackathon 01 by Agilisium, World Trade Center, Chennai (Dec 2026).",
            })
          }
          className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-3 text-left transition-all hover:border-[var(--hairline-strong)]"
        >
          <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--hairline)]">
            <Image
              src="/images/zenix-bio-certificate.jpg"
              alt="Zenix Bio Hackathon 01 certificate thumbnail"
              fill
              sizes="80px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--ink-subtle)] uppercase">
              <Award className="h-3 w-3" />
              Agilisium · ₹17,500 Prize
            </span>
            <p className="mt-0.5 truncate text-sm font-semibold text-[var(--ink)]">
              View 1st Place Certificate
            </p>
          </div>
          <ZoomIn className="h-4 w-4 shrink-0 text-[var(--ink-muted)] transition-transform group-hover:scale-110 group-hover:text-[var(--ink)]" />
        </button>
      </div>
    </div>
  );
}

function ProjectCard({
  project,
  index,
  onOpenLightbox,
}: {
  project: ResearchProject;
  index: number;
  onOpenLightbox: (img: LightboxState) => void;
}) {
  const prefersReduced = useReducedMotion();
  const DisciplineIcon = DISCIPLINE_ICONS[project.discipline];
  const fromX = index % 2 === 0 ? -36 : 36;

  return (
    <motion.article
      layout
      initial={prefersReduced ? false : { opacity: 0, x: fromX, y: 16 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="editorial-card rounded-[26px] p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-1 font-mono text-[10.5px] font-medium text-[var(--canvas)]">
            <DisciplineIcon className="h-3 w-3" />
            <span>{project.discipline}</span>
          </span>
          <span className="rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink)]">
            {project.dateRange}
          </span>
        </div>

        {(project.recognition || project.metric) && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline)] px-3 py-1 text-xs font-medium text-[var(--ink-muted)]">
            <Award className="h-3.5 w-3.5 shrink-0 text-[var(--ink)]" />
            <span>{project.recognition ?? project.metric}</span>
          </span>
        )}
      </div>

      <div className="mt-5">
        <h4 className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          {project.title}
        </h4>
        <p className="mt-1 text-sm font-medium text-[var(--ink-muted)] sm:text-base">
          {project.subtitle}
        </p>
      </div>

      <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base sm:leading-relaxed">
        {project.summary}
      </p>

      <div className="mt-6">
        {project.visualType === "aquamind" && (
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <DeviceMockup
                title="AquaMind Closed-Loop Console"
                subtitle="ESP32 Node · Strawberry Polyhouse"
              />
            </div>
            <div className="space-y-3 lg:col-span-5">
              {project.highlights.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-muted)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.visualType === "baja" && <BajaVisualPanel />}

        {project.visualType === "biomarker" && (
          <BiomarkerVisualPanel
            project={project}
            onOpenLightbox={onOpenLightbox}
          />
        )}

        {project.visualType === "card" && (
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {project.highlights.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-3.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ink)]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--hairline)] pt-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] text-[var(--ink-muted)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

/**
 * Dedicated Exclusive Milestone Tab View — Displays ONLY the Selected Milestone
 * and smoothly Zooms Out back to the 3D DNA Milestones Hub when scrolled to the bottom.
 */
function ExclusiveMilestoneTabOverlay({
  tabId,
  activeDiscipline,
  onChangeDiscipline,
  onOpenLightbox,
  onZoomOutToHub,
}: {
  tabId: MilestoneCategoryId;
  activeDiscipline: "all" | ResearchDiscipline;
  onChangeDiscipline: (d: "all" | ResearchDiscipline) => void;
  onOpenLightbox: (img: LightboxState) => void;
  onZoomOutToHub: () => void;
}) {
  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const exitTriggeredRef = useRef(false);
  const exitProgressMV = useMotionValue(0);

  const tabScale = useTransform(exitProgressMV, [0, 1], [1, 0.86]);
  const tabOpacity = useTransform(exitProgressMV, [0, 1], [1, 0]);
  const barScaleX = useTransform(exitProgressMV, [0, 1], [0.08, 1]);

  const meta =
    DNA_MILESTONE_NODES.find((n) => n.id === tabId) ?? DNA_MILESTONE_NODES[0];
  const filteredProjects =
    activeDiscipline === "all"
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.discipline === activeDiscipline);

  // Lock background page scroll while inside the dedicated Milestone Tab
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = 0;
    }
    exitTriggeredRef.current = false;
    exitProgressMV.set(0);

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [tabId, exitProgressMV]);

  // Monitor scroll inside the exclusive Tab -> Zoom Out back to 3D Milestones Hub at the bottom
  const handleTabScroll = () => {
    const el = scrollBoxRef.current;
    if (!el || exitTriggeredRef.current) return;

    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    const distFromBottom = maxScroll - el.scrollTop;
    const zoneHeight = 190;

    if (distFromBottom <= zoneHeight) {
      const ratio = Math.min(1, Math.max(0, 1 - distFromBottom / zoneHeight));
      exitProgressMV.set(ratio);
      if (ratio >= 0.92) {
        exitTriggeredRef.current = true;
        onZoomOutToHub();
      }
    } else {
      exitProgressMV.set(0);
    }
  };

  return (
    <motion.div
      ref={scrollBoxRef}
      data-lenis-prevent
      onScroll={handleTabScroll}
      initial={{ opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[75] overflow-y-auto bg-[var(--canvas)]"
    >
      <motion.div
        style={{ scale: tabScale, opacity: tabOpacity }}
        className="mx-auto flex min-h-[calc(100svh+240px)] max-w-6xl flex-col justify-between px-5 pt-6 pb-10 will-change-transform sm:px-8 sm:pt-10"
      >
        <div>
          {/* Exclusive Header — Shows ONLY Active Milestone & Quick Zoom-Out Button */}
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-5">
            <div className="flex items-center gap-3">
              <span
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline-strong)] shadow-sm"
                style={{ backgroundColor: `${meta.accent}1A`, color: meta.accent }}
              >
                <meta.icon className="h-4 w-4" />
              </span>
              <h3 className="font-display text-2xl font-bold tracking-[0.12em] text-[var(--ink)] uppercase sm:text-3xl">
                {meta.label}
              </h3>
            </div>

            <button
              type="button"
              onClick={onZoomOutToHub}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink)] shadow-sm transition-colors hover:border-[var(--ink)]"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>MILESTONES</span>
            </button>
          </div>

          {/* Strict Single-Milestone Content */}
          {tabId === "academic" && (
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {ACADEMIC_JOURNEY.map((item) => (
                <article
                  key={item.id}
                  className="editorial-card flex flex-col justify-between rounded-3xl p-6 sm:p-7"
                >
                  <div>
                    <span className="inline-flex rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--ink)]">
                      {item.period}
                    </span>
                    <h4 className="font-display mt-4 text-xl font-semibold text-[var(--ink)] sm:text-2xl">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs font-medium text-[var(--ink-muted)] sm:text-sm">
                      {item.institution}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {item.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--ink)]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--hairline)] pt-4">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {tabId === "projects" && (
            <>
              <div className="mb-7 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onChangeDiscipline("all")}
                  className={`cursor-pointer rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                    activeDiscipline === "all"
                      ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)]"
                      : "border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  All Domains
                </button>
                {RESEARCH_DISCIPLINES.map((discipline) => {
                  const Icon = DISCIPLINE_ICONS[discipline];
                  const selected = activeDiscipline === discipline;
                  return (
                    <button
                      key={discipline}
                      type="button"
                      onClick={() => onChangeDiscipline(discipline)}
                      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 font-mono text-xs font-medium transition-colors ${
                        selected
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)]"
                          : "border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                      <span>{discipline}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-6">
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onOpenLightbox={onOpenLightbox}
                  />
                ))}
              </div>
            </>
          )}

          {tabId === "internships" && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {INTERNSHIPS_EXPERIENCE.map((exp) => (
                <article
                  key={exp.id}
                  className="editorial-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink)]">
                        {exp.kind}
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                        {exp.period}
                      </span>
                    </div>
                    <h4 className="font-display mt-3 text-lg font-semibold text-[var(--ink)] sm:text-xl">
                      {exp.organization}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-[var(--ink)] sm:text-sm">
                      {exp.role}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                      {exp.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--hairline)] pt-3.5">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}

          {tabId === "hackathons" && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {HACKATHONS_ACHIEVEMENTS.map((ach) => (
                <article
                  key={ach.id}
                  className="editorial-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ink)] px-3 py-1 font-mono text-[10.5px] font-medium text-[var(--canvas)]">
                        <Trophy className="h-3 w-3" />
                        <span>{ach.award}</span>
                      </span>
                      <span className="font-mono text-[11px] text-[var(--ink-subtle)]">
                        {ach.date}
                      </span>
                    </div>

                    <h4 className="font-display mt-4 text-lg font-semibold text-[var(--ink)] sm:text-xl">
                      {ach.event}
                    </h4>
                    <p className="mt-0.5 font-mono text-[11px] text-[var(--ink-subtle)]">
                      {ach.organizer}
                    </p>
                    <p className="mt-2.5 text-xs font-medium text-[var(--ink)] sm:text-sm">
                      {ach.project}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                      {ach.detail}
                    </p>
                  </div>

                  {(ach.hasCertificate || ach.link) && (
                    <div className="mt-4 border-t border-[var(--hairline)] pt-3.5">
                      {ach.hasCertificate && (
                        <button
                          type="button"
                          onClick={() =>
                            onOpenLightbox({
                              src: "/images/zenix-bio-certificate.jpg",
                              title:
                                "1st Place Certificate — Zenix Bio Hackathon 01",
                              caption:
                                "Awarded 1st Place (₹17,500 First Prize) at Zenix Bio Hackathon 01 by Agilisium, World Trade Center, Chennai (Dec 2026).",
                            })
                          }
                          className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink)] underline-offset-4 hover:underline"
                        >
                          <ZoomIn className="h-3.5 w-3.5" />
                          <span>View 1st Place Certificate</span>
                        </button>
                      )}
                      {ach.link && (
                        <a
                          href={ach.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink)] underline-offset-4 hover:underline"
                        >
                          <span>View Verified ORCID Record</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>

        {/* Bottom End-of-Scroll Zoom-Out Zone -> Automatically Zooms Out Back to 3D MILESTONES Hub */}
        <div className="mt-16 flex flex-col items-center justify-center pt-16 pb-12 text-center">
          <div className="h-1 w-40 overflow-hidden rounded-full bg-[var(--hairline-strong)]">
            <motion.div
              style={{ scaleX: barScaleX, transformOrigin: "left", backgroundColor: meta.accent }}
              className="h-full w-full rounded-full"
            />
          </div>
          <p className="mt-3 font-mono text-[11px] tracking-[0.18em] text-[var(--ink-subtle)] uppercase">
            Scroll End · Zoom Out to Milestones
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function MilestonesReducedFallback() {
  const [activeBond, setActiveBond] = useState<MilestoneCategoryId>("academic");
  const [activeDiscipline, setActiveDiscipline] = useState<
    "all" | ResearchDiscipline
  >("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  return (
    <section id="milestones" className="mx-auto max-w-5xl px-4 py-12 sm:px-8">
      <VerticalDNAFallbackPanel
        activeId={activeBond}
        onSelectBond={(id) => setActiveBond(id)}
      />
      <div className="mt-8">
        <ExclusiveMilestoneTabOverlay
          tabId={activeBond}
          activeDiscipline={activeDiscipline}
          onChangeDiscipline={setActiveDiscipline}
          onOpenLightbox={setLightbox}
          onZoomOutToHub={() => {}}
        />
      </div>
      {lightbox && (
        <div
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            className="text-white"
          >
            Close
          </button>
        </div>
      )}
    </section>
  );
}
