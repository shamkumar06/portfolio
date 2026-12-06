"use client";

export function TopoBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Pure monochrome fine topographic contour lines */}
      <svg
        className="h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        viewBox="0 0 1440 960"
      >
        <g
          fill="none"
          stroke="var(--topo-stroke)"
          strokeWidth="1"
          strokeLinecap="round"
        >
          <path d="M-80 180 C 160 110, 320 260, 560 190 C 810 115, 1020 265, 1280 175 C 1380 140, 1470 155, 1540 180" />
          <path d="M-100 245 C 150 170, 340 325, 590 250 C 850 170, 1045 320, 1310 235 C 1400 205, 1480 220, 1550 245" />
          <path d="M-90 315 C 175 235, 360 390, 625 315 C 885 240, 1070 385, 1345 300 C 1420 275, 1490 285, 1550 310" />
          <path d="M-110 410 C 140 340, 385 480, 665 395 C 940 310, 1110 465, 1375 380 C 1440 360, 1500 375, 1560 395" />
          <path d="M-95 520 C 185 445, 395 595, 695 510 C 975 430, 1140 570, 1410 490 C 1465 475, 1510 485, 1560 500" />
          <path d="M-85 645 C 175 570, 420 710, 725 625 C 1010 545, 1175 685, 1440 605 C 1485 590, 1525 600, 1565 615" />
          <path d="M-90 770 C 195 695, 445 830, 755 750 C 1045 675, 1215 805, 1475 730 C 1510 720, 1535 725, 1570 735" />
          <path d="M-70 880 C 215 815, 465 935, 780 865 C 1075 800, 1245 910, 1495 845" />
          <ellipse cx="260" cy="230" rx="190" ry="82" transform="rotate(-11 260 230)" />
          <ellipse cx="260" cy="230" rx="125" ry="50" transform="rotate(-11 260 230)" />
          <ellipse cx="1165" cy="690" rx="230" ry="96" transform="rotate(9 1165 690)" />
          <ellipse cx="1165" cy="690" rx="150" ry="60" transform="rotate(9 1165 690)" />
        </g>
      </svg>
    </div>
  );
}
