"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { Hero, type HeroPortalRoute } from "@/components/Hero";
import { MicroscopeTransition } from "@/components/MicroscopeTransition";
import { AboutIntro, AboutTribute } from "@/components/About";
import { LabSection } from "@/components/LabSection";
import { ContactHub } from "@/components/ContactHub";

export function PortfolioShell() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [heroRoute, setHeroRoute] = useState<HeroPortalRoute>("about");
  const [showHomePill, setShowHomePill] = useState(false);

  useEffect(() => {
    setMounted(true);
    const onScroll = () => {
      setShowHomePill(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isDark = resolvedTheme === "dark";

  const handleReturnToHome = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }
    window.dispatchEvent(new CustomEvent("portfolio:scroll-home"));
    // Fallback if Lenis wasn't active
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSnapHome = () => {
    window.dispatchEvent(new CustomEvent("portfolio:snap-home"));
    window.scrollTo({ top: 0, behavior: "auto" });
  };

  const handleEnterSkills = () => {
    setHeroRoute("skills");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const labEl = document.getElementById("lab");
        if (!labEl) return;
        const prefersReduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        if (prefersReduced) {
          labEl.scrollIntoView({ behavior: "auto" });
          return;
        }
        window.dispatchEvent(
          new CustomEvent("portfolio:scroll-target", { detail: "#lab" })
        );
      });
    });
  };

  return (
    <>
      <main>
        {heroRoute === "skills" ? (
          <>
            <Hero
              selectedRoute="skills"
              showPinFallbacks
              onSelectRoute={(r) => setHeroRoute(r)}
              onSelectSkills={handleEnterSkills}
            />
            <LabSection />
            <ContactHub />
          </>
        ) : (
          <>
            <MicroscopeTransition
              hero={
                <Hero
                  selectedRoute={heroRoute}
                  onSelectRoute={(r) => setHeroRoute(r)}
                  onSelectSkills={handleEnterSkills}
                />
              }
              aboutIntro={<AboutIntro />}
              selectedRoute={heroRoute}
            />

            {/* Flow directly from Laptop About into What I Learnt & Kalam Tribute when ABOUT route is active */}
            {heroRoute === "about" && (
              <AboutTribute onSnapHome={handleSnapHome} />
            )}
          </>
        )}
      </main>

      {/* Bottom-Right Floating Controls: Return Home + Theme Toggle */}
      {mounted && (
        <div className="fixed right-4 bottom-4 z-50 flex items-center gap-2 print:hidden">
          {showHomePill && (
            <button
              type="button"
              onClick={() => handleReturnToHome()}
              aria-label="Return to Home screen"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--canvas-glass-strong)] px-3.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ink)] uppercase shadow-lg backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>HOME</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--canvas-glass-strong)] text-[var(--ink)] shadow-lg backdrop-blur-md transition-transform hover:scale-105 active:scale-95"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      )}
    </>
  );
}
