"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Sun, Moon } from "lucide-react";
import { Hero } from "@/components/Hero";
import { MicroscopeTransition } from "@/components/MicroscopeTransition";
import { AboutIntro, AboutTribute } from "@/components/About";
import { Milestones } from "@/components/Milestones";
import { LabSection } from "@/components/LabSection";
import { ContactHub } from "@/components/ContactHub";
import { BubbleReveal } from "@/components/BubbleReveal";

export function PortfolioShell() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = resolvedTheme === "dark";

  return (
    <>
      <main>
        <MicroscopeTransition hero={<Hero />} aboutIntro={<AboutIntro />} />

        {/* Pure Continuous Scroll — Flows Directly into What I Learnt & Dr. Kalam's Throw-In Tribute */}
        <AboutTribute />

        {/* Molecular Zoom-In DNA Double-Helix & 4 Separate Disulfide-Linked Milestone Pillars */}
        <div className="relative z-20 bg-[var(--canvas)]">
          <Milestones />
        </div>
        <BubbleReveal
          variant="dome"
          surfaceClassName="bg-[#ECE9E2] dark:bg-[#101014]"
        >
          <LabSection />
        </BubbleReveal>
        <BubbleReveal variant="dome" surfaceClassName="bg-[var(--canvas)]">
          <ContactHub />
        </BubbleReveal>
      </main>

      {/* Tiny Unobtrusive Corner Theme Toggle */}
      {mounted && (
        <button
          type="button"
          onClick={() => setTheme(isDark ? "light" : "dark")}
          aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
          className="fixed right-4 bottom-4 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--canvas-glass-strong)] text-[var(--ink)] shadow-lg backdrop-blur-md transition-transform hover:scale-105 active:scale-95 print:hidden"
        >
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      )}
    </>
  );
}
