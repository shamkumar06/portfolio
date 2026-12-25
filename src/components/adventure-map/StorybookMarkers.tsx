"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  type AdventureLocation,
  type AdventureLocationId,
} from "@/data/adventureLocations";
import {
  AaravExplorer,
  MiniHelperCharacter,
  type HelperProp,
  type HelperVariant,
} from "./StorybookCharacters";

/** 5 Bespoke Illustrated 2D Vector Miniature Industrial Visit Facilities */
function LandmarkIllustration({
  id,
  active,
}: {
  id: AdventureLocationId;
  active: boolean;
}) {
  switch (id) {
    case "chennai":
      // Nagalkeni STP Biological Water Clarifier Basin + Marina Lighthouse
      return (
        <svg viewBox="0 0 116 96" className="h-[74px] w-[90px] drop-shadow-md" aria-hidden="true">
          <ellipse cx="58" cy="86" rx="48" ry="8" fill="#99F6E4" stroke="#0F766E" strokeWidth="2" />
          <path d="M86 82 L90 30 L100 30 L104 82 Z" fill="#FFFDF7" stroke="#2D1E17" strokeWidth="2.2" />
          <rect x="88" y="42" width="14" height="8" fill="#EF4444" />
          <rect x="87" y="60" width="16" height="8" fill="#EF4444" />
          <path d="M88 30 L95 20 L102 30 Z" fill="#0D9488" stroke="#2D1E17" strokeWidth="2" />
          <circle cx="95" cy="27" r="3" fill="#FDE047" />
          <path d="M16 82 L16 54 C16 36 74 36 74 54 L74 82 Z" fill="#CCFBF1" stroke="#2D1E17" strokeWidth="2.4" />
          <path d="M16 56 C24 41 66 41 74 56 Z" fill="#14B8A6" stroke="#2D1E17" strokeWidth="2.2" />
          <ellipse cx="45" cy="69" rx="22" ry="9" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <motion.circle
            cx="39"
            cy="68"
            r="3"
            fill="#E0F2FE"
            animate={active ? { y: [-2, 1, -2] } : { y: 0 }}
            transition={{ duration: 1.4, repeat: Infinity }}
          />
          <path d="M45 20 C45 20 52 29 52 33 A7 7 0 0 1 38 33 C38 29 45 20 45 20 Z" fill="#06B6D4" stroke="#2D1E17" strokeWidth="2" />
        </svg>
      );

    case "hosur":
      // MASS Biotech Stainless Bioreactors + Pink Hosur Rose Bushes
      return (
        <svg viewBox="0 0 112 94" className="h-[74px] w-[88px] drop-shadow-md" aria-hidden="true">
          <ellipse cx="56" cy="84" rx="46" ry="8" fill="#A7F3D0" stroke="#047857" strokeWidth="2" />
          <path d="M35 32 L35 20 L74 20 L74 36" fill="none" stroke="#F59E0B" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="24" y="30" width="26" height="50" rx="10" fill="#E2E8F0" stroke="#2D1E17" strokeWidth="2.4" />
          <rect x="29" y="42" width="16" height="14" rx="3" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
          <rect x="58" y="38" width="24" height="42" rx="9" fill="#F1F5F9" stroke="#2D1E17" strokeWidth="2.4" />
          <circle cx="70" cy="52" r="6" fill="#FEF3C7" stroke="#2D1E17" strokeWidth="1.8" />
          <line x1="70" y1="52" x2="73" y2="49" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" />
          <circle cx="20" cy="78" r="9" fill="#22C55E" stroke="#14532D" strokeWidth="1.8" />
          <circle cx="17" cy="75" r="3.5" fill="#F43F5E" />
          <circle cx="88" cy="77" r="10" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" />
          <circle cx="85" cy="74" r="3.8" fill="#E11D48" />
          <circle cx="92" cy="77" r="3.2" fill="#FDA4AF" />
        </svg>
      );

    case "rgcb":
      // BRIC-RGCB Cancer Biology & Molecular Screening Research Institute + Microscope Crest
      return (
        <svg viewBox="0 0 112 94" className="h-[74px] w-[88px] drop-shadow-md" aria-hidden="true">
          <ellipse cx="56" cy="84" rx="45" ry="8" fill="#FBCFE8" stroke="#9D174D" strokeWidth="2" />
          {/* Modern Research Building */}
          <rect x="20" y="42" width="72" height="40" rx="6" fill="#FFFDF7" stroke="#2D1E17" strokeWidth="2.4" />
          <rect x="16" y="37" width="80" height="8" rx="3" fill="#DB2777" stroke="#2D1E17" strokeWidth="2.2" />
          {/* Lab Glass Windows */}
          <rect x="26" y="50" width="14" height="14" rx="2.5" fill="#BAE6FD" stroke="#2D1E17" strokeWidth="1.8" />
          <rect x="72" y="50" width="14" height="14" rx="2.5" fill="#BAE6FD" stroke="#2D1E17" strokeWidth="1.8" />
          {/* Central Glass Entry */}
          <path d="M46 82 L46 56 A10 10 0 0 1 66 56 L66 82 Z" fill="#F472B6" stroke="#2D1E17" strokeWidth="2.2" />
          {/* Molecular DNA / Screening Emblem on Roof */}
          <motion.g
            animate={active ? { y: [-2, 1.5, -2] } : { y: 0 }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <circle cx="56" cy="22" r="11" fill="#FCE7F3" stroke="#2D1E17" strokeWidth="2.2" />
            <path d="M51 17 Q56 22 61 17 M51 27 Q56 22 61 27" fill="none" stroke="#DB2777" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="56" cy="22" r="2.2" fill="#0D9488" />
          </motion.g>
        </svg>
      );

    case "jntbgri":
      // JNTBGRI Tropical Botanical Conservatory Dome + Swaying Palms + Orchid
      return (
        <svg viewBox="0 0 116 96" className="h-[76px] w-[92px] drop-shadow-md" aria-hidden="true">
          <ellipse cx="58" cy="86" rx="47" ry="8" fill="#A7F3D0" stroke="#065F46" strokeWidth="2" />
          <path d="M22 82 Q16 56 26 36" fill="none" stroke="#92400E" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M26 36 Q10 30 6 40" fill="none" stroke="#15803D" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M26 36 Q24 22 36 22" fill="none" stroke="#16A34A" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M26 36 Q38 30 42 40" fill="none" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
          {/* Glass Botanical Conservatory */}
          <path d="M32 82 L32 54 C32 32 88 32 88 54 L88 82 Z" fill="#D1FAE5" stroke="#2D1E17" strokeWidth="2.4" />
          <path d="M40 54 C40 38 80 38 80 54 Z" fill="#10B981" stroke="#065F46" strokeWidth="2" />
          <path d="M51 82 L51 62 Q60 54 69 62 L69 82 Z" fill="#F59E0B" stroke="#2D1E17" strokeWidth="2.2" />
          {/* Orchid bloom emblem */}
          <circle cx="60" cy="46" r="5" fill="#F472B6" stroke="#831843" strokeWidth="1.5" />
          <path d="M95 82 Q100 58 92 40" fill="none" stroke="#92400E" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M92 40 Q106 34 110 44" fill="none" stroke="#15803D" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M92 40 Q82 28 74 36" fill="none" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
        </svg>
      );

    case "cmfri":
      // ICAR-CMFRI Vizhinjam Marine Fisheries Aquarium & Coastal Hatchery
      return (
        <svg viewBox="0 0 116 94" className="h-[74px] w-[90px] drop-shadow-md" aria-hidden="true">
          <ellipse cx="58" cy="84" rx="47" ry="8" fill="#7DD3FC" stroke="#0369A1" strokeWidth="2" />
          {/* Coastal Marine Aquarium Pavilion */}
          <path d="M20 80 L20 50 C20 34 96 34 96 50 L96 80 Z" fill="#E0F2FE" stroke="#2D1E17" strokeWidth="2.4" />
          <path d="M18 50 Q58 32 98 50 Z" fill="#0284C7" stroke="#2D1E17" strokeWidth="2.2" />
          {/* Glowing Blue Marine Tank Window with Cartoon Fish */}
          <rect x="30" y="54" width="56" height="22" rx="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="2.2" />
          <motion.g
            animate={active ? { x: [-4, 5, -4] } : { x: 0 }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <ellipse cx="56" cy="65" rx="9" ry="5" fill="#F59E0B" stroke="#2D1E17" strokeWidth="1.6" />
            <polygon points="46,65 40,60 40,70" fill="#F97316" stroke="#2D1E17" strokeWidth="1.5" />
            <circle cx="60" cy="64" r="1.4" fill="#1E1B18" />
          </motion.g>
          {/* Roof Wave Crest */}
          <path d="M46 28 Q58 18 70 28" fill="none" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      );
  }
}

const MARKER_HELPERS: Record<
  AdventureLocationId,
  { variant: HelperVariant; prop: HelperProp }
> = {
  chennai: { variant: "kavya", prop: "flask" },
  hosur: { variant: "rohan", prop: "pipe" },
  rgcb: { variant: "kavya", prop: "flask" },
  jntbgri: { variant: "meera", prop: "sapling" },
  cmfri: { variant: "rohan", prop: "scroll" },
};

interface StorybookMarkersLayerProps {
  locations: AdventureLocation[];
  activeLocationId: AdventureLocationId | null;
  selectedLocationId: AdventureLocationId | null;
  onSelectLocation: (loc: AdventureLocation) => void;
  registerMarkerRef: (id: AdventureLocationId, el: HTMLDivElement | null) => void;
  registerExplorerRef: (el: HTMLDivElement | null) => void;
  explorerFacingRight: boolean;
  explorerWalking: boolean;
}

export function StorybookMarkersLayer({
  locations,
  activeLocationId,
  selectedLocationId,
  onSelectLocation,
  registerMarkerRef,
  registerExplorerRef,
  explorerFacingRight,
  explorerWalking,
}: StorybookMarkersLayerProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {locations.map((loc) => {
        const isActive = activeLocationId === loc.id;
        const isSelected = selectedLocationId === loc.id;
        const helper = MARKER_HELPERS[loc.id];

        return (
          <div
            key={loc.id}
            ref={(el) => registerMarkerRef(loc.id, el)}
            className="pointer-events-auto absolute top-0 left-0 will-change-transform"
            style={{
              transform: "translate3d(-999px, -999px, 0)",
              zIndex: isSelected ? 40 : isActive ? 30 : 15 + loc.order,
            }}
          >
            <div className="-translate-x-1/2 -translate-y-[82%] flex flex-col items-center">
              <AnimatePresence>
                {isActive && !isSelected && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.7 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.75 }}
                    transition={{ type: "spring", stiffness: 320, damping: 22 }}
                    className="pointer-events-none -mb-3 z-10 flex items-end"
                  >
                    <MiniHelperCharacter
                      variant={helper.variant}
                      prop={helper.prop}
                      action="wave"
                      size={40}
                    />
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.button
                type="button"
                onClick={() => onSelectLocation(loc)}
                aria-label={`Open ${loc.name} industrial visit album`}
                whileHover={{ scale: 1.12, y: -5 }}
                whileTap={{ scale: 0.95 }}
                animate={
                  isActive
                    ? { scale: 1.08, y: -4 }
                    : { scale: 0.9, y: 0 }
                }
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="group relative flex cursor-pointer flex-col items-center focus:outline-none"
              >
                <LandmarkIllustration id={loc.id} active={isActive} />

                <span
                  className="mt-[-6px] inline-flex items-center gap-1.5 rounded-full border-2 border-[#2D1E17] px-2.5 py-0.5 text-[11px] font-extrabold tracking-tight shadow-sm transition-colors"
                  style={{
                    backgroundColor: isActive ? loc.accent : "#FFFDF7",
                    color: isActive ? "#FFFDF7" : "#2D1E17",
                  }}
                >
                  <span className="font-mono text-[9px] opacity-80">
                    0{loc.order}
                  </span>
                  <span>{loc.name}</span>
                </span>
              </motion.button>
            </div>
          </div>
        );
      })}

      {/* Aarav Explorer walking along the 5-stop Industrial Visit road */}
      <div
        ref={registerExplorerRef}
        className="pointer-events-none absolute top-0 left-0 z-35 will-change-transform"
        style={{ transform: "translate3d(-999px, -999px, 0)" }}
      >
        <div className="-translate-x-1/2 -translate-y-[88%]">
          <AaravExplorer
            pose={explorerWalking ? "walk" : "wave"}
            facingRight={explorerFacingRight}
            size={50}
          />
        </div>
      </div>
    </div>
  );
}
