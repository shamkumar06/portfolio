"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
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
  xPercent: number;
  icon: typeof GraduationCap;
}[] = [
  {
    id: "academic",
    label: "ACADEMICS",
    sublabel: "B.Tech. Biotech · Facilities",
    targetId: "milestone-academics",
    accent: "#10B981",
    xPercent: 14,
    icon: GraduationCap,
  },
  {
    id: "projects",
    label: "PROJECTS",
    sublabel: "4 Core Disciplines",
    targetId: "milestone-projects",
    accent: "#06B6D4",
    xPercent: 38,
    icon: Layers,
  },
  {
    id: "internships",
    label: "INTERNSHIPS",
    sublabel: "Wet-Lab & Leadership",
    targetId: "milestone-internships",
    accent: "#F59E0B",
    xPercent: 62,
    icon: Briefcase,
  },
  {
    id: "hackathons",
    label: "HACKATHONS",
    sublabel: "1st Place & Honors",
    targetId: "milestone-hackathons",
    accent: "#8B5CF6",
    xPercent: 86,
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
 * Interactive Horizontal 3D-Shaded DNA Double-Helix with 4 Disulfide-Style Cross-Bonds (S—S)
 * for ACADEMICS, PROJECTS, INTERNSHIPS, and HACKATHONS.
 * Zooms in smoothly as the user scrolls past the microscope/About tribute.
 */
function DNAHelixZoomMap({
  activeId,
  onSelectBond,
}: {
  activeId: MilestoneCategoryId;
  onSelectBond: (id: MilestoneCategoryId, targetId: string) => void;
}) {
  const mapRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: rawZoom } = useScroll({
    target: mapRef,
    offset: ["start 95%", "start 22%"],
  });

  const smoothZoom = useSpring(rawZoom, {
    stiffness: 110,
    damping: 22,
    mass: 0.45,
  });

  const stageScale = useTransform(smoothZoom, [0, 1], [0.74, 1]);
  const stageOpacity = useTransform(smoothZoom, [0, 0.45, 1], [0.15, 0.85, 1]);
  const stageY = useTransform(smoothZoom, [0, 1], [48, 0]);
  const strandDraw = useTransform(smoothZoom, [0.05, 0.9], [0.15, 1]);

  return (
    <div ref={mapRef} className="relative">
      <motion.div
        style={
          prefersReduced
            ? {}
            : {
                scale: stageScale,
                opacity: stageOpacity,
                y: stageY,
              }
        }
        className="editorial-card relative overflow-hidden rounded-[2rem] p-6 will-change-transform sm:p-10"
      >
        {/* Subtle Molecular Background Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, var(--ink) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />

        {/* Header */}
        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.18em] text-[var(--ink-subtle)] uppercase">
              Molecular Progression · Disulfide Cross-Linked
            </span>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              Milestones
            </h2>
          </div>
          <p className="max-w-sm font-mono text-xs leading-relaxed text-[var(--ink-muted)]">
            Four distinct pillars linked across the double helix via{" "}
            <span className="font-semibold text-[var(--ink)]">— S — S —</span>{" "}
            molecular bridges. Select any bond to jump directly.
          </p>
        </div>

        {/* Desktop Interactive DNA Double-Helix + 4 Disulfide Bond Bridges */}
        <div className="relative z-10 mt-10 hidden h-[290px] w-full select-none lg:block">
          {/* Double Helix SVG */}
          <svg
            viewBox="0 0 1000 260"
            preserveAspectRatio="none"
            className="h-full w-full overflow-visible"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="helixStrandA" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="35%" stopColor="#06B6D4" />
                <stop offset="68%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
              <linearGradient id="helixStrandB" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.28" />
                <stop offset="50%" stopColor="var(--ink)" stopOpacity="0.52" />
                <stop offset="100%" stopColor="var(--ink)" stopOpacity="0.28" />
              </linearGradient>
            </defs>

            {/* Minor Base-Pair Rungs along the Helix */}
            {[80, 110, 195, 225, 255, 325, 355, 435, 465, 495, 565, 595, 675, 705, 735, 805, 835, 915].map(
              (x) => {
                const phase = (x / 1000) * Math.PI * 4;
                const y1 = 130 + Math.sin(phase) * 76;
                const y2 = 130 - Math.sin(phase) * 76;
                return (
                  <line
                    key={x}
                    x1={x}
                    y1={y1}
                    x2={x}
                    y2={y2}
                    stroke="var(--ink)"
                    strokeOpacity="0.13"
                    strokeWidth="1.5"
                    strokeDasharray="3 4"
                  />
                );
              }
            )}

            {/* Back Sugar-Phosphate Backbone Strand */}
            <motion.path
              style={prefersReduced ? {} : { pathLength: strandDraw }}
              d="M 20 130 C 85 210, 195 210, 260 130 C 325 50, 435 50, 500 130 C 565 210, 675 210, 740 130 C 805 50, 915 50, 980 130"
              fill="none"
              stroke="url(#helixStrandB)"
              strokeWidth="4.5"
              strokeLinecap="round"
            />

            {/* Front Sugar-Phosphate Backbone Strand */}
            <motion.path
              style={prefersReduced ? {} : { pathLength: strandDraw }}
              d="M 20 130 C 85 50, 195 50, 260 130 C 325 210, 435 210, 500 130 C 565 50, 675 50, 740 130 C 805 210, 915 210, 980 130"
              fill="none"
              stroke="url(#helixStrandA)"
              strokeWidth="5.5"
              strokeLinecap="round"
            />

            {/* 4 Major Disulfide-Style Cross-Bond Bridges (S—S) */}
            {DNA_MILESTONE_NODES.map((node) => {
              const x = node.xPercent * 10;
              return (
                <g key={node.id}>
                  {/* Vertical Covalent Disulfide Bridge connecting Top & Bottom Helix Strands */}
                  <line
                    x1={x}
                    y1="56"
                    x2={x}
                    y2="204"
                    stroke={node.accent}
                    strokeWidth="2.5"
                    strokeDasharray="5 4"
                    strokeOpacity="0.7"
                  />
                  {/* Upper Sulfur Atom Node */}
                  <circle
                    cx={x}
                    cy="56"
                    r="6"
                    fill="var(--surface)"
                    stroke={node.accent}
                    strokeWidth="2.5"
                  />
                  {/* Lower Sulfur Atom Node */}
                  <circle
                    cx={x}
                    cy="204"
                    r="6"
                    fill="var(--surface)"
                    stroke={node.accent}
                    strokeWidth="2.5"
                  />
                </g>
              );
            })}
          </svg>

          {/* 4 Interactive Disulfide-Bond Milestone Cards Seated Directly Over the Bridges */}
          {DNA_MILESTONE_NODES.map((node) => {
            const Icon = node.icon;
            const isActive = activeId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectBond(node.id, node.targetId)}
                style={{ left: `${node.xPercent}%` }}
                className={`group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-2xl border px-4 py-3 text-left transition-all duration-300 ${
                  isActive
                    ? "scale-105 border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)] shadow-xl"
                    : "border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-md hover:-translate-y-[54%] hover:border-[var(--ink)]"
                }`}
              >
                {/* — S — S — Covalent Bond Tag */}
                <div className="flex items-center justify-between gap-2.5">
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold tracking-widest uppercase"
                    style={{
                      backgroundColor: isActive
                        ? "rgba(255,255,255,0.16)"
                        : `${node.accent}1A`,
                      color: isActive ? "var(--canvas)" : node.accent,
                    }}
                  >
                    S — S
                  </span>
                  <Icon
                    className="h-3.5 w-3.5 opacity-80"
                    style={{ color: isActive ? "var(--canvas)" : node.accent }}
                  />
                </div>
                <p className="font-display mt-2 text-sm font-bold tracking-[0.08em] whitespace-nowrap uppercase">
                  {node.label}
                </p>
                <p
                  className={`mt-0.5 font-mono text-[10px] whitespace-nowrap ${
                    isActive ? "opacity-75" : "text-[var(--ink-subtle)]"
                  }`}
                >
                  {node.sublabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Mobile / Tablet Compact Helix Bond Selector */}
        <div className="relative z-10 mt-7 grid grid-cols-2 gap-2.5 lg:hidden">
          {DNA_MILESTONE_NODES.map((node) => {
            const Icon = node.icon;
            const isActive = activeId === node.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectBond(node.id, node.targetId)}
                className={`flex cursor-pointer flex-col items-start rounded-2xl border p-3.5 text-left transition-all ${
                  isActive
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--canvas)] shadow-lg"
                    : "border-[var(--hairline-strong)] bg-[var(--surface-subtle)] text-[var(--ink)]"
                }`}
              >
                <div className="flex w-full items-center justify-between">
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold"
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
                <p className="font-display mt-2 text-sm font-bold tracking-[0.06em] uppercase">
                  {node.label}
                </p>
                <p
                  className={`mt-0.5 font-mono text-[10px] ${
                    isActive ? "opacity-75" : "text-[var(--ink-subtle)]"
                  }`}
                >
                  {node.sublabel}
                </p>
              </button>
            );
          })}
        </div>
      </motion.div>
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
 * Separate Standalone Milestone Pillar Section Anchored by a Disulfide-Style Cross-Bond Node on the Vertical Helix Spine
 */
function DisulfideMilestoneSection({
  id,
  label,
  eyebrow,
  accent,
  icon: Icon,
  children,
}: {
  id: string;
  label: string;
  eyebrow: string;
  accent: string;
  icon: typeof GraduationCap;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="relative scroll-mt-10 pl-8 sm:pl-16">
      {/* Disulfide-Bond Covalent Junction Node on the Left DNA Spine */}
      <div
        aria-hidden="true"
        className="absolute top-2 left-0 flex -translate-x-1/2 items-center"
      >
        <span
          className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-[var(--canvas)] shadow-md"
          style={{ backgroundColor: accent }}
        >
          <span className="h-2 w-2 rounded-full bg-white" />
        </span>
        {/* Horizontal — S — S — Bond Connector */}
        <span
          className="hidden h-[2px] w-7 sm:inline-block"
          style={{
            background: `linear-gradient(90deg, ${accent}, transparent)`,
          }}
        />
      </div>

      {/* Distinct Milestone Pillar Heading */}
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-[0.16em] uppercase"
          style={{
            backgroundColor: `${accent}1A`,
            color: accent,
          }}
        >
          <Icon className="h-3.5 w-3.5" />
          <span>S — S BOND · {eyebrow}</span>
        </span>
      </div>
      <h3 className="font-display mb-6 text-3xl font-bold tracking-[0.06em] text-[var(--ink)] uppercase sm:text-4xl">
        {label}
      </h3>

      {children}
    </section>
  );
}

export function Milestones() {
  const spineContainerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeBond, setActiveBond] = useState<MilestoneCategoryId>("academic");
  const [activeDiscipline, setActiveDiscipline] = useState<
    "all" | ResearchDiscipline
  >("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const { scrollYProgress } = useScroll({
    target: spineContainerRef,
    offset: ["start 80%", "end 70%"],
  });

  const spineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const handleSelectBond = (id: MilestoneCategoryId, targetId: string) => {
    setActiveBond(id);
    const el = document.getElementById(targetId);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const filteredProjects =
    activeDiscipline === "all"
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.discipline === activeDiscipline);

  return (
    <section id="milestones" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* 1. Scroll-Driven Zoom-In DNA Double-Helix Map with 4 Disulfide Cross-Bonds */}
        <DNAHelixZoomMap
          activeId={activeBond}
          onSelectBond={handleSelectBond}
        />

        {/* 2. Four Separate, Standalone Milestone Sections Connected Along a Vertical Helix Spine */}
        <div
          ref={spineContainerRef}
          className="relative mt-16 space-y-20 sm:mt-20 sm:space-y-24"
        >
          {/* Background Vertical DNA Helix Rail */}
          <div
            aria-hidden="true"
            className="absolute top-3 bottom-3 left-0 w-[2px] -translate-x-1/2 rounded-full bg-[var(--hairline-strong)]"
          />
          {/* Animated Scroll-Growing Multi-Gradient Molecular Backbone */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : spineScaleY,
              transformOrigin: "top",
              background:
                "linear-gradient(180deg, #10B981 0%, #06B6D4 35%, #F59E0B 68%, #8B5CF6 100%)",
            }}
            className="absolute top-3 bottom-3 left-0 w-[2.5px] -translate-x-1/2 rounded-full"
          />

          {/* MILESTONE 1: ACADEMICS */}
          <DisulfideMilestoneSection
            id="milestone-academics"
            label="ACADEMICS"
            eyebrow="Academic Journey"
            accent="#10B981"
            icon={GraduationCap}
          >
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
              {ACADEMIC_JOURNEY.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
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
                </motion.article>
              ))}
            </div>
          </DisulfideMilestoneSection>

          {/* MILESTONE 2: PROJECTS (With 4 Sub-Discipline Filter Pills) */}
          <DisulfideMilestoneSection
            id="milestone-projects"
            label="PROJECTS"
            eyebrow="Projects & Research"
            accent="#06B6D4"
            icon={Layers}
          >
            {/* 4 Sub-Disciplines */}
            <div className="mb-7 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveDiscipline("all")}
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
                    onClick={() => setActiveDiscipline(discipline)}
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
                  onOpenLightbox={setLightbox}
                />
              ))}
            </div>
          </DisulfideMilestoneSection>

          {/* MILESTONE 3: INTERNSHIPS */}
          <DisulfideMilestoneSection
            id="milestone-internships"
            label="INTERNSHIPS"
            eyebrow="Internships & Experience"
            accent="#F59E0B"
            icon={Briefcase}
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {INTERNSHIPS_EXPERIENCE.map((exp, idx) => (
                <motion.article
                  key={exp.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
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
                </motion.article>
              ))}
            </div>
          </DisulfideMilestoneSection>

          {/* MILESTONE 4: HACKATHONS */}
          <DisulfideMilestoneSection
            id="milestone-hackathons"
            label="HACKATHONS"
            eyebrow="Hackathons & Achievements"
            accent="#8B5CF6"
            icon={Trophy}
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {HACKATHONS_ACHIEVEMENTS.map((ach, idx) => (
                <motion.article
                  key={ach.id}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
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
                            setLightbox({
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
                </motion.article>
              ))}
            </div>
          </DisulfideMilestoneSection>
        </div>
      </div>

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
    </section>
  );
}
