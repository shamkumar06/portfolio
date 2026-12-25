"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Sparkles,
  X,
  ZoomIn,
} from "lucide-react";
import {
  ADVENTURE_LOCATIONS,
  type AdventureLocation,
  type AdventureLocationId,
} from "@/data/adventureLocations";
import { type GalleryPhoto } from "@/data/portfolio";
import {
  SOUTH_INDIA_GPS_PINS,
  SOUTH_INDIA_STATE_PATHS,
} from "@/data/southIndiaGeo";
import {
  SouthIndiaTerrain3D,
  type ProjectedSceneFrame,
} from "./SouthIndiaTerrain3D";
import { StorybookMarkersLayer } from "./StorybookMarkers";
import { AaravExplorer } from "./StorybookCharacters";

interface AdventureMapExperienceProps {
  /** Scroll container ref when mounted inside a fixed scrollable overlay (e.g. Academic Journey tab) */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
  /** Use lightweight touch-first illustrated atlas on mobile viewports */
  mobileMode?: boolean;
}

const MOBILE_STATE_FILLS: Record<string, string> = {
  Kerala: "#34D399",
  "Tamil Nadu": "#E9B86B",
  Karnataka: "#EAD8B1",
  "Andhra Pradesh": "#A7C491",
  Goa: "#F4C078",
  Puducherry: "#F59E0B",
};

function getMobilePinCoord(id: AdventureLocationId): { x: number; y: number } {
  const P = SOUTH_INDIA_GPS_PINS;
  switch (id) {
    case "chennai":
      return { x: P.chennai.x, y: P.chennai.y };
    case "hosur":
      return { x: P.hosur.x, y: P.hosur.y };
    case "rgcb":
      return { x: P.trivandrum.x - 10, y: P.trivandrum.y - 2 };
    case "jntbgri":
      return { x: P.trivandrum.x + 12, y: P.trivandrum.y - 22 };
    case "cmfri":
      return { x: P.trivandrum.x + 8, y: P.trivandrum.y + 18 };
  }
}

/**
 * 3D Open Photo Album Book Pop-Up
 * - Sits cleanly below the slim single-row top HUD bar (ZERO overlap at any viewport height!)
 * - Right page fills 100% of available height with a huge, crisp album photo + clickable thumbnail strip (ZERO blank gaps!)
 * - Unfolds in 3D perspective directly from the focused node and folds back when scrolling away.
 */
