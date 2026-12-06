"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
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
  MILESTONE_CATEGORIES,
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

const PILLAR_ICONS: Record<MilestoneCategoryId, typeof GraduationCap> = {
  academic: GraduationCap,
  projects: Layers,
  internships: Briefcase,
  hackathons: Trophy,
};

const DISCIPLINE_ICONS: Record<ResearchDiscipline, typeof Wrench> = {
  "Mechanical Engineering": Wrench,
  "Downstream Processing": FlaskConical,
  "Computational Biology": Cpu,
  "Artificial Intelligence & Machine Learning": Sparkles,
};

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

        {/* 5 Stages */}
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

        {/* Regulatory Grounding */}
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

      {/* Interactive Lightbox Buttons */}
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
  const fromX = index % 2 === 0 ? -40 : 40;

  return (
    <motion.article
      layout
      initial={prefersReduced ? false : { opacity: 0, x: fromX, y: 18 }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="editorial-card rounded-[26px] p-6 sm:p-8"
    >
      {/* Top Row: Discipline Badge + Date / Metric */}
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

      {/* Title & Subtitle */}
      <div className="mt-5">
        <h4 className="font-display text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
          {project.title}
        </h4>
        <p className="mt-1 text-sm font-medium text-[var(--ink-muted)] sm:text-base">
          {project.subtitle}
        </p>
      </div>

      {/* Summary */}
      <p className="mt-3.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base sm:leading-relaxed">
        {project.summary}
      </p>

      {/* Specialized Visual Showcase */}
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

      {/* Tags */}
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

function PillarHeader({
  id,
  eyebrow,
  title,
  description,
}: {
  id: MilestoneCategoryId;
  eyebrow: string;
  title: string;
  description: string;
}) {
  const Icon = PILLAR_ICONS[id];
  return (
    <div className="relative pl-7 sm:pl-12">
      {/* Timeline Pillar Node */}
      <span
        aria-hidden="true"
        className="absolute top-2 left-0 flex h-4 w-4 -translate-x-[7px] items-center justify-center rounded-full border-2 border-[var(--canvas)] bg-[var(--ink)]"
      />
      <div className="flex items-center gap-2.5">
        <div className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--hairline-strong)] bg-[var(--surface)] text-[var(--ink)]">
          <Icon className="h-4 w-4" />
        </div>
        <span className="font-mono text-[11px] tracking-[0.14em] text-[var(--ink-subtle)] uppercase">
          {eyebrow}
        </span>
      </div>
      <h3 className="font-display mt-2 text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
        {title}
      </h3>
      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
        {description}
      </p>
    </div>
  );
}

export function Milestones() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [activePillar, setActivePillar] = useState<"all" | MilestoneCategoryId>("all");
  const [activeDiscipline, setActiveDiscipline] = useState<
    "all" | ResearchDiscipline
  >("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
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

  const filteredProjects =
    activeDiscipline === "all"
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.discipline === activeDiscipline);

  const showPillar = (id: MilestoneCategoryId) =>
    activePillar === "all" || activePillar === id;

  return (
    <section id="milestones" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Header (No Numeric Prefixes) */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="font-mono text-xs tracking-[0.14em] text-[var(--ink-subtle)] uppercase">
              Progression &amp; Impact
            </span>
            <h2 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl">
              Milestones
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Academic foundations, multi-domain research &amp; engineering
              projects, wet-lab internships, and verified competition honors.
            </p>
          </div>

          {/* 4-Category Milestone Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter milestones by category"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--hairline)] bg-[var(--surface-subtle)] p-1.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activePillar === "all"}
              onClick={() => setActivePillar("all")}
              className={`cursor-pointer rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                activePillar === "all"
                  ? "bg-[var(--ink)] text-[var(--canvas)]"
                  : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
              }`}
            >
              All
            </button>
            {MILESTONE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activePillar === cat.id}
                onClick={() => setActivePillar(cat.id)}
                className={`cursor-pointer rounded-xl px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                  activePillar === cat.id
                    ? "bg-[var(--ink)] text-[var(--canvas)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        {/* Scroll-Driven Monochrome Spine */}
        <div
          ref={containerRef}
          className="relative mt-14 space-y-16 sm:space-y-20"
        >
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-0 w-[1.5px] rounded-full bg-[var(--hairline-strong)]"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReduced ? 1 : spineScaleY,
              transformOrigin: "top",
            }}
            className="absolute top-2 bottom-2 left-0 w-[1.5px] rounded-full bg-[var(--ink)]"
          />

          {/* 1. Academic Journey */}
          {showPillar("academic") && (
            <div className="space-y-6">
              <PillarHeader {...MILESTONE_CATEGORIES[0]} />
              <div className="grid grid-cols-1 gap-5 pl-7 sm:pl-12 lg:grid-cols-2">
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
            </div>
          )}

          {/* 2. Projects & Research (4 Sub-Disciplines) */}
          {showPillar("projects") && (
            <div className="space-y-6">
              <PillarHeader {...MILESTONE_CATEGORIES[1]} />

              {/* Sub-Discipline Filter Pills */}
              <div className="pl-7 sm:pl-12">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveDiscipline("all")}
                    className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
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
                        className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors ${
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
              </div>

              {/* Project Cards */}
              <div className="space-y-6 pl-7 sm:pl-12">
                {filteredProjects.map((project, idx) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    index={idx}
                    onOpenLightbox={setLightbox}
                  />
                ))}
              </div>
            </div>
          )}

          {/* 3. Internships & Experience */}
          {showPillar("internships") && (
            <div className="space-y-6">
              <PillarHeader {...MILESTONE_CATEGORIES[2]} />
              <div className="grid grid-cols-1 gap-5 pl-7 sm:pl-12 md:grid-cols-2">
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
            </div>
          )}

          {/* 4. Hackathons & Achievements */}
          {showPillar("hackathons") && (
            <div className="space-y-6">
              <PillarHeader {...MILESTONE_CATEGORIES[3]} />
              <div className="grid grid-cols-1 gap-5 pl-7 sm:pl-12 md:grid-cols-2">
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
            </div>
          )}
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
