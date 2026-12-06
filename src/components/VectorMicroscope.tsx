"use client";

import { motion, type MotionValue } from "framer-motion";

interface VectorMicroscopeProps {
  outerRingRotate: MotionValue<number>;
  innerRingRotate: MotionValue<number>;
  mainKnobRollY: MotionValue<string>;
  fineKnobRollY: MotionValue<string>;
  darkFilterOpacity: MotionValue<number>;
  edgeFeatherOpacity: MotionValue<number>;
  glassGlareOpacity: MotionValue<number>;
}

/**
 * Infinite-resolution 3D-shaded Vector SVG Microscope (Light Ivory Ceramic & Dark Stealth Obsidian).
 * The center eyepiece (cx=300, cy=275, r=92 in 600x600 viewBox) is completely hollow/transparent
 * so the real About section is viewed directly through it with ZERO raster pixelation even at 16x zoom.
 */
export function VectorMicroscope({
  outerRingRotate,
  innerRingRotate,
  mainKnobRollY,
  fineKnobRollY,
  darkFilterOpacity,
  edgeFeatherOpacity,
  glassGlareOpacity,
}: VectorMicroscopeProps) {
  return (
    <div className="relative h-full w-full select-none">
      {/* Main 3D-Shaded Vector Microscope Body (Zero expensive CSS drop-shadow filter during 8x zoom!) */}
      <svg
        viewBox="0 0 600 600"
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Light Mode Ivory Ceramic Housing Gradients */}
          <linearGradient id="ceramicBodyLight" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="42%" stopColor="#F1EFEA" />
            <stop offset="78%" stopColor="#DCD8CF" />
            <stop offset="100%" stopColor="#C8C3B8" />
          </linearGradient>
          <linearGradient id="ceramicHeadLight" x1="20%" y1="5%" x2="80%" y2="95%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="50%" stopColor="#EFECE6" />
            <stop offset="100%" stopColor="#D1CCC2" />
          </linearGradient>

          {/* Dark Mode Stealth Graphite Housing Gradients */}
          <linearGradient id="ceramicBodyDark" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stopColor="#2F333D" />
            <stop offset="45%" stopColor="#1E2027" />
            <stop offset="82%" stopColor="#14161B" />
            <stop offset="100%" stopColor="#0E1014" />
          </linearGradient>
          <linearGradient id="ceramicHeadDark" x1="20%" y1="5%" x2="80%" y2="95%">
            <stop offset="0%" stopColor="#353944" />
            <stop offset="52%" stopColor="#20222A" />
            <stop offset="100%" stopColor="#121419" />
          </linearGradient>

          {/* Mechanical Black Anodized Stage */}
          <linearGradient id="stageAnodized" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#2A2D35" />
            <stop offset="45%" stopColor="#15171C" />
            <stop offset="100%" stopColor="#0B0C0F" />
          </linearGradient>

          {/* Brushed Chrome Slide Clips */}
          <linearGradient id="brushedSilver" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#94A3B8" />
            <stop offset="45%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#64748B" />
          </linearGradient>

          {/* Condenser Optical Lamp Underglow */}
          <radialGradient id="condenserGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E0F2FE" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0" />
          </radialGradient>

          {/* Eyepiece Outer Rubber Gunmetal */}
          <linearGradient id="eyecupGunmetal" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stopColor="#3C404A" />
            <stop offset="35%" stopColor="#1E2026" />
            <stop offset="72%" stopColor="#101115" />
            <stop offset="100%" stopColor="#2B2E36" />
          </linearGradient>
          <linearGradient id="eyecupInner" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262932" />
            <stop offset="50%" stopColor="#131418" />
            <stop offset="100%" stopColor="#1E2027" />
          </linearGradient>

          {/* Zero-cost baked ambient ground shadow under microscope base */}
          <radialGradient id="microscopeAmbientShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0.38" />
            <stop offset="65%" stopColor="#000000" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0" />
          </radialGradient>

          {/* Mask that punches a TRUE hollow circle right at (300, 275, r=86) through the entire microscope */}
          <mask id="eyepieceHollowMask">
            <rect width="600" height="600" fill="white" />
            <circle cx="300" cy="275" r="86" fill="black" />
          </mask>
        </defs>

        <g mask="url(#eyepieceHollowMask)">
          {/* 0. Lightweight Static Ground Shadow */}
          <ellipse cx="300" cy="368" rx="195" ry="215" fill="url(#microscopeAmbientShadow)" />

          {/* 1. Sculpted Microscope Base Foot */}
          <rect
            x="176"
            y="340"
            width="248"
            height="214"
            rx="72"
            className="fill-[url(#ceramicBodyLight)] dark:fill-[url(#ceramicBodyDark)]"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />

          {/* 2. Rear Optical Spine / Upper Arm */}
          <path
            d="M 244 48 C 244 28, 356 28, 356 48 L 372 195 L 228 195 Z"
            className="fill-[url(#ceramicBodyLight)] dark:fill-[url(#ceramicBodyDark)]"
            stroke="rgba(0,0,0,0.08)"
            strokeWidth="1.5"
          />
          {/* Top Rear Cap Ring */}
          <rect
            x="264"
            y="26"
            width="72"
            height="34"
            rx="14"
            fill="url(#stageAnodized)"
          />

          {/* 3. Condenser Sub-Stage Lamp Housing (Peeking at Bottom) */}
          <circle cx="300" cy="496" r="44" fill="#14161B" />
          <circle cx="300" cy="496" r="30" fill="url(#condenserGlow)" />

          {/* 4. Black Anodized Mechanical X-Y Stage Plate */}
          <rect
            x="154"
            y="310"
            width="292"
            height="196"
            rx="22"
            fill="url(#stageAnodized)"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.4"
          />
          {/* Stage Glass Aperture & Specimen Slide */}
          <circle cx="300" cy="420" r="34" fill="url(#condenserGlow)" opacity="0.55" />
          <rect
            x="212"
            y="394"
            width="176"
            height="54"
            rx="4"
            fill="rgba(186, 230, 253, 0.14)"
            stroke="rgba(226, 232, 240, 0.42)"
            strokeWidth="1.2"
          />
          {/* Stage Slide Specular Sheen */}
          <line
            x1="224"
            y1="402"
            x2="364"
            y2="402"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Left & Right Brushed Chrome Slide Clips */}
          <path
            d="M 218 362 L 234 362 L 236 452 L 220 452 Z"
            fill="url(#brushedSilver)"
          />
          <circle cx="226" cy="368" r="6" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />
          <path
            d="M 366 362 L 382 362 L 380 452 L 364 452 Z"
            fill="url(#brushedSilver)"
          />
          <circle cx="374" cy="368" r="6" fill="#CBD5E1" stroke="#475569" strokeWidth="1" />

          {/* Objective Turret Barrels peeking below the head */}
          <rect x="284" y="370" width="32" height="44" rx="6" fill="url(#brushedSilver)" />
          <rect x="284" y="388" width="32" height="6" fill="#181A20" />
          <rect x="284" y="396" width="32" height="3" fill="#DC2626" opacity="0.85" />

          {/* 5. Continuous Horizontal Drive Shafts Connecting All 4 Side Knobs Solidly to Body */}
          <rect x="132" y="264" width="336" height="44" rx="6" fill="#181A20" />
          <rect x="176" y="138" width="248" height="34" rx="5" fill="#181A20" />

          {/* 6. Sculpted Microscope Optical Head (Octagonal-Rounded Modern Biotech Form) */}
          <path
            d="M 196 176 C 218 142, 382 142, 404 176 L 434 252 C 444 282, 430 330, 402 356 C 368 386, 232 386, 198 356 C 170 330, 156 282, 166 252 Z"
            className="fill-[url(#ceramicHeadLight)] dark:fill-[url(#ceramicHeadDark)]"
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.6"
          />
          {/* Subtle Sculpted Highlight Ridge on Top of Optical Head */}
          <path
            d="M 218 172 C 254 152, 346 152, 382 172"
            fill="none"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="opacity-70 dark:opacity-20"
          />

          {/* 7. Outer Rubber Eyecup Housing (Infinite-Resolution Vector) */}
          <circle
            cx="300"
            cy="275"
            r="116"
            fill="none"
            stroke="rgba(0,0,0,0.22)"
            strokeWidth="4"
          />
          <circle
            cx="300"
            cy="275"
            r="105"
            fill="none"
            stroke="url(#eyecupGunmetal)"
            strokeWidth="24"
          />
          <circle
            cx="300"
            cy="275"
            r="90"
            fill="none"
            stroke="url(#eyecupInner)"
            strokeWidth="14"
          />
          <circle
            cx="300"
            cy="275"
            r="86"
            fill="none"
            stroke="#090A0D"
            strokeWidth="2.5"
          />
        </g>
      </svg>

      {/* 8. Four Cohesive Vector Spinning Side Focus Knobs (Flush Against Continuous Shafts!) */}
      {[
        { left: "16.5%", top: "39.8%", width: "8.2%", height: "17.2%", roll: mainKnobRollY, ridge: 6 },
        { left: "75.3%", top: "39.8%", width: "8.2%", height: "17.2%", roll: mainKnobRollY, ridge: 6 },
        { left: "26.2%", top: "20.8%", width: "6.2%", height: "10.2%", roll: fineKnobRollY, ridge: 5 },
        { left: "67.6%", top: "20.8%", width: "6.2%", height: "10.2%", roll: fineKnobRollY, ridge: 5 },
      ].map((knob, i) => (
        <div
          key={i}
          style={{
            left: knob.left,
            top: knob.top,
            width: knob.width,
            height: knob.height,
          }}
          className="pointer-events-none absolute overflow-hidden rounded-[7px] bg-[#14161B] shadow-[0_8px_18px_rgba(0,0,0,0.45)] ring-1 ring-white/10"
        >
          <motion.div
            style={{
              y: knob.roll,
              backgroundImage: `repeating-linear-gradient(to bottom, #373B46 0px, #373B46 2px, #121318 2px, #121318 ${knob.ridge}px)`,
            }}
            className="h-[240%] w-full will-change-transform"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.14) 24%, rgba(255,255,255,0.2) 48%, rgba(0,0,0,0.16) 74%, rgba(0,0,0,0.86) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              boxShadow:
                "inset 2px 0 3px rgba(255,255,255,0.12), inset -2px 0 4px rgba(0,0,0,0.65)",
            }}
          />
        </div>
      ))}

      {/* 9. Dual Counter-Rotating Optical Focus Rings + Feathered Inner Edge + Dark-to-Clear Iris Filter */}
      <div className="pointer-events-none absolute top-[45.83%] left-[50%] aspect-square w-[38.6%] -translate-x-1/2 -translate-y-1/2">
        {/* Outer Rotating Micrometer Focus Ring */}
        <motion.svg
          style={{ rotate: outerRingRotate }}
          viewBox="0 0 220 220"
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <circle
            cx="110"
            cy="110"
            r="99"
            fill="none"
            stroke="rgba(255,255,255,0.34)"
            strokeWidth="4.5"
            strokeDasharray="1.6 5.2"
          />
          <circle
            cx="110"
            cy="110"
            r="91"
            fill="none"
            stroke="rgba(220,38,38,0.72)"
            strokeWidth="1.4"
          />
          <circle
            cx="110"
            cy="110"
            r="86"
            fill="none"
            stroke="rgba(255,255,255,0.26)"
            strokeWidth="0.9"
          />
        </motion.svg>

        {/* Inner Counter-Rotating Calibration Ring */}
        <motion.svg
          style={{ rotate: innerRingRotate }}
          viewBox="0 0 220 220"
          className="absolute inset-0 h-full w-full will-change-transform"
        >
          <circle
            cx="110"
            cy="110"
            r="80"
            fill="none"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1.2"
            strokeDasharray="1.2 9.5"
          />
          <line x1="110" y1="24" x2="110" y2="32" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
          <line x1="110" y1="188" x2="110" y2="196" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
          <line x1="24" y1="110" x2="32" y2="110" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
          <line x1="188" y1="110" x2="196" y2="110" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />
        </motion.svg>

        {/* Feathered Inner Barrel Shadow + Dark Eyepiece Iris Filter That Loosens on Scroll */}
        <motion.div
          style={{ opacity: edgeFeatherOpacity }}
          className="absolute inset-[13%] overflow-hidden rounded-full"
        >
          <div
            className="absolute inset-0 rounded-full"
            style={{
              boxShadow:
                "inset 0 0 14px 7px rgba(10,11,14,0.95), inset 0 0 28px 10px rgba(10,11,14,0.52)",
            }}
          />
          <motion.div
            style={{
              opacity: darkFilterOpacity,
              background:
                "radial-gradient(circle at 50% 50%, rgba(8,9,12,0.58) 0%, rgba(8,9,12,0.88) 58%, rgba(6,7,10,0.98) 100%)",
            }}
            className="absolute inset-0 rounded-full"
          />
        </motion.div>

        {/* Convex Optical Glass Sheen */}
        <motion.div
          style={{ opacity: glassGlareOpacity }}
          className="absolute inset-[13%] rounded-full"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background:
                "radial-gradient(65% 50% at 30% 24%, rgba(255,255,255,0.42) 0%, rgba(165,215,255,0.12) 38%, transparent 70%)",
              boxShadow:
                "inset 0 4px 12px rgba(255,255,255,0.26), inset 0 -8px 18px rgba(0,0,0,0.45)",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