function InMapNodePopup({
  location,
  onDismiss,
  onOpenLightbox,
}: {
  location: AdventureLocation;
  onDismiss: () => void;
  onOpenLightbox: (photos: GalleryPhoto[], index: number) => void;
}) {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [flipDir, setFlipDir] = useState<1 | -1>(1);

  useEffect(() => {
    setPhotoIdx(0);
    setFlipDir(1);
  }, [location.id]);

  const currentExp = location.experience;

  const allPhotos: GalleryPhoto[] =
    currentExp.gallery && currentExp.gallery.length > 0
      ? currentExp.gallery
      : currentExp.featuredImage
        ? [
            {
              src: currentExp.featuredImage,
              caption: currentExp.featuredImageCaption || currentExp.title,
            },
          ]
        : [];

  const activePhoto = allPhotos[photoIdx] ?? allPhotos[0];

  const turnPage = (dir: -1 | 1) => {
    if (allPhotos.length <= 1) return;
    setFlipDir(dir);
    setPhotoIdx((prev) => (prev + dir + allPhotos.length) % allPhotos.length);
  };

  return (
    <motion.div
      key={location.id}
      initial={{ opacity: 0, scale: 0.42, y: 36 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.45, y: 28 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      style={{ perspective: 1600, transformOrigin: "50% 85%" }}
      className="pointer-events-auto relative w-[940px] max-w-[94vw] text-[#2D1E17]"
    >
      <div className="relative grid grid-cols-1 overflow-hidden rounded-[1.75rem] border-[3px] border-[#2D1E17] bg-[#6F4518] p-1.5 shadow-[0_22px_55px_rgba(45,30,23,0.38),0_8px_0_#2D1E17] md:grid-cols-12">
        {/* Close Button */}
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close album book"
          className="absolute top-3 right-3 z-30 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 border-[#2D1E17] bg-[#FFFDF7] text-[#2D1E17] shadow-sm transition-transform hover:scale-105 hover:bg-[#FEF3C7]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* LEFT PAGE (5 cols): Compact, Crisp Verified Story Details */}
        <motion.div
          initial={{ rotateY: 56, opacity: 0.35 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: 50, opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: "right center",
            background:
              "linear-gradient(90deg, #FFFDF7 0%, #FFFDF7 88%, #EDE2CC 100%)",
          }}
          className="relative flex flex-col justify-between rounded-t-[1.3rem] border-b-2 border-[#2D1E17]/15 p-4 sm:p-5 md:col-span-5 md:rounded-l-[1.3rem] md:rounded-tr-none md:border-r md:border-b-0 md:border-[#2D1E17]/20"
        >
          <div>
            <div className="flex flex-wrap items-center gap-2 pr-8 md:pr-0">
              <span
                className="inline-flex items-center gap-1 rounded-full border border-[#2D1E17] px-2.5 py-0.5 font-mono text-[10px] font-black tracking-wider text-white uppercase"
                style={{ backgroundColor: location.accent }}
              >
                <MapPin className="h-3 w-3" />
                0{location.order} · {location.name}
              </span>
              <span className="font-mono text-[10px] font-bold tracking-wider text-[#6B5443] uppercase">
                {location.stateLabel}
              </span>
            </div>

            <div className="mt-2.5 flex items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg font-extrabold leading-tight text-[#2D1E17] sm:text-xl">
                  {currentExp.organization}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-[#6B5443]">
                  {currentExp.title}
                </p>
              </div>
              {currentExp.logo && (
                <div className="shrink-0 rounded-xl border-2 border-[#2D1E17]/15 bg-white px-2 py-1 shadow-xs">
                  <Image
                    src={currentExp.logo}
                    alt={`${currentExp.organization} logo`}
                    width={110}
                    height={62}
                    quality={100}
                    className="h-11 w-auto object-contain"
                  />
                </div>
              )}
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#3F2F24] sm:text-[13px]">
              {currentExp.summary}
            </p>

            <ul className="mt-2.5 space-y-1.5">
              {currentExp.highlights.map((h) => (
                <li
                  key={h}
                  className="flex items-start gap-2 text-[11.5px] leading-snug text-[#4A382B]"
                >
                  <Sparkles
                    className="mt-0.5 h-3.5 w-3.5 shrink-0"
                    style={{ color: location.accent }}
                  />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-1.5 border-t border-[#2D1E17]/10 pt-3">
            {currentExp.skills.map((sk) => (
              <span
                key={sk}
                className="rounded-full border border-[#2D1E17]/15 bg-[#FEF9E7] px-2.5 py-0.5 font-mono text-[9.5px] font-bold text-[#4A382B]"
              >
                {sk}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Center Stitched Spine Binding Loops (Desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-4 left-[41.666%] z-20 hidden w-4 -translate-x-1/2 flex-col items-center justify-around md:flex"
        >
          <span className="h-2.5 w-4 rounded-full border border-[#2D1E17]/50 bg-[#FDE68A] shadow-xs" />
          <span className="h-2.5 w-4 rounded-full border border-[#2D1E17]/50 bg-[#FDE68A] shadow-xs" />
          <span className="h-2.5 w-4 rounded-full border border-[#2D1E17]/50 bg-[#FDE68A] shadow-xs" />
        </div>

        {/* RIGHT PAGE (7 cols): Extra-Large Photo Album Filling Full Height — ZERO Empty Gap! */}
        <motion.div
          initial={{ rotateY: -56, opacity: 0.35 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: -50, opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transformOrigin: "left center",
            background:
              "linear-gradient(270deg, #FFFDF7 0%, #FFFDF7 90%, #EDE2CC 100%)",
          }}
          className="relative flex flex-col rounded-b-[1.3rem] p-4 sm:p-5 md:col-span-7 md:rounded-r-[1.3rem] md:rounded-bl-none"
        >
          {/* Album Header */}
          <div className="mb-2 flex items-center justify-between pr-9">
            <span className="font-mono text-[10px] font-extrabold tracking-widest text-[#6B5443] uppercase">
              {currentExp.galleryTitle || "Industrial Visit Album"}
            </span>
            {allPhotos.length > 1 && (
              <span className="font-mono text-[10px] font-bold text-[#6B5443]">
                {photoIdx + 1} / {allPhotos.length}
              </span>
            )}
          </div>

          {/* HUGE Full-Stretch 3D Flipping Photo Frame */}
          {activePhoto && (
            <div
              className="relative flex flex-1 flex-col"
              style={{ perspective: 1200 }}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePhoto.src}
                  initial={{
                    rotateY: flipDir > 0 ? -70 : 70,
                    opacity: 0,
                    scale: 0.97,
                  }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  exit={{
                    rotateY: flipDir > 0 ? 70 : -70,
                    opacity: 0,
                    scale: 0.97,
                  }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    transformOrigin:
                      flipDir > 0 ? "left center" : "right center",
                  }}
                  className="relative flex flex-1 flex-col rounded-2xl border-2 border-[#2D1E17]/20 bg-white p-2 shadow-md"
                >
                  <span className="pointer-events-none absolute top-1 left-1 z-10 h-3 w-3 rounded-tl-md border-t-2 border-l-2 border-amber-500/85" />
                  <span className="pointer-events-none absolute top-1 right-1 z-10 h-3 w-3 rounded-tr-md border-t-2 border-r-2 border-amber-500/85" />
                  <span className="pointer-events-none absolute bottom-1 left-1 z-10 h-3 w-3 rounded-bl-md border-b-2 border-l-2 border-amber-500/85" />
                  <span className="pointer-events-none absolute right-1 bottom-1 z-10 h-3 w-3 rounded-br-md border-r-2 border-b-2 border-amber-500/85" />

                  <button
                    type="button"
                    onClick={() => onOpenLightbox(allPhotos, photoIdx)}
                    className="group relative block min-h-[270px] w-full flex-1 cursor-pointer overflow-hidden rounded-xl bg-[#1A1613] sm:min-h-[330px]"
                  >
                    {activePhoto.portrait ? (
                      <>
                        <Image
                          src={activePhoto.src}
                          alt=""
                          fill
                          quality={75}
                          sizes="560px"
                          aria-hidden="true"
                          className="scale-110 object-cover opacity-45 blur-md"
                        />
                        <Image
                          src={activePhoto.src}
                          alt={activePhoto.caption}
                          fill
                          quality={100}
                          sizes="(max-width: 768px) 92vw, 580px"
                          className="object-contain"
                        />
                      </>
                    ) : (
                      <Image
                        src={activePhoto.src}
                        alt={activePhoto.caption}
                        fill
                        quality={100}
                        sizes="(max-width: 768px) 92vw, 580px"
                        className={`object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
                          activePhoto.focus || "object-center"
                        }`}
                      />
                    )}

                    <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full bg-[#2D1E17]/84 px-2.5 py-1 font-mono text-[10px] font-bold text-white shadow">
                      <ZoomIn className="h-3 w-3" /> Fullscreen
                    </span>
                  </button>

                  <p className="mt-2 line-clamp-2 px-1 text-center text-xs font-semibold leading-snug text-[#4A382B]">
                    {activePhoto.caption}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          )}

          {/* Compact Thumbnail Strip + Prev/Next Page Controls (Zero Wasted Space) */}
          {allPhotos.length > 1 && (
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => turnPage(-1)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border-2 border-[#2D1E17] bg-white px-2.5 py-1 font-mono text-[10px] font-extrabold text-[#2D1E17] shadow-[0_2px_0_#2D1E17] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Prev</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 overflow-x-auto py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {allPhotos.map((p, idx) => (
                  <button
                    key={p.src}
                    type="button"
                    aria-label={`Open photo ${idx + 1}`}
                    onClick={() => {
                      setFlipDir(idx >= photoIdx ? 1 : -1);
                      setPhotoIdx(idx);
                    }}
                    className="relative h-9 w-12 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-all"
                    style={{
                      borderColor:
                        idx === photoIdx
                          ? location.accent
                          : "rgba(45,30,23,0.2)",
                      opacity: idx === photoIdx ? 1 : 0.65,
                      transform: idx === photoIdx ? "scale(1.06)" : "scale(1)",
                    }}
                  >
                    <Image
                      src={p.src}
                      alt=""
                      fill
                      quality={75}
                      sizes="60px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => turnPage(1)}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full border-2 border-[#2D1E17] px-2.5 py-1 font-mono text-[10px] font-extrabold text-white shadow-[0_2px_0_#2D1E17] transition-transform hover:-translate-y-0.5 active:translate-y-0"
                style={{ backgroundColor: location.accent }}
              >
                <span>Next</span>
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}

/** Crisp Fullscreen Photo Lightbox */
function PhotoLightbox({
  lightbox,
  onClose,
  onStep,
}: {
  lightbox: { photos: GalleryPhoto[]; index: number };
  onClose: () => void;
  onStep: (delta: number) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onStep(1);
      else if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onStep]);

  const active = lightbox.photos[lightbox.index];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo lightbox"
          className="absolute -top-11 right-0 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="relative h-[72vh] w-full overflow-hidden rounded-2xl bg-black/60">
          <Image
            src={active.src}
            alt={active.caption}
            fill
            quality={100}
            sizes="100vw"
            className="object-contain"
          />
        </div>

        <div className="mt-3 flex w-full items-center justify-between gap-4 text-white">
          <p className="text-sm font-medium text-white/90">{active.caption}</p>
          {lightbox.photos.length > 1 && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => onStep(-1)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="font-mono text-xs text-white/75">
                {lightbox.index + 1} / {lightbox.photos.length}
              </span>
              <button
                type="button"
                onClick={() => onStep(1)}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Lightweight Responsive Mobile & Reduced-Motion Storybook Atlas (5 IV Nodes)
 */
function MobileStorybookAtlas() {
  const [activeLoc, setActiveLoc] = useState<AdventureLocation>(
    ADVENTURE_LOCATIONS[0]
  );
  const [lightbox, setLightbox] = useState<{
    photos: GalleryPhoto[];
    index: number;
  } | null>(null);

  const routePoints = ADVENTURE_LOCATIONS.map((l) => {
    const pin = getMobilePinCoord(l.id);
    return `${pin.x},${pin.y}`;
  }).join(" ");

  return (
    <section
      id="adventure-map"
      className="relative overflow-hidden bg-gradient-to-b from-[#A5E0FC] via-[#D8F3FE] to-[#FEF9E7] px-4 py-10 text-[#2D1E17]"
    >
      <div className="mx-auto max-w-2xl">
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#2D1E17] bg-[#FEF3C7] px-3 py-1 font-mono text-[10px] font-extrabold tracking-widest uppercase shadow-xs">
              <Compass className="h-3.5 w-3.5 text-amber-700" />
              Industrial Visits · 5 Nodes
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-[#2D1E17]">
              South India IV Expedition
            </h2>
          </div>
          <AaravExplorer pose="wave" size={54} />
        </div>

        <div className="relative mt-4 overflow-hidden rounded-[1.75rem] border-[2.5px] border-[#2D1E17] bg-gradient-to-br from-[#2DD4BF] via-[#5EEAD4] to-[#0D9488] p-3 shadow-[0_8px_0_#2D1E17]">
          <svg
            viewBox="35 280 390 365"
            className="h-auto w-full drop-shadow-md"
            role="img"
            aria-label="Illustrated South India Industrial Visits Map"
          >
            {Object.entries(SOUTH_INDIA_STATE_PATHS).map(([name, d]) => (
              <g key={name}>
                <path
                  d={d}
                  transform="translate(0, 7)"
                  fill="#8D5B3E"
                  stroke="#6F4518"
                  strokeWidth="1.5"
                />
                <path
                  d={d}
                  fill={MOBILE_STATE_FILLS[name] ?? "#EAD8B1"}
                  stroke="#FFFDF7"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            <polyline
              points={routePoints}
              fill="none"
              stroke="#FFFBEB"
              strokeWidth="4"
              strokeDasharray="6 6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {ADVENTURE_LOCATIONS.map((loc) => {
              const pin = getMobilePinCoord(loc.id);
              const selected = activeLoc.id === loc.id;
              return (
                <g
                  key={loc.id}
                  transform={`translate(${pin.x}, ${pin.y})`}
                  onClick={() => setActiveLoc(loc)}
                  className="cursor-pointer"
                >
                  {selected && (
                    <circle
                      r="16"
                      fill="#FEF08A"
                      fillOpacity="0.65"
                      stroke="#2D1E17"
                      strokeWidth="1.4"
                    />
                  )}
                  <circle
                    r={selected ? "11.5" : "9.5"}
                    fill={loc.accent}
                    stroke="#2D1E17"
                    strokeWidth="2.4"
                  />
                  <text
                    y="3.5"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="900"
                    fill="#FFFDF7"
                  >
                    {loc.order}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {ADVENTURE_LOCATIONS.map((loc) => {
            const selected = activeLoc.id === loc.id;
            return (
              <button
                key={loc.id}
                type="button"
                onClick={() => setActiveLoc(loc)}
                className="cursor-pointer rounded-full border-2 border-[#2D1E17] px-3 py-1.5 font-mono text-[10.5px] font-extrabold transition-transform active:scale-95"
                style={{
                  backgroundColor: selected ? loc.accent : "#FFFDF7",
                  color: selected ? "#FFFDF7" : "#2D1E17",
                }}
              >
                0{loc.order} · {loc.name}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex justify-center">
          <InMapNodePopup
            location={activeLoc}
            onDismiss={() => {}}
            onOpenLightbox={(photos, index) => setLightbox({ photos, index })}
          />
        </div>
      </div>

      <AnimatePresence>
        {lightbox && (
          <PhotoLightbox
            lightbox={lightbox}
            onClose={() => setLightbox(null)}
            onStep={(delta) =>
              setLightbox((lb) =>
                lb
                  ? {
                      ...lb,
                      index:
                        (lb.index + delta + lb.photos.length) % lb.photos.length,
                    }
                  : null
              )
            }
          />
        )}
      </AnimatePresence>
    </section>
  );
}

/**
 * Full-Screen Strictly Scroll-Driven 3D South India Industrial Visits Map (5 Distinct IV Nodes).
 * - Slim single-row top bar + safe-zone centered 3D Open Photo Album Book (ZERO overlap!).
 * - Strictly scroll-controlled with subtle velocity motion blur between nodes.
 */
export function AdventureMapExperience({
  scrollContainerRef,
  mobileMode = false,
}: AdventureMapExperienceProps) {
  const prefersReduced = useReducedMotion();
  const reducedMotion = Boolean(prefersReduced);

  const runwayRef = useRef<HTMLDivElement>(null);
  const rawScrollProgressRef = useRef<number>(0);
  const scrollProgressRef = useRef<number>(0);

  const markerRefs = useRef<
    Partial<Record<AdventureLocationId, HTMLDivElement | null>>
  >({});
  const explorerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const motionBlurLayerRef = useRef<HTMLDivElement | null>(null);
  const speedVignetteRef = useRef<HTMLDivElement | null>(null);

  const [activeLocationId, setActiveLocationId] =
    useState<AdventureLocationId | null>(null);
  const [dismissedNodeId, setDismissedNodeId] =
    useState<AdventureLocationId | null>(null);
  const [openingBannerVisible, setOpeningBannerVisible] = useState(true);
  const [explorerFacingRight, setExplorerFacingRight] = useState(true);
  const [explorerWalking, setExplorerWalking] = useState(false);
  const [lightbox, setLightbox] = useState<{
    photos: GalleryPhoto[];
    index: number;
  } | null>(null);

  const facingRef = useRef(true);
  const walkingRef = useRef(false);
  const openingRef = useRef(true);

  const handleActiveLocationChange = useCallback(
    (nextId: AdventureLocationId | null) => {
      setActiveLocationId(nextId);
      setDismissedNodeId((prev) => (prev && prev !== nextId ? null : prev));
    },
    []
  );

  useEffect(() => {
    if (mobileMode || reducedMotion) return;

    const computeRawScrollProgress = () => {
      const runway = runwayRef.current;
      if (!runway) return;

      const containerEl = scrollContainerRef?.current;
      if (containerEl) {
        const containerRect = containerEl.getBoundingClientRect();
        const runwayRect = runway.getBoundingClientRect();
        const scrolledPastTop = containerRect.top - runwayRect.top;
        const maxScrollable = Math.max(
          1,
          runway.offsetHeight - containerEl.clientHeight
        );
        rawScrollProgressRef.current = Math.max(
          0,
          Math.min(1, scrolledPastTop / maxScrollable)
        );
      } else {
        const runwayRect = runway.getBoundingClientRect();
        const scrolledPastTop = -runwayRect.top;
        const maxScrollable = Math.max(
          1,
          runway.offsetHeight - window.innerHeight
        );
        rawScrollProgressRef.current = Math.max(
          0,
          Math.min(1, scrolledPastTop / maxScrollable)
        );
      }
    };

    const scrollTarget: HTMLElement | Window =
      scrollContainerRef?.current ?? window;

    computeRawScrollProgress();
    scrollTarget.addEventListener("scroll", computeRawScrollProgress, {
      passive: true,
    });
    window.addEventListener("resize", computeRawScrollProgress, {
      passive: true,
    });

    let rafId = 0;
    let smoothedBlur = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const target = rawScrollProgressRef.current;
      const prev = scrollProgressRef.current;
      const diff = target - prev;

      const next = Math.abs(diff) < 0.00008 ? target : prev + diff * 0.11;
      scrollProgressRef.current = next;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${Math.max(0.02, next)})`;
      }

      const shouldShowOpening = next < 0.115;
      if (shouldShowOpening !== openingRef.current) {
        openingRef.current = shouldShowOpening;
        setOpeningBannerVisible(shouldShowOpening);
      }

      const rawVelocity = Math.abs(next - prev) * 145;
      const targetBlur = Math.min(2.4, Math.max(0, (rawVelocity - 0.14) * 1.45));
      smoothedBlur += (targetBlur - smoothedBlur) * 0.18;

      if (motionBlurLayerRef.current) {
        if (smoothedBlur > 0.06) {
          motionBlurLayerRef.current.style.filter = `blur(${smoothedBlur.toFixed(2)}px) saturate(${(
            1 + smoothedBlur * 0.04
          ).toFixed(3)})`;
        } else if (motionBlurLayerRef.current.style.filter !== "") {
          motionBlurLayerRef.current.style.filter = "";
        }
      }

      if (speedVignetteRef.current) {
        const vigOpacity = Math.min(0.42, smoothedBlur * 0.18);
        speedVignetteRef.current.style.opacity =
          vigOpacity > 0.01 ? vigOpacity.toFixed(3) : "0";
      }
    };

    tick();

    return () => {
      cancelAnimationFrame(rafId);
      scrollTarget.removeEventListener("scroll", computeRawScrollProgress);
      window.removeEventListener("resize", computeRawScrollProgress);
    };
  }, [scrollContainerRef, mobileMode, reducedMotion]);

  const registerMarkerRef = useCallback(
    (id: AdventureLocationId, el: HTMLDivElement | null) => {
      markerRefs.current[id] = el;
    },
    []
  );

  const registerExplorerRef = useCallback((el: HTMLDivElement | null) => {
    explorerRef.current = el;
  }, []);

  const handleProjectFrame = useCallback((frame: ProjectedSceneFrame) => {
    for (const loc of ADVENTURE_LOCATIONS) {
      const el = markerRefs.current[loc.id];
      const anchor = frame.markers[loc.id];
      if (!el || !anchor) continue;
      if (!anchor.visible) {
        el.style.opacity = "0";
        el.style.pointerEvents = "none";
      } else {
        el.style.opacity = String(
          Math.min(1, 0.55 + frame.terrainEmergence * 0.45)
        );
        el.style.pointerEvents = "auto";
        el.style.transform = `translate3d(${anchor.x.toFixed(1)}px, ${anchor.y.toFixed(1)}px, 0) scale(${anchor.scale.toFixed(3)})`;
      }
    }

    if (explorerRef.current) {
      const exp = frame.explorer;
      if (!exp.visible) {
        explorerRef.current.style.opacity = "0";
      } else {
        explorerRef.current.style.opacity = "1";
        explorerRef.current.style.transform = `translate3d(${exp.x.toFixed(1)}px, ${exp.y.toFixed(1)}px, 0) scale(${exp.scale.toFixed(3)})`;
      }

      if (exp.facingRight !== facingRef.current) {
        facingRef.current = exp.facingRight;
        setExplorerFacingRight(exp.facingRight);
      }
      if (exp.walking !== walkingRef.current) {
        walkingRef.current = exp.walking;
        setExplorerWalking(exp.walking);
      }
    }
  }, []);

  const handleScrollToStop = useCallback(
    (loc: AdventureLocation) => {
      setDismissedNodeId(null);
      const runway = runwayRef.current;
      if (!runway) return;
      const containerEl = scrollContainerRef?.current;
      if (containerEl) {
        const containerRect = containerEl.getBoundingClientRect();
        const runwayRect = runway.getBoundingClientRect();
        const runwayTopInContainer =
          containerEl.scrollTop + (runwayRect.top - containerRect.top);
        const maxScrollable = Math.max(
          1,
          runway.offsetHeight - containerEl.clientHeight
        );
        containerEl.scrollTo({
          top: runwayTopInContainer + maxScrollable * loc.scrollFocus,
          behavior: "smooth",
        });
      } else {
        const rect = runway.getBoundingClientRect();
        const runwayTop = window.scrollY + rect.top;
        const maxScrollable = Math.max(
          1,
          runway.offsetHeight - window.innerHeight
        );
        window.scrollTo({
          top: runwayTop + maxScrollable * loc.scrollFocus,
          behavior: "smooth",
        });
      }
    },
    [scrollContainerRef]
  );

  const handleSelectNode = useCallback(
    (loc: AdventureLocation) => {
      if (activeLocationId === loc.id) {
        setDismissedNodeId((prev) => (prev === loc.id ? null : loc.id));
      } else {
        handleScrollToStop(loc);
      }
    },
    [activeLocationId, handleScrollToStop]
  );

  const handleBackToTopTabs = useCallback(() => {
    const containerEl = scrollContainerRef?.current;
    if (containerEl) {
      containerEl.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [scrollContainerRef]);

  if (mobileMode || reducedMotion) {
    return <MobileStorybookAtlas />;
  }

  const activeLocation =
    activeLocationId && dismissedNodeId !== activeLocationId
      ? ADVENTURE_LOCATIONS.find((l) => l.id === activeLocationId) ?? null
      : null;

  return (
    <section
      ref={runwayRef}
      id="adventure-map"
      aria-label="Full-Screen Scroll-Driven 3D South India Industrial Visits Map"
      className="relative h-[600vh] w-full"
    >
      {/* Full-Screen Edge-to-Edge Pinned 3D Storybook Viewport */}
      <div
        className="sticky top-0 h-screen w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #8CD3FA 0%, #C6EEFE 42%, #EAF9FF 72%, #FEF9E7 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-20 h-14 bg-gradient-to-b from-[var(--canvas)]/70 to-transparent"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 right-16 h-44 w-44 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(254,240,138,0.92) 0%, rgba(253,224,71,0.35) 45%, transparent 72%)",
          }}
        />

        {/* Velocity-Driven Cinematic Motion Blur Layer Wrapping the 3D World */}
        <div
          ref={motionBlurLayerRef}
          className="absolute inset-0 h-full w-full will-change-[filter]"
        >
          <SouthIndiaTerrain3D
            scrollProgressRef={scrollProgressRef}
            focusedLocationId={null}
            onProjectFrame={handleProjectFrame}
            onActiveLocationChange={handleActiveLocationChange}
            reducedMotion={reducedMotion}
          />
        </div>

        <div
          ref={speedVignetteRef}
          aria-hidden="true"
          style={{
            opacity: 0,
            background:
              "radial-gradient(circle at 50% 50%, transparent 54%, rgba(254,249,231,0.55) 100%)",
          }}
          className="pointer-events-none absolute inset-0 z-15 transition-opacity duration-75"
        />

        {/* 5 Illustrated 3D-Projected Miniature Industrial Visit Landmarks & Aarav Explorer */}
        <StorybookMarkersLayer
          locations={ADVENTURE_LOCATIONS}
          activeLocationId={activeLocationId}
          selectedLocationId={null}
          onSelectLocation={handleSelectNode}
          registerMarkerRef={registerMarkerRef}
          registerExplorerRef={registerExplorerRef}
          explorerFacingRight={explorerFacingRight}
          explorerWalking={explorerWalking}
        />

        {/* Slim Single-Row Top Bar (Always Clear Above the Album Book — ZERO Overlap!) */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-50 flex items-center justify-between gap-3 px-4 pt-3.5 sm:px-6">
          <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-full border-2 border-[#2D1E17] bg-[#FFFDF7]/94 px-3 py-1.5 shadow-[0_4px_0_rgba(45,30,23,0.16)] backdrop-blur-md">
            <Compass className="h-4 w-4 shrink-0 text-amber-600" />
            <div className="mr-1 h-2 w-16 overflow-hidden rounded-full bg-[#2D1E17]/12">
              <div
                ref={progressBarRef}
                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-amber-500 via-teal-500 to-emerald-600"
                style={{ transform: "scaleX(0.02)" }}
              />
            </div>

            {ADVENTURE_LOCATIONS.map((loc) => {
              const isActive = activeLocationId === loc.id;
              return (
                <button
                  key={loc.id}
                  type="button"
                  onClick={() => handleScrollToStop(loc)}
                  className="cursor-pointer rounded-full border border-[#2D1E17]/60 px-2.5 py-0.5 font-mono text-[10px] font-extrabold transition-all hover:-translate-y-0.5"
                  style={{
                    backgroundColor: isActive ? loc.accent : "transparent",
                    color: isActive ? "#FFFDF7" : "#2D1E17",
                  }}
                >
                  0{loc.order} {loc.name}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleBackToTopTabs}
            className="pointer-events-auto inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border-2 border-[#2D1E17] bg-[#FFFDF7]/94 px-3.5 py-1.5 font-mono text-[10.5px] font-extrabold tracking-wider text-[#2D1E17] uppercase shadow-[0_4px_0_rgba(45,30,23,0.16)] backdrop-blur-md transition-transform hover:-translate-y-0.5"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>Back to Tabs</span>
          </button>
        </div>

        {/* Dedicated Safe-Zone Below Top Bar for the 3D Open Photo Album Book (NEVER Overlaps Top Bar!) */}
        <div className="pointer-events-none absolute inset-x-0 top-[68px] bottom-5 z-45 flex items-center justify-center px-4">
          <AnimatePresence mode="wait">
            {activeLocation && (
              <InMapNodePopup
                key={activeLocation.id}
                location={activeLocation}
                onDismiss={() => setDismissedNodeId(activeLocation.id)}
                onOpenLightbox={(photos, index) =>
                  setLightbox({ photos, index })
                }
              />
            )}
          </AnimatePresence>
        </div>

        {/* Minimal Opening Prompt (only at 0..15% before first stop) */}
        <AnimatePresence>
          {openingBannerVisible && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute inset-x-0 bottom-7 z-30 flex justify-center px-6"
            >
              <div className="rounded-full border-2 border-[#2D1E17] bg-[#FFFDF7]/92 px-5 py-2 text-center shadow-[0_6px_0_rgba(45,30,23,0.16)] backdrop-blur-md">
                <p className="font-mono text-[11px] font-extrabold tracking-[0.14em] text-[#2D1E17] uppercase">
                  ↓ Scroll Down to Glide Through All 5 South India Industrial Visits
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Crisp Fullscreen Photo Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <PhotoLightbox
            lightbox={lightbox}
            onClose={() => setLightbox(null)}
            onStep={(delta) =>
              setLightbox((lb) =>
                lb
                  ? {
                      ...lb,
                      index:
                        (lb.index + delta + lb.photos.length) % lb.photos.length,
                    }
                  : null
              )
            }
          />
        )}
      </AnimatePresence>
    </section>
  );
}
