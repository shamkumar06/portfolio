"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useTheme } from "next-themes";
import { ArrowUp, Moon, Sun } from "lucide-react";
import { Hero, type HeroPortalRoute } from "@/components/Hero";
import { LabSection } from "@/components/LabSection";
import { ContactHub } from "@/components/ContactHub";

const MicroscopeTransition = dynamic(
  () =>
    import("@/components/MicroscopeTransition").then(
      (m) => m.MicroscopeTransition
    ),
  { ssr: false }
);
const AboutIntro = dynamic(
  () => import("@/components/About").then((m) => m.AboutIntro),
  { ssr: false }
);
const AboutTribute = dynamic(
  () => import("@/components/About").then((m) => m.AboutTribute),
  { ssr: false }
);
const MobileAboutView = dynamic(
  () => import("@/components/About").then((m) => m.MobileAboutView),
  { ssr: false }
);
const MobileMilestonesView = dynamic(
  () => import("@/components/Milestones").then((m) => m.MobileMilestonesView),
  { ssr: false }
);

export function PortfolioShell() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [viewportMode, setViewportMode] = useState<
    "pending" | "mobile" | "desktop"
  >("pending");
  // Default "skills": normal scrolling on Hero reveals Skills & Contact; clicking Hero frames opens portals
  const [heroRoute, setHeroRoute] = useState<HeroPortalRoute>("skills");
  const [showHomePill, setShowHomePill] = useState(false);
  const [suppressHeroIntro, setSuppressHeroIntro] = useState(false);
  const portalDeepRef = useRef(false);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(max-width: 767px)");
    const syncMode = () => setViewportMode(mq.matches ? "mobile" : "desktop");
    syncMode();
    mq.addEventListener("change", syncMode);
    const introTimer = setTimeout(() => setSuppressHeroIntro(true), 1500);
    return () => {
      mq.removeEventListener("change", syncMode);
      clearTimeout(introTimer);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setShowHomePill(y > 360);

      if (
        viewportMode === "desktop" &&
        (heroRoute === "about" || heroRoute === "milestones")
      ) {
        if (y > 220) {
          portalDeepRef.current = true;
        } else if (portalDeepRef.current && y <= 6) {
          // Returned cleanly to top of Hero -> restore normal Hero scroll mode
          portalDeepRef.current = false;
          setHeroRoute("skills");
        }
      } else {
        portalDeepRef.current = false;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [heroRoute, viewportMode]);

  const isDark = resolvedTheme === "dark";

  const handleReturnToHome = () => {
    portalDeepRef.current = false;
    setSuppressHeroIntro(true);
    if (viewportMode === "mobile") {
      setHeroRoute("skills");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      window.scrollTo({ top: 0, behavior: "auto" });
      setHeroRoute("skills");
      return;
    }
    window.dispatchEvent(new CustomEvent("portfolio:scroll-home"));
    setTimeout(() => {
      if (window.scrollY <= 8) setHeroRoute("skills");
    }, 1400);
  };

  const handleSnapHome = () => {
    portalDeepRef.current = false;
    setSuppressHeroIntro(true);
    window.dispatchEvent(new CustomEvent("portfolio:snap-home"));
    window.scrollTo({ top: 0, behavior: "auto" });
    setHeroRoute("skills");
  };

  const handleClickPortalFrame = (nextRoute: HeroPortalRoute) => {
    setSuppressHeroIntro(true);
    if (viewportMode === "mobile") {
      portalDeepRef.current = false;
      window.scrollTo({ top: 0, behavior: "auto" });
      setHeroRoute(nextRoute);
      return;
    }
    // Clicking an already-armed frame on desktop toggles back to default normal page scroll ("skills")
    const targetRoute = heroRoute === nextRoute ? "skills" : nextRoute;
    portalDeepRef.current = false;
    if (window.scrollY > 8) {
      window.dispatchEvent(new CustomEvent("portfolio:snap-home"));
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setHeroRoute(targetRoute);
  };

  const isMobile = viewportMode === "mobile";
  const isDesktop = viewportMode === "desktop";

  return (
    <>
      <main>
        {/* Lightweight Instant Shell on Initial Hydration & Mobile (Zero Three.js / Zero Mask Bloat) */}
        {!isDesktop ? (
          heroRoute === "about" && isMobile ? (
            <MobileAboutView
              onBackHome={handleSnapHome}
              onOpenMilestones={() => {
                window.scrollTo({ top: 0, behavior: "auto" });
                setHeroRoute("milestones");
              }}
            />
          ) : heroRoute === "milestones" && isMobile ? (
            <MobileMilestonesView
              onBackHome={handleSnapHome}
              onOpenAbout={() => {
                window.scrollTo({ top: 0, behavior: "auto" });
                setHeroRoute("about");
              }}
            />
          ) : (
            <>
              <Hero
                selectedRoute={heroRoute}
                suppressIntro={suppressHeroIntro}
                lightweightPins
                onSelectRoute={handleClickPortalFrame}
              />
              <LabSection />
              <ContactHub />
            </>
          )
        ) : (
          <>
            {/* Desktop: Permanent MicroscopeTransition Dual-Portal Cinema */}
            <MicroscopeTransition
              hero={
                <Hero
                  selectedRoute={heroRoute}
                  suppressIntro={suppressHeroIntro}
                  onSelectRoute={handleClickPortalFrame}
                />
              }
              aboutIntro={<AboutIntro />}
              selectedRoute={heroRoute}
            />

            {heroRoute === "skills" && (
              <>
                <LabSection />
                <ContactHub />
              </>
            )}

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
              onClick={handleReturnToHome}
              aria-label="Return to Home screen"
              className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]/95 px-3.5 font-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ink)] uppercase shadow-lg transition-transform hover:scale-105 active:scale-95 md:bg-[var(--canvas-glass-strong)] md:backdrop-blur-md"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>HOME</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--hairline-strong)] bg-[var(--surface)]/95 text-[var(--ink)] shadow-lg transition-transform hover:scale-105 active:scale-95 md:bg-[var(--canvas-glass-strong)] md:backdrop-blur-md"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      )}
    </>
  );
}
