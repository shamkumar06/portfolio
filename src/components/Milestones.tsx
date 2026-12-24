"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  type MotionValue,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowUp,
  Award,
  Briefcase,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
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
  User,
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
  ZENIX_BIO_GALLERY,
  type GalleryPhoto,
  type MilestoneCategoryId,
  type ResearchDiscipline,
  type ResearchProject,
} from "@/data/portfolio";
import { DeviceMockup } from "./DeviceMockup";

interface LightboxState {
  src: string;
  title: string;
  caption: string;
  type?: "image" | "video";
  gallery?: GalleryPhoto[];
  initialIndex?: number;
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
      <LightboxModal lightbox={lightbox} onClose={() => setLightbox(null)} />
    </>
  );
}

function LightboxModal({
  lightbox,
  onClose,
}: {
  lightbox: LightboxState | null;
  onClose: () => void;
}) {
  const [galleryIndex, setGalleryIndex] = useState(0);
  const items = lightbox?.gallery;
  const hasGallery = Boolean(items && items.length > 1);

  useEffect(() => {
    setGalleryIndex(lightbox?.initialIndex ?? 0);
  }, [lightbox]);

  const stepGallery = useCallback(
    (delta: number) => {
      if (!items || items.length === 0) return;
      setGalleryIndex((prev) => (prev + delta + items.length) % items.length);
    },
    [items]
  );

  useEffect(() => {
    if (!hasGallery) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") stepGallery(-1);
      else if (e.key === "ArrowRight") stepGallery(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [hasGallery, stepGallery]);

  const activePhoto = items?.[galleryIndex];
  const displaySrc = activePhoto?.src ?? lightbox?.src ?? "";
  const displayCaption = activePhoto?.caption ?? lightbox?.caption ?? "";

  return (
    <AnimatePresence>
      {lightbox && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-black/85 p-4 md:backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="editorial-card max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl p-4 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4 pb-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-semibold text-[var(--ink)] sm:text-xl">
                    {lightbox.title}
                  </h3>
                  {hasGallery && items && (
                    <span className="rounded-full bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[var(--ink-muted)]">
                      {galleryIndex + 1} / {items.length}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-xs text-[var(--ink-muted)] sm:text-sm">
                  {displayCaption}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div
              className={`relative w-full overflow-hidden rounded-2xl border border-[var(--hairline)] ${
                lightbox.type === "video"
                  ? "h-[min(70vh,560px)] bg-black"
                  : hasGallery
                    ? "h-[min(66vh,540px)] bg-neutral-950"
                    : "aspect-[16/10] bg-black/10"
              }`}
            >
              {lightbox.type === "video" ? (
                <video
                  src={displaySrc}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={displaySrc}
                  alt={displayCaption || lightbox.title}
                  fill
                  sizes="(max-width: 1024px) 95vw, 900px"
                  className="object-contain"
                />
              )}

              {hasGallery && (
                <>
                  <button
                    type="button"
                    onClick={() => stepGallery(-1)}
                    aria-label="Previous event photo"
                    className="absolute top-1/2 left-3 z-10 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-transform hover:scale-110"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => stepGallery(1)}
                    aria-label="Next event photo"
                    className="absolute top-1/2 right-3 z-10 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/60 text-white backdrop-blur-sm transition-transform hover:scale-110"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {hasGallery && items && (
              <div className="mt-3 flex items-center gap-2 overflow-x-auto pb-1">
                {items.map((item, idx) => (
                  <button
                    key={item.src}
                    type="button"
                    onClick={() => setGalleryIndex(idx)}
                    aria-label={`View photo ${idx + 1}: ${item.caption}`}
                    className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-lg border transition-all ${
                      idx === galleryIndex
                        ? "scale-105 border-cyan-400 ring-2 ring-cyan-400/50"
                        : "border-[var(--hairline)] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="64px"
                      className={`object-cover ${item.focus ?? "object-center"}`}
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const MOLECULAR_NODES: {
  x: number;
  y: number;
  size: number;
  ring: string;
  tag: string;
  driftX: number;
  driftY: number;
  duration: number;
}[] = [
  {
    // 0: architecture-pitch.jpg
    x: 50,
    y: 47,
    size: 220,
    ring: "#06B6D4",
    tag: "Architecture Pitch",
    driftX: 5,
    driftY: -8,
    duration: 5.6,
  },
  {
    // 1: medals-awards-collage.jpg
    x: 14,
    y: 23,
    size: 184,
    ring: "#F59E0B",
    tag: "1st Place Medals",
    driftX: -6,
    driftY: 7,
    duration: 6.2,
  },
  {
    // 2: certificates-excellence-participation.jpg
    x: 37,
    y: 15,
    size: 162,
    ring: "#10B981",
    tag: "Winner Certificates",
    driftX: 5,
    driftY: 6,
    duration: 5.9,
  },
  {
    // 3: agilisium-cohort-group.jpg
    x: 66,
    y: 16,
    size: 178,
    ring: "#8B5CF6",
    tag: "Agilisium Cohort",
    driftX: -5,
    driftY: 6,
    duration: 6.5,
  },
  {
    // 4: team-podium-pitch.jpg
    x: 86,
    y: 34,
    size: 174,
    ring: "#EC4899",
    tag: "Team Podium Pitch",
    driftX: 6,
    driftY: -6,
    duration: 6.0,
  },
  {
    // 5: demo-day-gps-collage.jpg
    x: 15,
    y: 72,
    size: 180,
    ring: "#3B82F6",
    tag: "Demo Day · Perungudi",
    driftX: -5,
    driftY: -7,
    duration: 6.3,
  },
  {
    // 6: demo-day-wristbands.jpg
    x: 48,
    y: 83,
    size: 162,
    ring: "#06B6D4",
    tag: "Demo Day Wristbands",
    driftX: 5,
    driftY: -5,
    duration: 5.7,
  },
  {
    // 7: sham-blazer-portrait.jpg
    x: 82,
    y: 75,
    size: 180,
    ring: "#10B981",
    tag: "Agilisium Venue",
    driftX: -6,
    driftY: 6,
    duration: 6.6,
  },
];

const MOLECULAR_BONDS: [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [0, 7],
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 7],
  [7, 6],
  [6, 5],
  [5, 1],
];

const AMBIENT_SPORES = [
  { x: 26, y: 47, r: 4.5, color: "#06B6D4", dur: 7 },
  { x: 74, y: 49, r: 5.5, color: "#8B5CF6", dur: 8.2 },
  { x: 52, y: 20, r: 3.5, color: "#F59E0B", dur: 6.5 },
  { x: 35, y: 66, r: 4.5, color: "#10B981", dur: 7.6 },
  { x: 64, y: 64, r: 4, color: "#EC4899", dur: 6.9 },
  { x: 6, y: 50, r: 4, color: "#3B82F6", dur: 8.5 },
  { x: 94, y: 54, r: 4.5, color: "#F59E0B", dur: 7.4 },
];

function HackathonGalleryShowcase({
  gallery,
  eventTitle,
  onOpenLightbox,
}: {
  gallery: GalleryPhoto[];
  eventTitle: string;
  onOpenLightbox: (img: LightboxState) => void;
}) {
  const prefersReduced = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <div className="mt-5">
      {/* Desktop Interactive Realistic Biotech Molecular Constellation (md+) */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative hidden h-[640px] w-full overflow-hidden rounded-3xl border border-[var(--hairline-strong)] bg-[#070913] shadow-2xl md:block lg:h-[680px]"
      >
        {/* Realistic Laboratory Dark-Field Microscopy Backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 68% 62% at 50% 47%, rgba(6,182,212,0.16) 0%, rgba(99,102,241,0.11) 42%, rgba(7,9,19,0.98) 82%)",
          }}
        />

        {/* Realistic Vector Chemical Hex-Lattice + Optical Microscope Calibration Reticle */}
        <svg
          viewBox="0 0 1000 680"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
        >
          <defs>
            <pattern
              id="bioHexLattice"
              width="72"
              height="62.35"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M18 0 L54 0 L72 31.18 L54 62.35 L18 62.35 L0 31.18 Z"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.09"
                strokeWidth="0.9"
              />
              <circle cx="18" cy="0" r="1.4" fill="#38BDF8" fillOpacity="0.18" />
              <circle cx="54" cy="62.35" r="1.4" fill="#8B5CF6" fillOpacity="0.18" />
            </pattern>
            <radialGradient id="reticleMaskGrad" cx="50%" cy="48%" r="52%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="72%" stopColor="white" stopOpacity="0.45" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>
            <mask id="hexFadeMask">
              <rect width="1000" height="680" fill="url(#reticleMaskGrad)" />
            </mask>
          </defs>

          {/* Subtle Benzene / Hexagonal Molecular Mesh */}
          <rect
            width="1000"
            height="680"
            fill="url(#bioHexLattice)"
            mask="url(#hexFadeMask)"
          />

          {/* Calibrated Optical Microscope Crosshair & Degree Rings */}
          <g stroke="#38BDF8" strokeOpacity="0.2" fill="none">
            <circle cx="500" cy="320" r="158" strokeWidth="1" strokeDasharray="3 5" />
            <circle cx="500" cy="320" r="265" strokeWidth="1.1" strokeDasharray="12 8" />
            <circle cx="500" cy="320" r="370" strokeWidth="0.8" strokeDasharray="4 10" />
            <line x1="500" y1="24" x2="500" y2="616" strokeWidth="0.7" strokeDasharray="2 8" />
            <line x1="60" y1="320" x2="940" y2="320" strokeWidth="0.7" strokeDasharray="2 8" />
          </g>

          {/* Precision Compass Degree Ticks on Outer Microscope Ring */}
          {Array.from({ length: 24 }, (_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const rIn = i % 3 === 0 ? 255 : 260;
            const rOut = 268;
            return (
              <line
                key={i}
                x1={500 + Math.cos(angle) * rIn}
                y1={320 + Math.sin(angle) * rIn}
                x2={500 + Math.cos(angle) * rOut}
                y2={320 + Math.sin(angle) * rOut}
                stroke={i % 6 === 0 ? "#22D3EE" : "#818CF8"}
                strokeOpacity={i % 3 === 0 ? "0.45" : "0.22"}
                strokeWidth={i % 3 === 0 ? "1.6" : "0.9"}
              />
            );
          })}
        </svg>

        {/* Slowly Rotating Precision Vector Ring Around Nucleus */}
        {!prefersReduced && (
          <motion.svg
            viewBox="0 0 320 320"
            aria-hidden="true"
            animate={{ rotate: 360 }}
            transition={{ duration: 42, repeat: Infinity, ease: "linear" }}
            className="pointer-events-none absolute top-[47%] left-1/2 h-[296px] w-[296px] -translate-x-1/2 -translate-y-1/2 will-change-transform"
          >
            <circle
              cx="160"
              cy="160"
              r="142"
              fill="none"
              stroke="#22D3EE"
              strokeOpacity="0.35"
              strokeWidth="1.2"
              strokeDasharray="26 14 6 14"
            />
            <circle cx="160" cy="18" r="4" fill="#22D3EE" />
            <circle cx="160" cy="302" r="3.5" fill="#A78BFA" />
            <circle cx="18" cy="160" r="3" fill="#FBBF24" />
            <circle cx="302" cy="160" r="3" fill="#34D399" />
          </motion.svg>
        )}

        {/* Free-Floating Glowing Micro-Vesicles */}
        {!prefersReduced &&
          AMBIENT_SPORES.map((spore, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              animate={{
                y: [-8, 0, 8, 0, -8],
                x: [0, 8, 0, -8, 0],
                opacity: [0.35, 0.85, 0.45, 0.85, 0.35],
              }}
              transition={{
                duration: spore.dur * 1.45,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: `${spore.x}%`,
                top: `${spore.y}%`,
                width: spore.r * 2,
                height: spore.r * 2,
                background: `radial-gradient(circle at 30% 30%, #ffffff, ${spore.color})`,
                boxShadow: `0 0 14px ${spore.color}`,
              }}
              className="pointer-events-none absolute rounded-full will-change-transform"
            />
          ))}

        {/* Realistic Curved Double-Strand Covalent Bond Network */}
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <defs>
            <linearGradient id="bondGlowGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#22D3EE" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>

          {MOLECULAR_BONDS.map(([a, b], bIdx) => {
            const nodeA = MOLECULAR_NODES[a];
            const nodeB = MOLECULAR_NODES[b];
            if (!nodeA || !nodeB) return null;
            const x1 = nodeA.x;
            const y1 = nodeA.y;
            const x2 = nodeB.x;
            const y2 = nodeB.y;
            const midX = (x1 + x2) / 2 + (bIdx % 2 === 0 ? 2.2 : -2.2);
            const midY = (y1 + y2) / 2 + (bIdx % 2 === 0 ? -1.8 : 1.8);
            const dCurve = `M ${x1} ${y1} Q ${midX} ${midY} ${x2} ${y2}`;
            const isHighlighted = hoveredIdx === a || hoveredIdx === b;

            return (
              <g key={bIdx}>
                {/* Soft outer luminous bond sheath */}
                <path
                  d={dCurve}
                  fill="none"
                  stroke={isHighlighted ? nodeA.ring : "url(#bondGlowGrad)"}
                  strokeOpacity={isHighlighted ? 0.42 : 0.14}
                  strokeWidth={isHighlighted ? 1.15 : 0.65}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                />
                {/* Primary crisp covalent filament */}
                <path
                  d={dCurve}
                  fill="none"
                  stroke={isHighlighted ? "#ffffff" : nodeA.ring}
                  strokeOpacity={isHighlighted ? 0.95 : 0.44}
                  strokeWidth={isHighlighted ? 0.42 : 0.24}
                  strokeDasharray="1.8 1.2"
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                />
                {/* Mid-bond covalent junction electron bead */}
                <circle
                  cx={midX}
                  cy={midY}
                  r={isHighlighted ? 0.65 : 0.38}
                  fill={isHighlighted ? "#ffffff" : nodeA.ring}
                  fillOpacity={isHighlighted ? 0.95 : 0.55}
                  className="transition-all duration-500 ease-out"
                />
              </g>
            );
          })}
        </svg>

        {/* 8 Large Realistic 3D-Glass Bio-Membrane Photo Molecules (Pure GPU Transform Motion) */}
        {gallery.map((photo, idx) => {
          const spec =
            MOLECULAR_NODES[idx] ?? MOLECULAR_NODES[idx % MOLECULAR_NODES.length];
          const isHovered = hoveredIdx === idx;
          const isDimmed = hoveredIdx !== null && !isHovered;
          const burstX = (50 - spec.x) * 4.2;
          const burstY = (47 - spec.y) * 3.2;

          return (
            <div
              key={photo.src}
              style={{
                left: `${spec.x}%`,
                top: `${spec.y}%`,
                width: spec.size,
                height: spec.size,
                zIndex: isHovered ? 35 : idx === 0 ? 18 : 12,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
            >
              {/* Scroll-Triggered Smooth GPU Dispersion from Center */}
              <motion.div
                initial={
                  prefersReduced
                    ? false
                    : {
                        x: burstX,
                        y: burstY,
                        scale: 0.35,
                        opacity: 0,
                      }
                }
                whileInView={{
                  x: 0,
                  y: 0,
                  scale: 1,
                  opacity: 1,
                }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  type: "spring",
                  stiffness: 78,
                  damping: 22,
                  mass: 0.95,
                  delay: idx * 0.055,
                }}
                className="h-full w-full will-change-transform"
              >
                {/* Instant Zero-Lag Hover Scale & Focus */}
                <motion.div
                  animate={{
                    scale: isHovered ? 1.11 : isDimmed ? 0.95 : 1,
                    opacity: isDimmed ? 0.72 : 1,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 280,
                    damping: 28,
                    mass: 0.5,
                  }}
                  className="h-full w-full will-change-transform"
                >
                  {/* Continuous Fluid Elliptical Membrane Float */}
                  <motion.div
                    animate={
                      prefersReduced
                        ? undefined
                        : {
                            x: [0, spec.driftX, 0, -spec.driftX, 0],
                            y: [-spec.driftY, 0, spec.driftY, 0, -spec.driftY],
                            rotate: [
                              0,
                              idx % 2 === 0 ? 1.2 : -1.2,
                              0,
                              idx % 2 === 0 ? -1.2 : 1.2,
                              0,
                            ],
                          }
                    }
                    transition={{
                      duration: spec.duration * 1.65,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="relative h-full w-full will-change-transform"
                  >
                {/* Realistic Outer Phospholipid Double-Ring SVG Aura */}
                <svg
                  viewBox="0 0 200 200"
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2.5 h-[calc(100%+20px)] w-[calc(100%+20px)]"
                >
                  <circle
                    cx="100"
                    cy="100"
                    r="95"
                    fill="none"
                    stroke={spec.ring}
                    strokeOpacity={isHovered ? "0.75" : "0.28"}
                    strokeWidth={isHovered ? "1.6" : "1"}
                    strokeDasharray="10 6"
                    className="transition-all duration-300 ease-out"
                  />
                  {/* Specular Orbit Electron Dots on Membrane Rim */}
                  <circle cx="100" cy="5" r="3" fill={spec.ring} />
                  <circle cx="195" cy="100" r="2.2" fill="#ffffff" fillOpacity="0.7" />
                </svg>

                <button
                  type="button"
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  onClick={() =>
                    onOpenLightbox({
                      src: photo.src,
                      title: `${eventTitle} · Agilisium Chennai`,
                      caption: photo.caption,
                      gallery,
                      initialIndex: idx,
                    })
                  }
                  aria-label={`${spec.tag}: ${photo.caption}`}
                  style={{
                    borderColor: isHovered ? "#ffffff" : `${spec.ring}E6`,
                    boxShadow: isHovered
                      ? `0 0 42px ${spec.ring}AA, 0 18px 36px rgba(0,0,0,0.65), inset 0 0 22px rgba(255,255,255,0.28)`
                      : `0 14px 32px rgba(0,0,0,0.65), 0 0 22px ${spec.ring}44, inset 0 0 14px rgba(255,255,255,0.16)`,
                  }}
                  className="group relative h-full w-full cursor-pointer overflow-hidden rounded-full border-[2.5px] bg-neutral-900 text-left transition-all duration-300 ease-out"
                >
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="240px"
                    className={`object-cover transition-transform duration-500 ease-out group-hover:scale-108 ${
                      photo.focus ?? "object-center"
                    }`}
                  />

                  {/* Realistic 3D Curved Glass Lens Specular Crescent + Rim Caustic */}
                  <svg
                    viewBox="0 0 200 200"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                  >
                    <defs>
                      <linearGradient id={`glassSheen-${idx}`} x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.46" />
                        <stop offset="55%" stopColor="#ffffff" stopOpacity="0.06" />
                        <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <ellipse
                      cx="84"
                      cy="42"
                      rx="56"
                      ry="24"
                      transform="rotate(-18 84 42)"
                      fill={`url(#glassSheen-${idx})`}
                    />
                    <circle
                      cx="100"
                      cy="100"
                      r="96"
                      fill="none"
                      stroke="white"
                      strokeOpacity="0.22"
                      strokeWidth="2.5"
                    />
                  </svg>
                </button>

                {/* Crisp Unclipped External Glass Label Pill Below Bubble */}
                <div className="pointer-events-none absolute -bottom-3 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap">
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border bg-[#0b1020]/92 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold tracking-wider text-white uppercase shadow-lg backdrop-blur-md"
                    style={{ borderColor: `${spec.ring}99` }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: spec.ring }}
                    />
                    <span>{spec.tag}</span>
                  </span>
                </div>
                  </motion.div>
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Mobile (< md): Large Staggered 2-Column Realistic Bio-Bubble Hive */}
      <div className="relative grid grid-cols-2 gap-x-3 gap-y-6 rounded-3xl border border-[var(--hairline-strong)] bg-[#070913] px-3.5 pt-4 pb-6 md:hidden">
        {gallery.map((photo, idx) => {
          const spec =
            MOLECULAR_NODES[idx] ?? MOLECULAR_NODES[idx % MOLECULAR_NODES.length];
          const isStaggered = idx % 2 === 1;
          return (
            <motion.div
              key={photo.src}
              initial={
                prefersReduced
                  ? false
                  : { opacity: 0, scale: 0.5, y: 24 }
              }
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              transition={{
                type: "spring",
                stiffness: 220,
                damping: 18,
                delay: Math.min(0.24, idx * 0.045),
              }}
              className={`relative mx-auto w-full max-w-[178px] ${
                isStaggered ? "mt-4" : ""
              }`}
            >
              <motion.button
                type="button"
                whileTap={prefersReduced ? undefined : { scale: 0.94 }}
                onClick={() =>
                  onOpenLightbox({
                    src: photo.src,
                    title: `${eventTitle} · Agilisium Chennai`,
                    caption: photo.caption,
                    gallery,
                    initialIndex: idx,
                  })
                }
                style={{
                  borderColor: `${spec.ring}E6`,
                  boxShadow: `0 10px 24px rgba(0,0,0,0.55), 0 0 16px ${spec.ring}44`,
                }}
                className="group relative aspect-square w-full cursor-pointer overflow-hidden rounded-full border-2 bg-neutral-900"
              >
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="45vw"
                  className={`object-cover ${photo.focus ?? "object-center"}`}
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full"
                  style={{
                    background:
                      "radial-gradient(circle at 28% 20%, rgba(255,255,255,0.28) 0%, transparent 45%)",
                  }}
                />
              </motion.button>
              <div className="pointer-events-none absolute -bottom-2.5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap">
                <span
                  className="inline-flex items-center gap-1 rounded-full border bg-[#0b1020]/92 px-2 py-0.5 font-mono text-[8.5px] font-semibold tracking-wider text-white uppercase shadow-md"
                  style={{ borderColor: `${spec.ring}88` }}
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: spec.ring }}
                  />
                  <span>{spec.tag}</span>
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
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

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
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

        <button
          type="button"
          onClick={() =>
            onOpenLightbox({
              src: ZENIX_BIO_GALLERY[0].src,
              title: "Zenix Bio Hackathon 01 · Agilisium Chennai",
              caption: ZENIX_BIO_GALLERY[0].caption,
              gallery: ZENIX_BIO_GALLERY,
              initialIndex: 0,
            })
          }
          className="group flex cursor-pointer items-center gap-3.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-3 text-left transition-all hover:border-[var(--hairline-strong)]"
        >
          <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--hairline)]">
            <Image
              src="/images/zenix-bio/medals-awards-collage.jpg"
              alt="Zenix Bio Hackathon Demo Day & Gold Medals"
              fill
              sizes="80px"
              className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[var(--ink-subtle)] uppercase">
              <Trophy className="h-3 w-3" />
              Demo Day &amp; Awards
            </span>
            <p className="mt-0.5 truncate text-sm font-semibold text-[var(--ink)]">
              View Event Gallery (8)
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

  return (
    <motion.article
      layout
      initial={
        prefersReduced
          ? false
          : {
              opacity: 0,
              scale: 0.42,
              y: 44,
              borderRadius: "9999px",
            }
      }
      animate={{
        opacity: 1,
        scale: 1,
        y: 0,
        borderRadius: "26px",
      }}
      exit={
        prefersReduced
          ? { opacity: 0 }
          : {
              opacity: 0,
              scale: 0.45,
              borderRadius: "9999px",
            }
      }
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 19,
        mass: 0.68,
        delay: 0.08 + index * 0.075,
      }}
      className="editorial-card overflow-hidden p-6 sm:p-8"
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

const BUBBLE_SHARDS = [
  { angle: -155, dist: 230, size: 18, delay: 0.02 },
  { angle: -115, dist: 270, size: 12, delay: 0.05 },
  { angle: -70, dist: 240, size: 22, delay: 0.01 },
  { angle: -30, dist: 290, size: 14, delay: 0.04 },
  { angle: 15, dist: 260, size: 20, delay: 0.03 },
  { angle: 55, dist: 235, size: 15, delay: 0.06 },
  { angle: 105, dist: 275, size: 19, delay: 0.02 },
  { angle: 145, dist: 245, size: 13, delay: 0.05 },
  { angle: 175, dist: 210, size: 16, delay: 0.04 },
  { angle: -5, dist: 195, size: 11, delay: 0.03 },
];

function BubbleBurstStage({ accent, burstKey }: { accent: string; burstKey: string }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[78] flex items-center justify-center overflow-hidden"
    >
      {/* Primary Expanding Shattered Bubble Rim */}
      <motion.div
        initial={{ scale: 0.18, opacity: 0.9, borderWidth: "6px" }}
        animate={{ scale: 2.7, opacity: 0, borderWidth: "1px" }}
        transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
        style={{ borderColor: accent }}
        className="h-44 w-44 rounded-full border-solid shadow-[0_0_40px_rgba(255,255,255,0.2)]"
      />
      {/* Secondary Inner Liquid Ring */}
      <motion.div
        initial={{ scale: 0.08, opacity: 0.75 }}
        animate={{ scale: 2.1, opacity: 0 }}
        transition={{ duration: 0.52, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        style={{
          background: `radial-gradient(circle, transparent 58%, ${accent}33 78%, transparent 100%)`,
        }}
        className="absolute h-52 w-52 rounded-full"
      />
      {/* Broken Bubble Droplets Scattering Outward */}
      {BUBBLE_SHARDS.map((shard, idx) => {
        const rad = (shard.angle * Math.PI) / 180;
        const tx = Math.cos(rad) * shard.dist;
        const ty = Math.sin(rad) * shard.dist;
        return (
          <motion.span
            key={idx}
            initial={{ x: 0, y: 0, scale: 1.15, opacity: 0.95 }}
            animate={{ x: tx, y: ty, scale: 0.1, opacity: 0 }}
            transition={{
              duration: 0.58,
              delay: shard.delay,
              ease: [0.16, 1, 0.3, 1],
            }}
            style={{
              width: shard.size,
              height: shard.size,
              borderColor: accent,
              background: `radial-gradient(circle at 30% 30%, #ffffffcc, ${accent}55)`,
            }}
            className="absolute rounded-full border shadow-sm"
          />
        );
      })}
    </div>
  );
}

const ACADEMIC_IRREGULAR_SHAPES = [
  {
    id: "acad-clip-0",
    // Organic Tilted Bio-Pebble
    dClip:
      "M 0.08,0.18 C 0.25,0.02 0.70,0.02 0.88,0.14 C 0.99,0.24 0.99,0.68 0.86,0.88 C 0.72,0.99 0.28,0.98 0.12,0.86 C 0.01,0.74 0.01,0.34 0.08,0.18 Z",
    dOverlay:
      "M 12.8,19.8 C 40,2.2 112,2.2 140.8,15.4 C 158.4,26.4 158.4,74.8 137.6,96.8 C 115.2,108.9 44.8,107.8 19.2,94.6 C 1.6,81.4 1.6,37.4 12.8,19.8 Z",
    nodes: [
      { cx: 140.8, cy: 15.4 },
      { cx: 19.2, cy: 94.6 },
    ],
  },
  {
    id: "acad-clip-1",
    // Architectural Slanted Beam & Elliptical Lobe
    dClip:
      "M 0.06,0.18 C 0.06,0.05 0.16,0.02 0.36,0.05 L 0.78,0.12 C 0.94,0.15 0.99,0.32 0.96,0.56 C 0.93,0.84 0.76,0.98 0.48,0.96 C 0.22,0.94 0.04,0.84 0.04,0.62 Z",
    dOverlay:
      "M 9.6,19.8 C 9.6,5.5 25.6,2.2 57.6,5.5 L 124.8,13.2 C 150.4,16.5 158.4,35.2 153.6,61.6 C 148.8,92.4 121.6,107.8 76.8,105.6 C 35.2,103.4 6.4,92.4 6.4,68.2 Z",
    nodes: [
      { cx: 124.8, cy: 13.2 },
      { cx: 6.4, cy: 68.2 },
    ],
  },
  {
    id: "acad-clip-2",
    // Sculpted Horizon Wave Silhouette
    dClip:
      "M 0.03,0.26 C 0.22,0.04 0.48,0.16 0.70,0.05 C 0.88,0.01 0.98,0.14 0.97,0.38 C 0.96,0.72 0.84,0.96 0.56,0.95 C 0.32,0.94 0.14,0.82 0.04,0.68 C 0.01,0.54 0.01,0.38 0.03,0.26 Z",
    dOverlay:
      "M 4.8,28.6 C 35.2,4.4 76.8,17.6 112,5.5 C 140.8,1.1 156.8,15.4 155.2,41.8 C 153.6,79.2 134.4,105.6 89.6,104.5 C 51.2,103.4 22.4,90.2 6.4,74.8 C 1.6,59.4 1.6,41.8 4.8,28.6 Z",
    nodes: [
      { cx: 112, cy: 5.5 },
      { cx: 6.4, cy: 74.8 },
    ],
  },
  {
    id: "acad-clip-3",
    // Chamfered Asymmetric Crystal / Bio-Prism
    dClip:
      "M 0.16,0.09 Q 0.22,0.03 0.32,0.03 L 0.78,0.05 Q 0.88,0.06 0.91,0.15 L 0.97,0.36 Q 0.99,0.44 0.96,0.53 L 0.85,0.86 Q 0.81,0.95 0.71,0.95 L 0.22,0.97 Q 0.12,0.97 0.09,0.88 L 0.03,0.58 Q 0.01,0.49 0.04,0.40 Z",
    dOverlay:
      "M 25.6,9.9 Q 35.2,3.3 51.2,3.3 L 124.8,5.5 Q 140.8,6.6 145.6,16.5 L 155.2,39.6 Q 158.4,48.4 153.6,58.3 L 136,94.6 Q 129.6,104.5 113.6,104.5 L 35.2,106.7 Q 19.2,106.7 14.4,96.8 L 4.8,63.8 Q 1.6,53.9 6.4,44 Z",
    nodes: [
      { cx: 145.6, cy: 16.5 },
      { cx: 14.4, cy: 96.8 },
    ],
  },
] as const;

const INDUSTRIAL_ROUTE_SHAPE = {
  id: "acad-clip-route",
  dClip:
    "M 0.10,0.12 C 0.34,0.01 0.72,0.04 0.90,0.16 C 0.99,0.28 0.98,0.72 0.86,0.89 C 0.70,0.99 0.26,0.97 0.10,0.84 C 0.01,0.70 0.01,0.28 0.10,0.12 Z",
  dOverlay:
    "M 16,13.2 C 54.4,1.1 115.2,4.4 144,17.6 C 158.4,30.8 156.8,79.2 137.6,97.9 C 112,108.9 41.6,106.7 16,92.4 C 1.6,77 1.6,30.8 16,13.2 Z",
} as const;

function IndustrialRouteVectorCard({
  accent,
  prefersReduced,
}: {
  accent: string;
  prefersReduced: boolean | null;
}) {
  const hubs = [
    { x: 75, y: 155, label: "Chennai", sub: "Eppendorf · Nagalkeni STP", color: "#06B6D4" },
    { x: 195, y: 95, label: "Hosur", sub: "Sankar Biotech", color: "#10B981" },
    { x: 315, y: 148, label: "Mysore", sub: "CFTRI · Murntoiye", color: "#8B5CF6" },
  ];

  return (
    <div className="relative aspect-[16/11] w-full select-none">
      {/* Offset Translucent Irregular Vector Echo */}
      <svg
        viewBox="0 0 160 110"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full translate-x-2 translate-y-2 opacity-65"
      >
        <path
          d={INDUSTRIAL_ROUTE_SHAPE.dOverlay}
          fill={`${accent}1C`}
          stroke={accent}
          strokeOpacity="0.28"
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Frameless Organic Vector Canvas */}
      <div
        className="relative h-full w-full overflow-hidden bg-[var(--surface)]/85 p-6 backdrop-blur-md sm:p-7"
        style={{
          clipPath: `url(#${INDUSTRIAL_ROUTE_SHAPE.id})`,
          WebkitClipPath: `url(#${INDUSTRIAL_ROUTE_SHAPE.id})`,
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 22% 24%, ${accent}22 0%, transparent 56%), radial-gradient(circle at 82% 78%, #06B6D41E 0%, transparent 56%)`,
          }}
        />
        <div className="relative z-10 flex items-center justify-between px-2">
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
            Field Expedition Topology
          </span>
          <span className="rounded-full border border-[var(--hairline-strong)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[9.5px] text-[var(--ink-muted)]">
            South India · 3 Hubs
          </span>
        </div>

        <svg
          viewBox="0 0 390 215"
        className="relative z-10 h-[calc(100%-22px)] w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#06B6D4" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#8B5CF6" />
          </linearGradient>
        </defs>

        {/* Precision Coordinate Grid Rings */}
        <circle
          cx="195"
          cy="125"
          r="92"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.08"
          strokeDasharray="4 6"
        />
        <motion.circle
          cx="195"
          cy="125"
          r="62"
          fill="none"
          stroke={accent}
          strokeOpacity="0.22"
          strokeDasharray="10 8"
          animate={prefersReduced ? undefined : { rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "195px 125px" }}
        />

        {/* Animated Bioprocess Route Curve */}
        <motion.path
          d="M 75 155 Q 135 80 195 95 T 315 148"
          fill="none"
          stroke="url(#routeGrad)"
          strokeWidth="2.4"
          strokeLinecap="round"
          initial={prefersReduced ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Subtle Secondary Dashed Telemetry Loop */}
        <motion.path
          d="M 75 155 Q 195 195 315 148"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          animate={
            prefersReduced ? undefined : { strokeDashoffset: [0, -24] }
          }
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />

        {hubs.map((hub, i) => (
          <g key={hub.label}>
            {!prefersReduced && (
              <motion.circle
                cx={hub.x}
                cy={hub.y}
                r="14"
                fill={hub.color}
                initial={{ opacity: 0.28, scale: 0.7 }}
                animate={{ opacity: [0.32, 0.05, 0.32], scale: [0.75, 1.35, 0.75] }}
                transition={{
                  duration: 2.8,
                  delay: i * 0.65,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                style={{ transformOrigin: `${hub.x}px ${hub.y}px` }}
              />
            )}
            <circle
              cx={hub.x}
              cy={hub.y}
              r="6"
              fill={hub.color}
              stroke="var(--surface)"
              strokeWidth="2"
            />
            <text
              x={hub.x}
              y={hub.y - 16}
              textAnchor="middle"
              fill="currentColor"
              fontSize="11"
              fontWeight="700"
            >
              {hub.label}
            </text>
            <text
              x={hub.x}
              y={hub.y + 24}
              textAnchor="middle"
              fill="currentColor"
              opacity="0.62"
              fontSize="8.2"
            >
              {hub.sub}
            </text>
          </g>
        ))}
        </svg>
      </div>

      {/* Animated Flowing Dashed Contour Ring Around the Organic Route Shape */}
      <motion.svg
        viewBox="0 0 160 110"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full scale-[1.025]"
      >
        <motion.path
          d={INDUSTRIAL_ROUTE_SHAPE.dOverlay}
          fill="none"
          stroke={accent}
          strokeOpacity="0.45"
          strokeWidth="1.25"
          strokeDasharray="6 6"
          vectorEffect="non-scaling-stroke"
          animate={
            prefersReduced ? undefined : { strokeDashoffset: [0, -36] }
          }
          transition={{ duration: 4.8, repeat: Infinity, ease: "linear" }}
        />
      </motion.svg>
    </div>
  );
}

/**
 * Dedicated Exclusive Milestone Tab View — Displays ONLY the Selected Milestone
 * bursting newly out of a shattered bubble animation, and smoothly Zooms Out back to Hub on scroll end.
 */
function ExclusiveMilestoneTabOverlay({
  tabId,
  activeDiscipline,
  onChangeDiscipline,
  onOpenLightbox,
  onZoomOutToHub,
  inlineMode = false,
  lightweightMobile = false,
}: {
  tabId: MilestoneCategoryId;
  activeDiscipline: "all" | ResearchDiscipline;
  onChangeDiscipline: (d: "all" | ResearchDiscipline) => void;
  onOpenLightbox: (img: LightboxState) => void;
  onZoomOutToHub: () => void;
  inlineMode?: boolean;
  lightweightMobile?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const lowMotion = Boolean(prefersReduced) || lightweightMobile;
  const scrollBoxRef = useRef<HTMLDivElement>(null);
  const exitTriggeredRef = useRef(false);
  const exitProgressMV = useMotionValue(0);
  const timelineRawMV = useMotionValue(0.12);
  const timelineSpring = useSpring(timelineRawMV, {
    stiffness: 140,
    damping: 26,
    mass: 0.38,
  });
  const timelinePulseTop = useTransform(timelineSpring, [0, 1], ["6%", "95%"]);
  const vectorBackdropRotate = useTransform(timelineSpring, [0, 1], [0, 65]);

  const tabScale = useTransform(exitProgressMV, [0, 1], [1, 0.86]);
  const tabOpacity = useTransform(exitProgressMV, [0, 1], [1, 0]);
  const barScaleX = useTransform(exitProgressMV, [0, 1], [0.08, 1]);

  const meta =
    DNA_MILESTONE_NODES.find((n) => n.id === tabId) ?? DNA_MILESTONE_NODES[0];
  const filteredProjects =
    activeDiscipline === "all"
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.discipline === activeDiscipline);

  const bubbleCardInitial = lowMotion
    ? prefersReduced
      ? false
      : { opacity: 0, y: 18 }
    : {
        opacity: 0,
        scale: 0.38,
        y: 38,
        borderRadius: "9999px",
      };
  const bubbleCardAnimate = lowMotion
    ? { opacity: 1, y: 0 }
    : {
        opacity: 1,
        scale: 1,
        y: 0,
        borderRadius: "24px",
      };
  const bubbleCardTransition = (idx: number) =>
    lowMotion
      ? {
          duration: 0.32,
          delay: Math.min(0.2, idx * 0.045),
          ease: [0.16, 1, 0.3, 1] as const,
        }
      : {
          type: "spring" as const,
          stiffness: 270,
          damping: 18,
          mass: 0.68,
          delay: 0.08 + idx * 0.075,
        };

  // Lock background page scroll ONLY in full-screen desktop overlay mode
  useEffect(() => {
    if (inlineMode) {
      timelineRawMV.set(0.5);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    if (scrollBoxRef.current) {
      scrollBoxRef.current.scrollTop = 0;
    }
    exitTriggeredRef.current = false;
    exitProgressMV.set(0);
    timelineRawMV.set(0.12);

    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [tabId, inlineMode, exitProgressMV, timelineRawMV]);

  // Monitor scroll inside the exclusive Tab -> Drive moving Timeline + Zoom Out at bottom
  const handleTabScroll = () => {
    if (inlineMode) return;
    const el = scrollBoxRef.current;
    if (!el) return;

    const maxScroll = Math.max(1, el.scrollHeight - el.clientHeight);
    const ratioTimeline = Math.min(
      1,
      Math.max(0.12, 0.12 + (el.scrollTop / Math.max(1, maxScroll - 220)) * 0.88)
    );
    timelineRawMV.set(ratioTimeline);

    if (exitTriggeredRef.current) return;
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
      data-lenis-prevent={inlineMode ? undefined : true}
      onScroll={inlineMode ? undefined : handleTabScroll}
      initial={
        inlineMode
          ? prefersReduced
            ? false
            : { opacity: 0, y: 12 }
          : prefersReduced
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.84, borderRadius: "9999px" }
      }
      animate={inlineMode ? { opacity: 1, y: 0 } : { opacity: 1, scale: 1, borderRadius: "0px" }}
      exit={
        inlineMode
          ? { opacity: 0 }
          : prefersReduced
            ? { opacity: 0 }
            : { opacity: 0, scale: 0.86 }
      }
      transition={{ duration: inlineMode ? 0.28 : 0.42, ease: [0.16, 1, 0.3, 1] }}
      className={
        inlineMode
          ? "relative w-full"
          : "fixed inset-0 z-[75] overflow-y-auto bg-[var(--canvas)]"
      }
    >
      {!inlineMode && !lowMotion && (
        <BubbleBurstStage accent={meta.accent} burstKey={`${tabId}-burst`} />
      )}

      <motion.div
        style={inlineMode ? undefined : { scale: tabScale, opacity: tabOpacity }}
        className={
          inlineMode
            ? "mx-auto max-w-6xl px-1 pt-2 pb-6"
            : "mx-auto flex min-h-[calc(100svh+240px)] max-w-6xl flex-col justify-between px-5 pt-6 pb-10 will-change-transform sm:px-8 sm:pt-10"
        }
      >
        <div>
          {/* Exclusive Header — Pops Cleanly From Bubble Burst */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 flex items-center justify-between gap-4 border-b border-[var(--hairline)] pb-5"
          >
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

            {!inlineMode && (
              <button
                type="button"
                onClick={onZoomOutToHub}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink)] shadow-sm transition-colors hover:border-[var(--ink)]"
              >
                <ArrowUp className="h-3.5 w-3.5" />
                <span>MILESTONES</span>
              </button>
            )}
          </motion.div>

          {/* Strict Single-Milestone Content — Split Alternating Photo / Details Moving Timeline for ACADEMICS */}
          {tabId === "academic" && (
            <div className="relative">
              {/* Hidden SVG Irregular Vector ClipPaths (objectBoundingBox for crisp responsive bezier crops) */}
              <svg
                width="0"
                height="0"
                aria-hidden="true"
                className="pointer-events-none absolute h-0 w-0 overflow-hidden"
              >
                <defs>
                  {ACADEMIC_IRREGULAR_SHAPES.map((shape) => (
                    <clipPath
                      key={shape.id}
                      id={shape.id}
                      clipPathUnits="objectBoundingBox"
                    >
                      <path d={shape.dClip} />
                    </clipPath>
                  ))}
                  <clipPath
                    id={INDUSTRIAL_ROUTE_SHAPE.id}
                    clipPathUnits="objectBoundingBox"
                  >
                    <path d={INDUSTRIAL_ROUTE_SHAPE.dClip} />
                  </clipPath>
                </defs>
              </svg>

              {/* Ambient Professional Vector Backdrop Traces & Rotating Orbital Graphics (Desktop/Tablet) */}
              {!lowMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                >
                  <motion.svg
                    viewBox="0 0 180 180"
                    style={{ rotate: vectorBackdropRotate }}
                    className="absolute -top-6 -right-8 h-44 w-44 opacity-25 dark:opacity-20"
                  >
                    <circle
                      cx="90"
                      cy="90"
                      r="74"
                      fill="none"
                      stroke="#06B6D4"
                      strokeWidth="1.2"
                      strokeDasharray="10 8"
                    />
                    <circle
                      cx="90"
                      cy="90"
                      r="52"
                      fill="none"
                      stroke="#6366F1"
                      strokeWidth="1.2"
                      strokeDasharray="5 7"
                    />
                    <circle cx="90" cy="16" r="3.5" fill="#10B981" />
                    <circle cx="90" cy="164" r="3.5" fill="#8B5CF6" />
                  </motion.svg>

                  <svg
                    viewBox="0 0 100 600"
                    fill="none"
                    className="absolute top-0 left-1/2 hidden h-full w-24 -translate-x-1/2 opacity-30 md:block"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M 50 0 C 82 75, 18 150, 50 225 C 82 300, 18 375, 50 450 C 82 525, 18 570, 50 600"
                      stroke="url(#helixSpineGrad)"
                      strokeWidth="1.4"
                      style={{ pathLength: timelineSpring }}
                    />
                    <motion.path
                      d="M 50 0 C 18 75, 82 150, 50 225 C 18 300, 82 375, 50 450 C 18 525, 82 570, 50 600"
                      stroke="#6366F1"
                      strokeOpacity="0.35"
                      strokeWidth="1.2"
                      strokeDasharray="4 6"
                      style={{ pathLength: timelineSpring }}
                    />
                    <defs>
                      <linearGradient id="helixSpineGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#10B981" />
                        <stop offset="35%" stopColor="#06B6D4" />
                        <stop offset="70%" stopColor="#6366F1" />
                        <stop offset="100%" stopColor="#8B5CF6" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              )}

              {/* Moving Center Spine (Desktop) & Left Rail (Mobile) */}
              <div className="relative pl-7 sm:pl-10 md:pl-0">
                <div
                  aria-hidden="true"
                  className="absolute top-2 bottom-4 left-2.5 w-[2px] rounded-full bg-[var(--hairline-strong)] sm:left-4 md:left-1/2 md:-translate-x-1/2"
                />
                <motion.div
                  aria-hidden="true"
                  style={
                    prefersReduced
                      ? {}
                      : { scaleY: timelineSpring, transformOrigin: "top" }
                  }
                  className="absolute top-2 bottom-4 left-2.5 w-[2.5px] rounded-full bg-gradient-to-b from-emerald-500 via-cyan-500 to-violet-500 shadow-[0_0_14px_rgba(6,182,212,0.5)] sm:left-4 md:left-1/2 md:-translate-x-1/2"
                />

                {/* Traveling Energy Node Tracking Scroll Position Down the Timeline */}
                {!prefersReduced && (
                  <motion.div
                    aria-hidden="true"
                    style={{ top: timelinePulseTop }}
                    className="pointer-events-none absolute left-[3px] z-20 h-4 w-4 -translate-y-1/2 rounded-full border-2 border-[var(--canvas)] bg-cyan-400 shadow-[0_0_18px_rgba(6,182,212,0.95)] sm:left-[9px] md:left-1/2 md:-translate-x-1/2"
                  />
                )}

                <div className="space-y-10 sm:space-y-14">
                  {ACADEMIC_JOURNEY.map((item, idx) => {
                    const imageOnLeft = idx % 2 === 0;
                    const shape =
                      ACADEMIC_IRREGULAR_SHAPES[
                        idx % ACADEMIC_IRREGULAR_SHAPES.length
                      ];
                    const mediaPanel = item.image ? (
                      <motion.div
                        initial={
                          prefersReduced
                            ? false
                            : {
                                opacity: 0,
                                x: imageOnLeft ? -44 : 44,
                                scale: 0.78,
                                rotate: imageOnLeft ? -4 : 4,
                              }
                        }
                        whileInView={{
                          opacity: 1,
                          x: 0,
                          scale: 1,
                          rotate: 0,
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          type: "spring",
                          stiffness: 230,
                          damping: 20,
                          delay: 0.06,
                        }}
                        className="group/photo relative aspect-[16/11] w-full select-none"
                      >
                        {/* Soft Irregular Colored Aura Behind Specimen (Radial Gradient — Zero Blur Filter Cost) */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-2 rounded-full opacity-40 transition-opacity duration-500 group-hover/photo:opacity-65"
                          style={{
                            background: `radial-gradient(circle, ${item.accent}44 0%, transparent 72%)`,
                          }}
                        />

                        {/* Offset Translucent Irregular Vector Echo Shape (No Square Frame) */}
                        <motion.svg
                          viewBox="0 0 160 110"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          animate={
                            lowMotion
                              ? undefined
                              : {
                                  x: imageOnLeft ? [6, 11, 6] : [-6, -11, -6],
                                  y: [6, 10, 6],
                                  rotate: imageOnLeft
                                    ? [1.5, 3, 1.5]
                                    : [-1.5, -3, -1.5],
                                }
                          }
                          transition={{
                            duration: 7 + idx,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="pointer-events-none absolute inset-0 z-0 h-full w-full translate-x-1.5 translate-y-1.5"
                        >
                          <path
                            d={shape.dOverlay}
                            fill={`${item.accent}20`}
                            stroke={item.accent}
                            strokeOpacity="0.28"
                            strokeWidth="1"
                            vectorEffect="non-scaling-stroke"
                          />
                        </motion.svg>

                        {/* Frameless Irregular Clipped Photo Button */}
                        <motion.div
                          animate={
                            lowMotion
                              ? undefined
                              : {
                                  y: [0, -5, 0],
                                  rotate: imageOnLeft
                                    ? [-0.5, 0.7, -0.5]
                                    : [0.5, -0.7, 0.5],
                                }
                          }
                          transition={{
                            duration: 8.5 + idx * 0.9,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="relative z-10 h-full w-full"
                          style={
                            lowMotion
                              ? undefined
                              : {
                                  filter:
                                    "drop-shadow(0 18px 28px rgba(0, 0, 0, 0.16))",
                                }
                          }
                        >
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                src: item.image!,
                                title: item.institution,
                                caption: `${item.period} · ${item.title}`,
                              })
                            }
                            style={{
                              clipPath: `url(#${shape.id})`,
                              WebkitClipPath: `url(#${shape.id})`,
                            }}
                            className="group relative block h-full w-full cursor-pointer overflow-hidden bg-[var(--surface-subtle)] text-left"
                          >
                            {/* Continuous Slow Ken Burns Motion Inside Irregular Crop (Desktop/Tablet) */}
                            <motion.div
                              animate={
                                lowMotion
                                  ? undefined
                                  : {
                                      scale: [1.04, 1.15, 1.04],
                                      x: imageOnLeft
                                        ? ["-2%", "2%", "-2%"]
                                        : ["2%", "-2%", "2%"],
                                      y: ["-1.4%", "1.4%", "-1.4%"],
                                    }
                              }
                              transition={{
                                duration: 11 + idx * 1.4,
                                repeat: Infinity,
                                ease: "easeInOut",
                              }}
                              className="relative h-full w-full"
                            >
                              <Image
                                src={item.image}
                                alt={item.institution}
                                fill
                                sizes="(max-width: 768px) 94vw, 480px"
                                className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
                                  item.imageFocus ?? "object-center"
                                }`}
                              />
                            </motion.div>

                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
                            />

                            {!lowMotion && (
                              <motion.div
                                aria-hidden="true"
                                animate={{ x: ["-130%", "230%"] }}
                                transition={{
                                  duration: 5.2,
                                  repeat: Infinity,
                                  repeatDelay: 2.5 + idx,
                                  ease: "easeInOut",
                                }}
                                className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/22 to-transparent"
                              />
                            )}
                          </button>
                        </motion.div>

                        {/* Outer Dashed Vector Trace Hugging the Irregular Contour */}
                        <svg
                          viewBox="0 0 160 110"
                          preserveAspectRatio="none"
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 h-full w-full scale-[1.03] transition-transform duration-500 group-hover/photo:scale-[1.055]"
                        >
                          <motion.path
                            d={shape.dOverlay}
                            fill="none"
                            stroke={item.accent}
                            strokeOpacity="0.62"
                            strokeWidth="1.35"
                            strokeDasharray="8 6"
                            vectorEffect="non-scaling-stroke"
                            animate={
                              lowMotion
                                ? undefined
                                : { strokeDashoffset: [0, -42] }
                            }
                            transition={{
                              duration: 5 + idx * 0.6,
                              repeat: Infinity,
                              ease: "linear",
                            }}
                          />
                          {shape.nodes.map((pt, nIdx) => (
                            <circle
                              key={nIdx}
                              cx={pt.cx}
                              cy={pt.cy}
                              r="2.4"
                              fill={item.accent}
                              stroke="white"
                              strokeWidth="0.9"
                            />
                          ))}
                        </svg>

                        {/* Floating Outside Glass Badges Overlapping the Irregular Silhouette */}
                        <span
                          className="pointer-events-none absolute bottom-2.5 left-3 z-30 rounded-full border border-white/30 px-3.5 py-1 font-mono text-[10.5px] font-semibold tracking-wider text-white uppercase shadow-md md:backdrop-blur-md"
                          style={{ backgroundColor: `${item.accent}E6` }}
                        >
                          {item.yearBadge}
                        </span>
                        <button
                          type="button"
                          aria-label={`Zoom ${item.institution}`}
                          onClick={() =>
                            onOpenLightbox({
                              src: item.image!,
                              title: item.institution,
                              caption: `${item.period} · ${item.title}`,
                            })
                          }
                          className="absolute right-3 bottom-2.5 z-30 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-black/70 text-white shadow-md transition-transform hover:scale-110 md:backdrop-blur-md"
                        >
                          <ZoomIn className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={
                          prefersReduced
                            ? false
                            : { opacity: 0, x: -36, scale: 0.88 }
                        }
                        whileInView={{ opacity: 1, x: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          type: "spring",
                          stiffness: 240,
                          damping: 20,
                        }}
                      >
                        <IndustrialRouteVectorCard
                          accent={item.accent}
                          prefersReduced={prefersReduced}
                        />
                      </motion.div>
                    );

                    const detailsPanel = (
                      <motion.article
                        initial={
                          prefersReduced
                            ? false
                            : {
                                opacity: 0,
                                x: imageOnLeft ? 40 : -40,
                                scale: 0.88,
                                borderRadius: "9999px",
                              }
                        }
                        whileInView={{
                          opacity: 1,
                          x: 0,
                          scale: 1,
                          borderRadius: "24px",
                        }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          type: "spring",
                          stiffness: 250,
                          damping: 20,
                          delay: 0.1,
                        }}
                        className="editorial-card relative flex flex-col justify-between overflow-hidden p-5 sm:p-6"
                      >
                        <div
                          aria-hidden="true"
                          className="absolute inset-x-0 top-0 h-[2px]"
                          style={{
                            background: `linear-gradient(90deg, ${item.accent}, transparent)`,
                          }}
                        />

                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span
                              className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10.5px] font-semibold"
                              style={{
                                borderColor: `${item.accent}44`,
                                backgroundColor: `${item.accent}14`,
                                color: item.accent,
                              }}
                            >
                              <span
                                className="h-1.5 w-1.5 rounded-full"
                                style={{ backgroundColor: item.accent }}
                              />
                              <span>{item.period}</span>
                            </span>

                            {item.logo && (
                              <div className="relative h-9 w-40 overflow-hidden rounded-xl border border-[var(--hairline)] bg-white px-2 py-1 shadow-xs">
                                <Image
                                  src={item.logo}
                                  alt={`${item.institution} logo`}
                                  fill
                                  sizes="160px"
                                  className="object-contain p-0.5"
                                />
                              </div>
                            )}
                          </div>

                          <h4 className="font-display mt-3.5 text-lg font-bold tracking-tight text-[var(--ink)] sm:text-xl">
                            {item.title}
                          </h4>
                          <p className="mt-1 text-xs font-medium text-[var(--ink-muted)] sm:text-sm">
                            {item.institution}
                          </p>
                          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-muted)] sm:text-sm">
                            {item.summary}
                          </p>

                          <ul className="mt-3.5 space-y-1.5">
                            {item.highlights.map((hl) => (
                              <li
                                key={hl}
                                className="flex items-start gap-2 text-xs leading-relaxed text-[var(--ink-muted)]"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                  style={{ color: item.accent }}
                                />
                                <span>{hl}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--hairline)] pt-3.5">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </motion.article>
                    );

                    return (
                      <div
                        key={item.id}
                        className="relative grid grid-cols-1 items-center gap-5 md:grid-cols-[1fr_72px_1fr] md:gap-4"
                      >
                        {/* Center Moving Node + Year Stamp */}
                        <motion.div
                          initial={prefersReduced ? false : { scale: 0, opacity: 0 }}
                          whileInView={{ scale: 1, opacity: 1 }}
                          viewport={{ once: true, amount: 0.4 }}
                          transition={{
                            type: "spring",
                            stiffness: 320,
                            damping: 18,
                          }}
                          className="absolute top-6 -left-[27px] z-10 flex flex-col items-center sm:-left-[35px] md:static md:col-start-2 md:row-start-1"
                        >
                          <div
                            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[var(--canvas)] font-mono text-[10px] font-bold text-white shadow-md md:h-9 md:w-9"
                            style={{
                              backgroundColor: item.accent,
                              boxShadow: `0 0 18px ${item.accent}88`,
                            }}
                          >
                            0{idx + 1}
                          </div>
                          <span
                            className="mt-1.5 hidden rounded-full border bg-[var(--surface)] px-2 py-0.5 font-mono text-[9px] font-bold whitespace-nowrap shadow-xs md:inline-block"
                            style={{
                              borderColor: `${item.accent}44`,
                              color: item.accent,
                            }}
                          >
                            {item.yearBadge}
                          </span>
                        </motion.div>

                        {/* Left Column */}
                        <div className="md:col-start-1 md:row-start-1">
                          {imageOnLeft ? mediaPanel : detailsPanel}
                        </div>

                        {/* Right Column */}
                        <div className="md:col-start-3 md:row-start-1">
                          {imageOnLeft ? detailsPanel : mediaPanel}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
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

              <AnimatePresence mode="popLayout">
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
              </AnimatePresence>
            </>
          )}

          {tabId === "internships" && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {INTERNSHIPS_EXPERIENCE.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={bubbleCardInitial}
                  animate={bubbleCardAnimate}
                  transition={bubbleCardTransition(idx)}
                  className={`editorial-card relative flex flex-col justify-between overflow-hidden p-6 ${
                    exp.video || exp.image ? "md:col-span-2" : ""
                  }`}
                >
                  {(exp.video || exp.image) && (
                    <motion.div
                      aria-hidden="true"
                      animate={
                        lowMotion
                          ? undefined
                          : { backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }
                      }
                      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
                      style={{ backgroundSize: "200% 100%" }}
                      className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-400"
                    />
                  )}

                  <div
                    className={
                      exp.video
                        ? "grid grid-cols-1 items-center gap-6 md:grid-cols-[minmax(0,1fr)_272px]"
                        : "flex h-full flex-col justify-between"
                    }
                  >
                    <div className="flex h-full flex-col justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/25 bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--ink)]">
                            {exp.video && (
                              <span className="relative flex h-1.5 w-1.5">
                                {!lowMotion && (
                                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
                                )}
                                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-amber-500" />
                              </span>
                            )}
                            <span>{exp.kind}</span>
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

                      {exp.image && (
                        <motion.button
                          type="button"
                          initial={
                            lowMotion ? false : { opacity: 0, y: 14, scale: 0.96 }
                          }
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          transition={{
                            type: "spring",
                            stiffness: 240,
                            damping: 22,
                            delay: 0.14,
                          }}
                          whileHover={lowMotion ? undefined : { y: -3, scale: 1.01 }}
                          onClick={() =>
                            onOpenLightbox({
                              src: exp.image!,
                              title: exp.organization,
                              caption: exp.imageLabel ?? `${exp.period} · ${exp.role}`,
                            })
                          }
                          className="group relative block aspect-[1600/731] w-full cursor-pointer overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-neutral-950 text-left shadow-md transition-shadow hover:shadow-xl"
                        >
                          <Image
                            src={exp.image}
                            alt={exp.imageLabel ?? exp.role}
                            fill
                            sizes="(max-width: 768px) 92vw, 720px"
                            className="object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                          />

                          {/* Subtle Metallic Light Sweep Over Certificate */}
                          {!lowMotion && (
                            <motion.div
                              aria-hidden="true"
                              animate={{ x: ["-130%", "230%"] }}
                              transition={{
                                duration: 4.8,
                                repeat: Infinity,
                                repeatDelay: 3.2,
                                ease: "easeInOut",
                              }}
                              className="pointer-events-none absolute inset-y-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/18 to-transparent"
                            />
                          )}

                          {/* Precision Vector Corner Reticles */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 rounded-tl-md border-t-2 border-l-2 border-amber-300/70 transition-all duration-300 group-hover:top-2 group-hover:left-2 group-hover:border-amber-300"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-2.5 right-2.5 h-3.5 w-3.5 rounded-tr-md border-t-2 border-r-2 border-amber-300/70 transition-all duration-300 group-hover:top-2 group-hover:right-2 group-hover:border-amber-300"
                          />

                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/25 to-transparent"
                          />
                          <div className="absolute inset-x-3 bottom-2.5 flex items-center justify-between gap-2 text-white">
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-sm">
                              <Award className="h-3 w-3 text-amber-300" />
                              <span>{exp.imageLabel ?? "Certificate Preview"}</span>
                            </span>
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/25 bg-black/65 transition-transform group-hover:scale-110">
                              <ZoomIn className="h-3.5 w-3.5" />
                            </span>
                          </div>
                        </motion.button>
                      )}

                      <div className="flex flex-wrap gap-1.5 border-t border-[var(--hairline)] pt-3.5">
                        {exp.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[var(--hairline)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--ink-muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {exp.video && (
                      <motion.div
                        initial={
                          lowMotion ? false : { opacity: 0, x: 20, scale: 0.94 }
                        }
                        animate={{ opacity: 1, x: 0, scale: 1 }}
                        transition={{
                          type: "spring",
                          stiffness: 230,
                          damping: 22,
                          delay: 0.2,
                        }}
                        className="relative mx-auto w-full max-w-[260px] self-center md:max-w-none"
                      >
                        {!lowMotion && (
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-2 rounded-[26px] opacity-40 blur-md"
                            style={{
                              background:
                                "radial-gradient(circle at 50% 35%, rgba(245,158,11,0.38), rgba(6,182,212,0.22) 60%, transparent 80%)",
                            }}
                          />
                        )}
                        <div className="relative overflow-hidden rounded-2xl border border-[var(--hairline-strong)] bg-black shadow-xl">
                          <video
                            src={exp.video}
                            controls
                            playsInline
                            preload="metadata"
                            aria-label={exp.videoLabel ?? exp.role}
                            className="block h-auto w-full"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                src: exp.video!,
                                title: exp.organization,
                                caption: `${exp.period} · ${exp.role}`,
                                type: "video",
                              })
                            }
                            aria-label="Open workshop reel in fullscreen theater"
                            className="absolute top-2.5 right-2.5 z-10 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/55 text-white backdrop-blur-sm transition-transform hover:scale-110"
                          >
                            <ZoomIn className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {tabId === "hackathons" && (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {HACKATHONS_ACHIEVEMENTS.map((ach, idx) => {
                const isFeaturedGallery = Boolean(ach.gallery?.length);
                const isFullRow = isFeaturedGallery || ach.id === "orcid-record";
                return (
                  <motion.article
                    key={ach.id}
                    initial={bubbleCardInitial}
                    animate={bubbleCardAnimate}
                    transition={bubbleCardTransition(idx)}
                    className={`editorial-card relative flex flex-col justify-between overflow-hidden p-6 ${
                      isFullRow ? "md:col-span-2" : ""
                    }`}
                  >
                    {isFeaturedGallery && (
                      <motion.div
                        aria-hidden="true"
                        animate={
                          lowMotion
                            ? undefined
                            : {
                                backgroundPosition: [
                                  "0% 50%",
                                  "100% 50%",
                                  "0% 50%",
                                ],
                              }
                        }
                        transition={{
                          duration: 7,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        style={{ backgroundSize: "200% 100%" }}
                        className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-violet-500 via-cyan-400 to-amber-400"
                      />
                    )}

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

                      {ach.gallery && ach.gallery.length > 0 && (
                        <HackathonGalleryShowcase
                          gallery={ach.gallery}
                          eventTitle={ach.event}
                          onOpenLightbox={onOpenLightbox}
                        />
                      )}
                    </div>

                    {(ach.hasCertificate || ach.link || ach.gallery?.length) && (
                      <div className="mt-4 flex flex-wrap items-center gap-5 border-t border-[var(--hairline)] pt-3.5">
                        {ach.hasCertificate && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                src: "/images/zenix-bio-certificate.jpg",
                                title:
                                  "1st Place Certificate — Zenix Bio Hackathon 01",
                                caption:
                                  "Awarded 1st Place (₹17,500 First Prize) at Zenix Bio Hackathon 01 by Agilisium, Chennai (Dec 2026).",
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink)] underline-offset-4 hover:underline"
                          >
                            <ZoomIn className="h-3.5 w-3.5" />
                            <span>View 1st Place Certificate</span>
                          </button>
                        )}
                        {ach.gallery && ach.gallery.length > 0 && (
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                src: ach.gallery![0].src,
                                title: `${ach.event} · Agilisium Chennai`,
                                caption: ach.gallery![0].caption,
                                gallery: ach.gallery,
                                initialIndex: 0,
                              })
                            }
                            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-medium text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
                          >
                            <ImageIcon className="h-3.5 w-3.5" />
                            <span>Open Full Event Gallery ({ach.gallery.length} Photos)</span>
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
                  </motion.article>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom End-of-Scroll Zoom-Out Zone (Full-Screen Desktop Overlay Only) */}
        {!inlineMode && (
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
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Streamlined Mobile-First Milestones Experience (< 768px):
 * Instant 1-tap switching across the Vertical DNA Hub + natural touch document flow (no 340vh WebGL lock).
 */
export function MobileMilestonesView({
  onBackHome,
  onOpenAbout,
}: {
  onBackHome: () => void;
  onOpenAbout: () => void;
}) {
  const prefersReduced = useReducedMotion();
  const [activeBond, setActiveBond] = useState<MilestoneCategoryId>("academic");
  const [activeDiscipline, setActiveDiscipline] = useState<
    "all" | ResearchDiscipline
  >("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);
  const contentAnchorRef = useRef<HTMLDivElement>(null);

  const selectAndScroll = (id: MilestoneCategoryId) => {
    setActiveBond(id);
    requestAnimationFrame(() => {
      contentAnchorRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  };

  return (
    <motion.section
      id="milestones"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.93, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto min-h-screen max-w-3xl px-4 pt-4 pb-24"
    >
      {/* Compact Sticky Mobile Navigation Pill */}
      <div className="sticky top-3 z-30 mb-5 flex items-center justify-between gap-2 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]/95 px-2.5 py-1.5 shadow-md">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold text-[var(--ink)] active:scale-95"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Home</span>
        </button>

        <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--ink-subtle)] uppercase">
          Milestones
        </span>

        <button
          type="button"
          onClick={onOpenAbout}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--ink)] px-3 py-1.5 font-mono text-[10.5px] font-medium text-[var(--canvas)] active:scale-95"
        >
          <User className="h-3 w-3" />
          <span>About</span>
        </button>
      </div>

      {/* Connected Vertical DNA Helix Interactive Panel */}
      <VerticalDNAFallbackPanel
        activeId={activeBond}
        onSelectBond={(id) => selectAndScroll(id)}
      />

      {/* Quick Horizontal Milestone Tab Switcher */}
      <div
        ref={contentAnchorRef}
        className="mt-6 flex items-center gap-1.5 overflow-x-auto scroll-mt-16 pb-2"
      >
        {DNA_MILESTONE_NODES.map((node) => {
          const isSelected = activeBond === node.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setActiveBond(node.id)}
              className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-wider uppercase transition-colors ${
                isSelected
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)]"
                  : "border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink-muted)]"
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <ExclusiveMilestoneTabOverlay
          tabId={activeBond}
          activeDiscipline={activeDiscipline}
          onChangeDiscipline={setActiveDiscipline}
          onOpenLightbox={setLightbox}
          onZoomOutToHub={() => {}}
          inlineMode
          lightweightMobile
        />
      </div>

      <LightboxModal lightbox={lightbox} onClose={() => setLightbox(null)} />
    </motion.section>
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
          inlineMode
        />
      </div>
      <LightboxModal lightbox={lightbox} onClose={() => setLightbox(null)} />
    </section>
  );
}
