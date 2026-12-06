"use client";

export function LabBenchTopDown() {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Dark Slate Lab Bench Surface */}
        <radialGradient id="benchSurface" cx="50%" cy="50%" r="72%">
          <stop offset="0%" stopColor="#1B1F27" />
          <stop offset="55%" stopColor="#11141A" />
          <stop offset="100%" stopColor="#090B0F" />
        </radialGradient>

        {/* Overhead Lab Lamp Soft Cone */}
        <radialGradient id="overheadLamp" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="rgba(226,232,240,0.09)" />
          <stop offset="60%" stopColor="rgba(148,163,184,0.03)" />
          <stop offset="100%" stopColor="rgba(0,0,0,0)" />
        </radialGradient>

        {/* Glassware Liquid Gradients */}
        <radialGradient id="amberMedia" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.45" />
          <stop offset="70%" stopColor="#B45309" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#78350F" stopOpacity="0.48" />
        </radialGradient>
        <radialGradient id="tealMedia" cx="42%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#2DD4BF" stopOpacity="0.38" />
          <stop offset="70%" stopColor="#0F766E" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#115E59" stopOpacity="0.45" />
        </radialGradient>
        <radialGradient id="blueSaline" cx="40%" cy="36%" r="62%">
          <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.32" />
          <stop offset="75%" stopColor="#0369A1" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#0C4A6E" stopOpacity="0.4" />
        </radialGradient>
        <radialGradient id="agarPlate" cx="45%" cy="40%" r="58%">
          <stop offset="0%" stopColor="#FDE68A" stopOpacity="0.22" />
          <stop offset="80%" stopColor="#D97706" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#92400E" stopOpacity="0.25" />
        </radialGradient>

        {/* Brushed Gunmetal & Chrome */}
        <linearGradient id="stageMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2A2E37" />
          <stop offset="50%" stopColor="#171920" />
          <stop offset="100%" stopColor="#0E1015" />
        </linearGradient>
        <linearGradient id="chromeClip" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94A3B8" />
          <stop offset="50%" stopColor="#E2E8F0" />
          <stop offset="100%" stopColor="#64748B" />
        </linearGradient>

        {/* Soft Cast Shadow Filter */}
        <filter id="benchShadow" x="-25%" y="-25%" width="150%" height="150%">
          <feDropShadow dx="10" dy="16" stdDeviation="12" floodColor="#000000" floodOpacity="0.65" />
        </filter>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="5" dy="8" stdDeviation="6" floodColor="#000000" floodOpacity="0.5" />
        </filter>

        {/* Subtle Bench Mat Grid */}
        <pattern id="benchGrid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path
            d="M 48 0 L 0 0 0 48"
            fill="none"
            stroke="rgba(148, 163, 184, 0.045)"
            strokeWidth="1"
          />
        </pattern>
      </defs>

      {/* 1. Dark Slate Laboratory Tabletop */}
      <rect width="1440" height="900" fill="url(#benchSurface)" />
      <rect width="1440" height="900" fill="url(#benchGrid)" />
      <rect width="1440" height="900" fill="url(#overheadLamp)" />

      {/* Subtle Lab Bench Edge Seam Lines */}
      <line x1="0" y1="74" x2="1440" y2="74" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      <line x1="0" y1="836" x2="1440" y2="836" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />

      {/* 2. CENTER: Top-Down Microscope Mechanical X-Y Stage & Focus Knobs (Sits Directly Behind Rotating Lens) */}
      <g filter="url(#benchShadow)">
        {/* Microscope Base Foot Silhouette */}
        <rect
          x="505"
          y="235"
          width="430"
          height="430"
          rx="36"
          fill="url(#stageMetal)"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="1.5"
        />
        {/* Mechanical X-Y Stage Plate */}
        <rect
          x="545"
          y="275"
          width="350"
          height="350"
          rx="18"
          fill="#12141A"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1.2"
        />
        {/* Stage Vernier Ruler Marks */}
        <g stroke="rgba(226,232,240,0.22)" strokeWidth="1">
          {[580, 600, 620, 640, 660, 680, 700, 720, 740, 760, 780, 800, 820, 840, 860].map((x) => (
            <line key={x} x1={x} y1="282" x2={x} y2={x % 40 === 0 ? "294" : "289"} />
          ))}
        </g>
        {/* Left & Right Coarse/Fine Focus Knobs Protruding from Microscope Body */}
        <rect x="466" y="395" width="38" height="110" rx="8" fill="#1E2129" stroke="rgba(255,255,255,0.12)" />
        <rect x="454" y="415" width="14" height="70" rx="4" fill="#2B2F3A" stroke="rgba(255,255,255,0.18)" />
        <rect x="936" y="395" width="38" height="110" rx="8" fill="#1E2129" stroke="rgba(255,255,255,0.12)" />
        <rect x="972" y="415" width="14" height="70" rx="4" fill="#2B2F3A" stroke="rgba(255,255,255,0.18)" />
        {/* Silver Stage Slide Clips */}
        <path d="M 555 410 L 602 410 L 602 422 L 568 422 Z" fill="url(#chromeClip)" opacity="0.65" />
        <path d="M 885 478 L 838 478 L 838 490 L 872 490 Z" fill="url(#chromeClip)" opacity="0.65" />
      </g>

      {/* 3. LEFT SIDE OF LAB BENCH — Conical Flasks, Beaker, Petri Dishes & Test Tube Rack */}

      {/* Top-Left: Large Erlenmeyer Conical Flask (Top-Down View — Amber Culture Media) */}
      <g transform="translate(210, 210)" filter="url(#benchShadow)">
        {/* Outer Glass Base */}
        <circle cx="0" cy="0" r="88" fill="rgba(255,255,255,0.03)" stroke="rgba(226,232,240,0.28)" strokeWidth="2.5" />
        {/* Liquid Inside Conical Body */}
        <circle cx="0" cy="0" r="76" fill="url(#amberMedia)" />
        {/* Conical Slope Refraction Rings */}
        <circle cx="0" cy="0" r="56" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" />
        {/* Flask Neck & Lip */}
        <circle cx="0" cy="0" r="28" fill="rgba(15,18,24,0.55)" stroke="rgba(226,232,240,0.45)" strokeWidth="3" />
        <circle cx="0" cy="0" r="21" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
        {/* Specular Glass Highlight Arcs */}
        <path d="M -58 -48 A 76 76 0 0 1 28 -70" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="3" strokeLinecap="round" />
        <path d="M -18 -14 A 24 24 0 0 1 12 -20" fill="none" stroke="rgba(255,255,255,0.65)" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Mid-Left: Graduated Glass Beaker (Top-Down View with Pour Spout — Pale Blue Saline) */}
      <g transform="translate(155, 455)" filter="url(#benchShadow)">
        {/* Beaker Rim with Pouring Spout */}
        <path
          d="M -68 -14 A 70 70 0 1 1 -68 14 L -82 0 Z"
          fill="rgba(255,255,255,0.035)"
          stroke="rgba(226,232,240,0.34)"
          strokeWidth="2.5"
        />
        <circle cx="0" cy="0" r="61" fill="url(#blueSaline)" />
        <circle cx="0" cy="0" r="58" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
        <path d="M -42 -42 A 58 58 0 0 1 36 -46" fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="2.8" strokeLinecap="round" />
      </g>

      {/* Inner-Left: Glass Petri Dish with Agar & Colonies */}
      <g transform="translate(345, 365)" filter="url(#softShadow)">
        <circle cx="0" cy="0" r="54" fill="rgba(255,255,255,0.04)" stroke="rgba(226,232,240,0.32)" strokeWidth="2" />
        <circle cx="0" cy="0" r="47" fill="url(#agarPlate)" stroke="rgba(255,255,255,0.18)" strokeWidth="1" />
        {/* Subtle microbial colonies */}
        <circle cx="-14" cy="-12" r="4" fill="rgba(254,243,199,0.55)" />
        <circle cx="16" cy="-8" r="3" fill="rgba(254,243,199,0.45)" />
        <circle cx="4" cy="18" r="5" fill="rgba(254,243,199,0.5)" />
        <circle cx="-20" cy="14" r="2.5" fill="rgba(254,243,199,0.4)" />
        <circle cx="22" cy="10" r="2" fill="rgba(254,243,199,0.4)" />
        <path d="M -36 -28 A 48 48 0 0 1 20 -42" fill="none" stroke="rgba(255,255,255,0.48)" strokeWidth="2.2" strokeLinecap="round" />
      </g>

      {/* Bottom-Left: Top-Down Test Tube Rack (6 Cotton-Plugged Culture Tubes) */}
      <g transform="translate(115, 620) rotate(-14)" filter="url(#benchShadow)">
        <rect
          x="0"
          y="0"
          width="240"
          height="92"
          rx="12"
          fill="#1A1E26"
          stroke="rgba(226,232,240,0.18)"
          strokeWidth="1.5"
        />
        {[30, 70, 110, 150, 190, 224].slice(0, 5).map((cx, i) => (
          <g key={cx} transform={`translate(${cx + 12}, 46)`}>
            <circle r="15" fill="#0D1015" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            <circle r="10" fill={i % 2 === 0 ? "rgba(241,245,249,0.75)" : "rgba(226,232,240,0.65)"} />
            <circle cx="-3" cy="-3" r="3" fill="rgba(255,255,255,0.55)" />
          </g>
        ))}
      </g>

      {/* Smaller Conical Flask (Teal Media) */}
      <g transform="translate(365, 695)" filter="url(#benchShadow)">
        <circle cx="0" cy="0" r="64" fill="rgba(255,255,255,0.03)" stroke="rgba(226,232,240,0.28)" strokeWidth="2" />
        <circle cx="0" cy="0" r="54" fill="url(#tealMedia)" />
        <circle cx="0" cy="0" r="21" fill="rgba(15,18,24,0.55)" stroke="rgba(226,232,240,0.45)" strokeWidth="2.5" />
        <path d="M -42 -34 A 54 54 0 0 1 20 -50" fill="none" stroke="rgba(255,255,255,0.42)" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* 4. RIGHT SIDE OF LAB BENCH — Micropipette, Tip Box, Glass Slides, Flask & Lab Notebook */}

      {/* Top-Right: Precision Pipette Tip Box (6x4 Tip Grid) */}
      <g transform="translate(1115, 130) rotate(8)" filter="url(#benchShadow)">
        <rect
          x="0"
          y="0"
          width="196"
          height="136"
          rx="14"
          fill="#171B24"
          stroke="rgba(226,232,240,0.2)"
          strokeWidth="1.5"
        />
        <rect
          x="10"
          y="10"
          width="176"
          height="116"
          rx="8"
          fill="#10131A"
          stroke="rgba(148,163,184,0.14)"
        />
        {[0, 1, 2, 3, 4, 5].map((col) =>
          [0, 1, 2, 3].map((row) => (
            <circle
              key={`${col}-${row}`}
              cx={28 + col * 28}
              cy={26 + row * 28}
              r="6.5"
              fill="rgba(56,189,248,0.18)"
              stroke="rgba(226,232,240,0.32)"
              strokeWidth="1"
            />
          ))
        )}
      </g>

      {/* Mid-Right: Precision Laboratory Micropipette (Diagonal) */}
      <g transform="translate(1075, 420) rotate(-32)" filter="url(#softShadow)">
        {/* Plunger */}
        <rect x="-12" y="-7" width="18" height="14" rx="4" fill="#CBD5E1" />
        {/* Ergonomic Body */}
        <rect x="6" y="-13" width="128" height="26" rx="10" fill="#272B35" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
        {/* Volume Display Window */}
        <rect x="34" y="-6" width="38" height="12" rx="2" fill="#0B0D12" stroke="rgba(255,255,255,0.15)" />
        {/* Blue Accent Grip Band */}
        <rect x="116" y="-12" width="12" height="24" rx="2" fill="#0284C7" opacity="0.75" />
        {/* Lower Shaft */}
        <path d="M 134 -8 L 222 -4 L 222 4 L 134 8 Z" fill="#CBD5E1" opacity="0.72" />
        {/* Translucent Pipette Tip */}
        <path d="M 222 -3.5 L 268 -1 L 268 1 L 222 3.5 Z" fill="rgba(226,232,240,0.45)" />
      </g>

      {/* Inner-Right: Glass Microscope Slides & Coverslips */}
      <g transform="translate(1065, 295) rotate(-11)" filter="url(#softShadow)">
        <rect
          x="0"
          y="0"
          width="116"
          height="38"
          rx="3"
          fill="rgba(226,232,240,0.09)"
          stroke="rgba(226,232,240,0.35)"
          strokeWidth="1.2"
        />
        <rect x="6" y="4" width="22" height="30" rx="1.5" fill="rgba(255,255,255,0.18)" />
        <rect x="48" y="6" width="26" height="26" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" strokeWidth="0.9" />
        <circle cx="61" cy="19" r="5" fill="rgba(244,63,94,0.32)" />
      </g>

      {/* Bottom-Right: Conical Flask (Amber/Crimson Reagent) */}
      <g transform="translate(1245, 555)" filter="url(#benchShadow)">
        <circle cx="0" cy="0" r="76" fill="rgba(255,255,255,0.03)" stroke="rgba(226,232,240,0.28)" strokeWidth="2.2" />
        <circle cx="0" cy="0" r="64" fill="url(#tealMedia)" />
        <circle cx="0" cy="0" r="24" fill="rgba(15,18,24,0.55)" stroke="rgba(226,232,240,0.45)" strokeWidth="2.8" />
        <path d="M -48 -40 A 64 64 0 0 1 26 -58" fill="none" stroke="rgba(255,255,255,0.45)" strokeWidth="2.6" strokeLinecap="round" />
      </g>

      {/* Bottom-Right Edge: Open Lab Notebook Corner with Grid & Molecular Sketch */}
      <g transform="translate(1035, 675) rotate(6)" filter="url(#benchShadow)">
        <rect
          x="0"
          y="0"
          width="250"
          height="190"
          rx="8"
          fill="#1B1F27"
          stroke="rgba(226,232,240,0.16)"
          strokeWidth="1.5"
        />
        <rect x="10" y="10" width="230" height="170" rx="4" fill="#E6E2D8" opacity="0.1" />
        {/* Faint notebook lines */}
        {[34, 54, 74, 94, 114, 134, 154].map((y) => (
          <line key={y} x1="24" y1={y} x2="220" y2={y} stroke="rgba(226,232,240,0.12)" strokeWidth="1" />
        ))}
        {/* Subtle Benzene / Hex Molecular Sketch */}
        <polygon
          points="70,48 92,60 92,84 70,96 48,84 48,60"
          fill="none"
          stroke="rgba(226,232,240,0.28)"
          strokeWidth="1.4"
        />
        <circle cx="70" cy="72" r="13" fill="none" stroke="rgba(226,232,240,0.22)" strokeWidth="1" />
      </g>

      {/* Subtle Stainless Forceps near Bottom-Center-Right */}
      <g transform="translate(960, 620) rotate(52)" opacity="0.55">
        <path d="M 0 0 L 125 6 L 125 9 L 0 4 Z" fill="url(#chromeClip)" />
        <path d="M 0 0 L 125 -6 L 125 -9 L 0 -4 Z" fill="url(#chromeClip)" />
      </g>
    </svg>
  );
}
