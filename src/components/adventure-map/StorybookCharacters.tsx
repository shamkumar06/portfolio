"use client";

import { motion } from "framer-motion";

export type AaravPose = "walk" | "wave" | "celebrate" | "point" | "drive";
export type HelperVariant = "kavya" | "rohan" | "meera";
export type HelperProp =
  | "none"
  | "flask"
  | "block"
  | "pipe"
  | "sapling"
  | "trophy"
  | "scroll";

interface AaravProps {
  pose?: AaravPose;
  facingRight?: boolean;
  size?: number;
  className?: string;
}

/**
 * Aarav — 100% original Indian storybook biotech explorer character.
 * Curly hair, warm brown complexion, bright expressive eyes, rolled-sleeve lab coat
 * over a mustard kurta, terracotta satchel, and turquoise magnifying lens.
 */
export function AaravExplorer({
  pose = "walk",
  facingRight = true,
  size = 64,
  className = "",
}: AaravProps) {
  const isWalking = pose === "walk";
  const isWaving = pose === "wave" || pose === "celebrate";

  return (
    <motion.div
      className={`inline-flex select-none items-center justify-center ${className}`}
      style={{ width: size, height: size * 1.18 }}
      animate={
        isWalking
          ? { y: [0, -4, 0, -3.5, 0] }
          : pose === "celebrate"
            ? { y: [0, -7, 0] }
            : { y: [0, -2, 0] }
      }
      transition={{
        duration: isWalking ? 0.65 : 1.6,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        viewBox="0 0 96 112"
        width={size}
        height={size * 1.18}
        style={{
          transform: facingRight ? "scaleX(1)" : "scaleX(-1)",
          overflow: "visible",
        }}
        aria-hidden="true"
      >
        {/* Ground shadow */}
        <ellipse cx="48" cy="105" rx="22" ry="5.5" fill="rgba(45,30,23,0.22)" />

        {/* Back leg */}
        <motion.g
          style={{ transformOrigin: "43px 78px" }}
          animate={
            isWalking ? { rotate: [16, -18, 16] } : { rotate: 0 }
          }
          transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="38"
            y="76"
            width="10"
            height="22"
            rx="5"
            fill="#1E3A5F"
            stroke="#2D1E17"
            strokeWidth="2.4"
          />
          <ellipse
            cx="45"
            cy="99"
            rx="8"
            ry="4.2"
            fill="#9A3412"
            stroke="#2D1E17"
            strokeWidth="2.2"
          />
        </motion.g>

        {/* Front leg */}
        <motion.g
          style={{ transformOrigin: "54px 78px" }}
          animate={
            isWalking ? { rotate: [-18, 16, -18] } : { rotate: 0 }
          }
          transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect
            x="49"
            y="76"
            width="10"
            height="22"
            rx="5"
            fill="#254E7A"
            stroke="#2D1E17"
            strokeWidth="2.4"
          />
          <ellipse
            cx="57"
            cy="99"
            rx="8"
            ry="4.2"
            fill="#B45309"
            stroke="#2D1E17"
            strokeWidth="2.2"
          />
        </motion.g>

        {/* Mustard Kurta torso + White Rolled-Sleeve Lab Coat */}
        <path
          d="M32 54 C32 47 64 47 64 54 L67 80 C67 83 29 83 29 80 Z"
          fill="#F59E0B"
          stroke="#2D1E17"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        {/* Lab coat flaps */}
        <path
          d="M32 52 L42 52 L42 82 L28 80 Z"
          fill="#FFFDF7"
          stroke="#2D1E17"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M54 52 L64 52 L68 80 L54 82 Z"
          fill="#FFFDF7"
          stroke="#2D1E17"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        {/* Coat collar lapels */}
        <path
          d="M39 50 L45 60 L37 59 Z"
          fill="#E2E8F0"
          stroke="#2D1E17"
          strokeWidth="1.8"
        />
        <path
          d="M57 50 L51 60 L59 59 Z"
          fill="#E2E8F0"
          stroke="#2D1E17"
          strokeWidth="1.8"
        />

        {/* Terracotta leather explorer satchel strap + pouch */}
        <path
          d="M36 52 L60 76"
          stroke="#C2410C"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <rect
          x="55"
          y="69"
          width="14"
          height="13"
          rx="3.5"
          fill="#EA580C"
          stroke="#2D1E17"
          strokeWidth="2.2"
        />
        <circle cx="62" cy="75" r="2" fill="#FDE68A" />

        {/* Back Arm */}
        <motion.g
          style={{ transformOrigin: "33px 57px" }}
          animate={
            isWalking
              ? { rotate: [-15, 18, -15] }
              : pose === "celebrate"
                ? { rotate: [-125, -105, -125] }
                : { rotate: 8 }
          }
          transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M33 56 C24 61 22 69 24 75"
            stroke="#FFFDF7"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M33 56 C24 61 22 69 24 75"
            stroke="#2D1E17"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx="24"
            cy="76"
            r="4.6"
            fill="#C68642"
            stroke="#2D1E17"
            strokeWidth="2"
          />
        </motion.g>

        {/* Front Arm holding Turquoise Magnifying Lens or Waving */}
        <motion.g
          style={{ transformOrigin: "63px 57px" }}
          animate={
            isWaving
              ? { rotate: [-110, -78, -110] }
              : pose === "point"
                ? { rotate: [-42, -34, -42] }
                : isWalking
                  ? { rotate: [14, -18, 14] }
                  : { rotate: [-10, -4, -10] }
          }
          transition={{ duration: isWaving ? 0.6 : 0.75, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M63 56 C72 60 75 68 74 74"
            stroke="#FFFDF7"
            strokeWidth="8.5"
            strokeLinecap="round"
          />
          <path
            d="M63 56 C72 60 75 68 74 74"
            stroke="#2D1E17"
            strokeWidth="2.2"
            strokeLinecap="round"
            fill="none"
          />
          <circle
            cx="74"
            cy="75"
            r="4.6"
            fill="#C68642"
            stroke="#2D1E17"
            strokeWidth="2"
          />
          {/* Turquoise Magnifying Glass */}
          <line
            x1="76"
            y1="74"
            x2="83"
            y2="67"
            stroke="#7C2D12"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <circle
            cx="87"
            cy="62"
            r="7.5"
            fill="#A5F3FC"
            fillOpacity="0.75"
            stroke="#0F766E"
            strokeWidth="2.6"
          />
          <path
            d="M84 58.5 A4 4 0 0 1 90 59.5"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
            fill="none"
          />
        </motion.g>

        {/* Head & Neck */}
        <rect x="44" y="42" width="8" height="10" rx="3" fill="#B57537" />
        {/* Ears */}
        <circle
          cx="29"
          cy="32"
          r="5"
          fill="#C68642"
          stroke="#2D1E17"
          strokeWidth="2.2"
        />
        <circle
          cx="67"
          cy="32"
          r="5"
          fill="#C68642"
          stroke="#2D1E17"
          strokeWidth="2.2"
        />
        {/* Face */}
        <ellipse
          cx="48"
          cy="31"
          rx="18.5"
          ry="17.5"
          fill="#D08E4B"
          stroke="#2D1E17"
          strokeWidth="2.5"
        />
        {/* Warm rosy cheeks */}
        <ellipse cx="36.5" cy="35.5" rx="3.5" ry="2" fill="#F43F5E" opacity="0.32" />
        <ellipse cx="60.5" cy="35.5" rx="3.5" ry="2" fill="#F43F5E" opacity="0.32" />

        {/* Expressive animated eyes */}
        <ellipse cx="42" cy="30" rx="3.4" ry="4.1" fill="#FFFFFF" stroke="#2D1E17" strokeWidth="1.6" />
        <circle cx="43" cy="30.5" r="2" fill="#1E1B18" />
        <circle cx="43.8" cy="29.4" r="0.8" fill="#FFFFFF" />

        <ellipse cx="55.5" cy="30" rx="3.4" ry="4.1" fill="#FFFFFF" stroke="#2D1E17" strokeWidth="1.6" />
        <circle cx="56.5" cy="30.5" r="2" fill="#1E1B18" />
        <circle cx="57.3" cy="29.4" r="0.8" fill="#FFFFFF" />

        {/* Eyebrows */}
        <path d="M38 24.5 Q42 22.5 45.5 24.5" stroke="#2D1E17" strokeWidth="2.1" strokeLinecap="round" fill="none" />
        <path d="M52 24.5 Q55.5 22.5 59 24.5" stroke="#2D1E17" strokeWidth="2.1" strokeLinecap="round" fill="none" />

        {/* Big cheerful storybook smile */}
        <path
          d="M42.5 37.5 Q49 44 55.5 37.5"
          fill="#FFFFFF"
          stroke="#2D1E17"
          strokeWidth="2.1"
          strokeLinecap="round"
        />

        {/* Curly Indian adventure hero hair */}
        <path
          d="M28 29 C26 17 34 9 47 9 C59 8 69 16 68 28 C64 21 57 18 49 19 C40 18 33 22 28 29 Z"
          fill="#231915"
          stroke="#2D1E17"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Playful top curls */}
        <circle cx="38" cy="12" r="5.5" fill="#231915" />
        <circle cx="48" cy="10" r="6" fill="#231915" />
        <circle cx="58" cy="13" r="5.5" fill="#231915" />
        {/* Hair shine */}
        <path
          d="M43 13 Q48 11 53 13"
          stroke="#574740"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </motion.div>
  );
}

interface MiniHelperProps {
  variant: HelperVariant;
  prop?: HelperProp;
  action?: "idle" | "carry" | "wave" | "open";
  size?: number;
  flip?: boolean;
  className?: string;
}

const HELPER_PALETTES: Record<
  HelperVariant,
  { outfit: string; accent: string; skin: string; hair: string; accessory: "flower" | "bandana" | "glasses" }
> = {
  kavya: {
    outfit: "#0D9488",
    accent: "#FDE047",
    skin: "#C9894B",
    hair: "#1F1714",
    accessory: "flower",
  },
  rohan: {
    outfit: "#E05A3A",
    accent: "#FEF3C7",
    skin: "#B9783E",
    hair: "#241914",
    accessory: "bandana",
  },
  meera: {
    outfit: "#D97706",
    accent: "#CCFBF1",
    skin: "#D69758",
    hair: "#1E1613",
    accessory: "glasses",
  },
};

/**
 * Mini Helper Crew (Kavya, Rohan & Meera) — expressive miniature characters who emerge
 * around landmarks and assemble buildings, carry flasks/blocks, and swing open gates.
 */
export function MiniHelperCharacter({
  variant,
  prop = "none",
  action = "idle",
  size = 48,
  flip = false,
  className = "",
}: MiniHelperProps) {
  const pal = HELPER_PALETTES[variant];

  return (
    <motion.div
      className={`inline-flex select-none items-center justify-center ${className}`}
      style={{ width: size, height: size * 1.15 }}
      animate={
        action === "carry"
          ? { y: [0, -3.5, 0], rotate: [-2, 2, -2] }
          : action === "wave"
            ? { y: [0, -4, 0] }
            : action === "open"
              ? { x: [0, 3, 0] }
              : { y: [0, -2, 0] }
      }
      transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg
        viewBox="0 0 84 98"
        width={size}
        height={size * 1.15}
        style={{
          transform: flip ? "scaleX(-1)" : "scaleX(1)",
          overflow: "visible",
        }}
        aria-hidden="true"
      >
        <ellipse cx="42" cy="92" rx="18" ry="4.5" fill="rgba(45,30,23,0.2)" />

        {/* Legs */}
        <rect x="33" y="68" width="8" height="19" rx="4" fill="#334155" stroke="#2D1E17" strokeWidth="2.2" />
        <rect x="44" y="68" width="8" height="19" rx="4" fill="#334155" stroke="#2D1E17" strokeWidth="2.2" />

        {/* Tunic / Kurta */}
        <path
          d="M27 48 C27 42 57 42 57 48 L60 72 C60 75 24 75 24 72 Z"
          fill={pal.outfit}
          stroke="#2D1E17"
          strokeWidth="2.4"
        />
        {/* Decorative hem trim */}
        <line x1="27" y1="68" x2="57" y2="68" stroke={pal.accent} strokeWidth="3.5" strokeLinecap="round" />

        {/* Left arm */}
        <path
          d="M28 52 C20 55 18 62 21 66"
          stroke={pal.outfit}
          strokeWidth="7.5"
          strokeLinecap="round"
        />
        <circle cx="20" cy="66" r="4" fill={pal.skin} stroke="#2D1E17" strokeWidth="2" />

        {/* Right arm (waving or holding prop) */}
        <motion.g
          style={{ transformOrigin: "56px 52px" }}
          animate={
            action === "wave"
              ? { rotate: [-105, -72, -105] }
              : action === "carry"
                ? { rotate: [-38, -28, -38] }
                : action === "open"
                  ? { rotate: [-55, -20, -55] }
                  : { rotate: [-12, 0, -12] }
          }
          transition={{ duration: 0.7, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d="M56 52 C64 55 67 62 65 66"
            stroke={pal.outfit}
            strokeWidth="7.5"
            strokeLinecap="round"
          />
          <circle cx="65" cy="66" r="4" fill={pal.skin} stroke="#2D1E17" strokeWidth="2" />

          {/* Optional story prop held by helper */}
          {prop === "flask" && (
            <g transform="translate(62, 46)">
              <path
                d="M7 2 L11 2 L11 8 L17 19 C18 21 16 23 14 23 L4 23 C2 23 0 21 1 19 L7 8 Z"
                fill="#5EEAD4"
                stroke="#0F766E"
                strokeWidth="2"
              />
              <circle cx="9" cy="17" r="2" fill="#FFFFFF" opacity="0.8" />
            </g>
          )}
          {prop === "block" && (
            <rect
              x="60"
              y="48"
              width="18"
              height="14"
              rx="3"
              fill="#F59E0B"
              stroke="#2D1E17"
              strokeWidth="2.2"
            />
          )}
          {prop === "pipe" && (
            <path
              d="M62 56 L77 56 L77 44"
              fill="none"
              stroke="#0EA5E9"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          {prop === "sapling" && (
            <g transform="translate(64, 43)">
              <line x1="6" y1="22" x2="6" y2="8" stroke="#15803D" strokeWidth="2.8" />
              <ellipse cx="2" cy="11" rx="6" ry="3.5" transform="rotate(-25 2 11)" fill="#22C55E" stroke="#14532D" strokeWidth="1.4" />
              <ellipse cx="11" cy="10" rx="6" ry="3.5" transform="rotate(25 11 10)" fill="#4ADE80" stroke="#14532D" strokeWidth="1.4" />
              <circle cx="9" cy="18" r="3" fill="#EF4444" />
            </g>
          )}
          {prop === "trophy" && (
            <g transform="translate(60, 42)">
              <path d="M4 4 L18 4 L15 15 L7 15 Z" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
              <rect x="9" y="15" width="4" height="5" fill="#D97706" />
              <rect x="6" y="20" width="10" height="3" rx="1" fill="#78350F" />
            </g>
          )}
          {prop === "scroll" && (
            <g transform="translate(60, 48)">
              <rect x="2" y="4" width="18" height="11" rx="3" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" />
              <line x1="6" y1="8" x2="16" y2="8" stroke="#B45309" strokeWidth="1.6" />
              <line x1="6" y1="11.5" x2="14" y2="11.5" stroke="#B45309" strokeWidth="1.6" />
            </g>
          )}
        </motion.g>

        {/* Head */}
        <circle cx="42" cy="27" r="16" fill={pal.skin} stroke="#2D1E17" strokeWidth="2.4" />
        {/* Hair */}
        <path
          d="M26 25 C26 13 34 8 42 8 C52 8 59 14 58 25 C53 19 47 17 42 17 C36 17 30 20 26 25 Z"
          fill={pal.hair}
          stroke="#2D1E17"
          strokeWidth="2"
        />

        {/* Character-specific accessory */}
        {pal.accessory === "flower" && (
          <g transform="translate(55, 16)">
            <circle cx="0" cy="0" r="4.5" fill="#F59E0B" stroke="#2D1E17" strokeWidth="1.4" />
            <circle cx="0" cy="0" r="1.8" fill="#FEF08A" />
          </g>
        )}
        {pal.accessory === "bandana" && (
          <path
            d="M27 20 Q42 15 57 20"
            stroke="#FDE047"
            strokeWidth="4.2"
            strokeLinecap="round"
            fill="none"
          />
        )}
        {pal.accessory === "glasses" && (
          <g stroke="#2D1E17" strokeWidth="1.8" fill="rgba(255,255,255,0.4)">
            <circle cx="36.5" cy="27.5" r="4.5" />
            <circle cx="48.5" cy="27.5" r="4.5" />
            <line x1="41" y1="27.5" x2="44" y2="27.5" />
          </g>
        )}

        {/* Eyes & Smile */}
        <circle cx="36.5" cy="27.5" r="2.2" fill="#1E1B18" />
        <circle cx="48.5" cy="27.5" r="2.2" fill="#1E1B18" />
        <path
          d="M37 34 Q42.5 39 48 34"
          fill="none"
          stroke="#2D1E17"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </motion.div>
  );
}
